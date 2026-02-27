import { useState, useEffect } from 'react'
import { DonutChart } from '../components/charts/DonutChart'
import './MyPropertiesPage.css'


type Asset = {
  id: number
  name: string
  value: number
}

function MyPropertiesPage() {
  const [assets, setAssets] = useState<Asset[]>(() => {
    const saved = localStorage.getItem('myAssets')
    return saved ? JSON.parse(saved) : []
  })

  const totalAssets = assets.reduce(
    (sum, a) => sum + (Number.isFinite(a.value) ? a.value : 0),
    0
  )

  const assetSegments = assets.map((a, i) => ({
    label: a.name || `Asset ${i + 1}`,
    value: a.value || 0,
    color: `hsl(${(i * 60) % 360}, 70%, 50%)`, // צבעים שונים לכל נכס
  }))

  const handleChangeAsset = (id: number, field: 'name' | 'value', value: string) => {
    setAssets((prev) =>
      prev.map((asset) =>
        asset.id === id
          ? { ...asset, [field]: field === 'value' ? Number(value) || 0 : value }
          : asset
      )
    )
  }

  const handleAddAsset = () => {
    setAssets((prev) => {
      const nextId = prev.length ? Math.max(...prev.map((a) => a.id)) + 1 : 1
      return [...prev, { id: nextId, name: '', value: 0 }]
    })
  }

  const handleDeleteAsset = (id: number) => {
    setAssets((prev) => prev.filter((a) => a.id !== id))
  }

  useEffect(() => {
    localStorage.setItem('myAssets', JSON.stringify(assets))
  }, [assets])

  return (
    <div className="assets-layout">
      <div className="assets-card-wrapper">
        <div className="asset-card">
          <div className="asset-card-chip" />
          <div className="asset-card-header">
            <span className="asset-card-label">Your total assets are</span>
            <span className="asset-card-value">
              ₪ {totalAssets.toLocaleString('he-IL')}
            </span>
          </div>
        </div>
      </div>

      <div className="assets-table-wrapper">
        <div className="card">
          <h2>My assets</h2>
          <p className="muted small">
            Track all your assets freely.
          </p>

          {assetSegments.length > 0 && (
            <div className="assets-donut">
              <DonutChart segments={assetSegments} />
            </div>
          )}

          <div className="assets-table">
            <div className="assets-header-row">
              <span>Name</span>
              <span>Value (₪)</span>
              <span />
            </div>
            {assets.map((a) => (
              <div key={a.id} className="assets-row">
                <input
                  className="assets-input"
                  placeholder="Asset name"
                  value={a.name}
                  onChange={(e) => handleChangeAsset(a.id, 'name', e.target.value)}
                />
                <input
                  className="assets-input assets-input-value"
                  placeholder="0"
                  inputMode="decimal"
                  value={a.value || ''}
                  onChange={(e) => handleChangeAsset(a.id, 'value', e.target.value)}
                />
                <button
                  type="button"
                  className="assets-delete-btn"
                  onClick={() => handleDeleteAsset(a.id)}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <button type="button" className="add-row-btn" onClick={handleAddAsset}>
            + Add
          </button>
        </div>
      </div>
    </div>
  )
}

export default MyPropertiesPage