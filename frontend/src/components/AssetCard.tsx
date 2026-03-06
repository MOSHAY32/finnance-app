import React, { useState, useEffect } from 'react'
import { useAuth } from '@clerk/clerk-react'
import '../pages/MyPropertiesPage.css'

export const AssetCard: React.FC = () => {
  const { getToken } = useAuth()
  const [total, setTotal] = useState(0)

  useEffect(() => {
    const fetchTotalAssets = async () => {
      try {
        const token = await getToken()
        const res = await fetch('http://localhost:5000/api/properties', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        if (!res.ok) throw new Error('Failed to fetch assets')
        const data = await res.json()
        if (Array.isArray(data)) {
          const sum = data.reduce(
            (acc, asset) => acc + (Number(asset.valueILS) || 0),
            0
          )
          setTotal(sum)
        }
      } catch (err) {
        console.error('Error fetching total assets:', err)
      }
    }

    fetchTotalAssets()
  }, [getToken])

  return (
    <div className="assets-card-wrapper">
      <div className="asset-card">
        <div className="asset-card-chip" />
        <div className="asset-card-header">
          <span className="asset-card-label">Your total assets are</span>
          <span className="asset-card-value">
            ₪ {total.toLocaleString('he-IL')}
          </span>
        </div>
      </div>
    </div>
  )
}