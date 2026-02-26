import { useState, useEffect } from 'react'
import { DonutChart } from '../components/charts/DonutChart'

type Asset = {
  id: number
  name: string
  category: string
  value: number
}

function MyPropertiesPage() {
  // טען את הנתונים מ-localStorage כבר בהתחלה
  const [assets, setAssets] = useState<Asset[]>(() => {
    const saved = localStorage.getItem('myAssets')
    return saved ? JSON.parse(saved) : []
  })

  const assetCategories = [
    'Gold',
    'Silver',
    'Provident fund',
    'Mutual fund',
    'Pension fund',
    'Education fund',
    'Cash',
    'Real estate',
    'Other assets',
  ]

  const totalAssets = assets.reduce((sum, a) => sum + (Number.isFinite(a.value) ? a.value : 0), 0)
  const byCategory = assets.reduce<Record<string, number>>((acc, a) => {
    const key = a.category || 'Other assets'
    acc[key] = (acc[key] || 0) + (Number.isFinite(a.value) ? a.value : 0)
    return acc
  }, {})

  const categoryColors: Record<string, string> = {
    Gold: '#facc15',
    Silver: '#e5e7eb',
    'Provident fund': '#38bdf8',
    'Mutual fund': '#34d399',
    'Pension fund': '#a855f7',
    'Education fund': '#f97316',
    Cash: '#4ade80',
    'Real estate': '#fb7185',
    'Other assets': '#6366f1',
  }

  const assetSegments = Object.entries(byCategory).map(([cat, val]) => ({
    label: cat,
    value: val,
    color: categoryColors[cat] || '#38bdf8',
  }))

  const handleChangeAsset = (id: number, field: 'name' | 'category' | 'value', value: string) => {
    setAssets((prev) =>
      prev.map((asset) =>
        asset.id === id
          ? { ...asset, [field]: field === 'value' ? Number(value) || 0 : value }
          : asset,
      ),
    )
  }

  const handleAddAsset = () => {
    setAssets((prev) => {
      const nextId = prev.length ? Math.max(...prev.map((a) => a.id)) + 1 : 1
      return [
        ...prev,
        {
          id: nextId,
          name: '',
          category: 'Other assets',
          value: 0,
        },
      ]
    })
  }

  const handleDeleteAsset = (id: number) => {
    setAssets((prev) => prev.filter((a) => a.id !== id))
  }

  // שמירה אוטומטית בכל שינוי של assets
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
            <span className="asset-card-value">₪ {totalAssets.toLocaleString('he-IL')}</span>
          </div>
          <div className="asset-card-categories">
            {Object.entries(byCategory).map(([cat, val]) => (
              <div key={cat} className="asset-category-row">
                <span className="asset-category-name">{cat}</span>
                <span className="asset-category-amount">₪ {val.toLocaleString('he-IL')}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="assets-table-wrapper">
        <div className="card">
          <h2>My assets</h2>
          <p className="muted small">
            Track all your assets: gold, silver, provident funds, mutual funds, cash and more.
          </p>
          {assetSegments.length > 0 && (
            <div className="assets-donut">
              <DonutChart segments={assetSegments} />
            </div>
          )}
          <div className="assets-table">
            <div className="assets-header-row">
              <span>Name</span>
              <span>Category</span>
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
                <select
                  className="assets-select"
                  value={a.category}
                  onChange={(e) => handleChangeAsset(a.id, 'category', e.target.value)}
                >
                  {assetCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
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
            + Add asset
          </button>
        </div>
      </div>
    </div>
  )
}

export default MyPropertiesPage