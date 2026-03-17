import React, { useEffect, useState } from 'react'
import { DonutChart } from '../components/charts/DonutChart'
import { AssetCard } from '../components/AssetCard'
import axios from 'axios'
import { useAuth } from "@clerk/clerk-react"

interface Category {
  name: string
  spent: number
  budget: number
}

interface DonutSegment {
  label: string
  value: number
  color: string
}

interface DashboardData {
  totalBalance: number
  monthIncome: number
  monthExpenses: number
  monthName: string
  categories: Category[]
  incomeTrend: number[]
}

interface Asset {
  id: number
  name: string
  value: number
}

const defaultData: DashboardData = {
  totalBalance: 0,
  monthIncome: 0,
  monthExpenses: 0,
  monthName: '',
  categories: [
    { name: 'Rent', spent: 0, budget: 0 },
    { name: 'Groceries', spent: 0, budget: 0 },
    { name: 'Transport', spent: 0, budget: 0 },
    { name: 'Fun', spent: 0, budget: 0 },
    { name: 'Health', spent: 0, budget: 0 },
  ],
  incomeTrend: [0, 0, 0, 0, 0],
}

function DashboardPage() {
  const [data, setData] = useState<DashboardData>(defaultData)
  const [loading, setLoading] = useState(true)
  const [totalAssets, setTotalAssets] = useState(0)
  const { getToken } = useAuth()

  // הבאת דוחות ונכסים מה-API
  useEffect(() => {
    
    const fetchDashboardAndAssets = async () => {
      try {
        const token = await getToken()

        // 🔹 Fetch דוחות Dashboard
        const dashboardRes = await axios.get(`http://${import.meta.env.VITE_API_URL}/api/report/monthly`, {
          headers: { Authorization: `Bearer ${token}` },
          
        })
        if (dashboardRes.data) setData(dashboardRes.data)


        // 🔹 Fetch נכסים
        const assetsRes = await axios.get(`http://${import.meta.env.VITE_API_URL}/api/properties`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (assetsRes.data && Array.isArray(assetsRes.data)) {
          const total = assetsRes.data.reduce((sum: number, a: Asset) => sum + (a.value || 0), 0)
          setTotalAssets(total)
        } else {
          setTotalAssets(0)
        }

      } catch (error) {
        console.error('Error fetching dashboard or assets:', error)
        setTotalAssets(0)
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardAndAssets()
  }, [getToken])

  if (loading) return <p>Loading...</p>

  // סגמנטים להוצאות לפי קטגוריה
  const donutSegments: DonutSegment[] = data.categories.map((c, i) => ({
    label: c.name,
    value: c.spent,
    color: ['#60a5fa', '#34d399', '#fbbf24', '#f472b6', '#a855f7'][i % 5],
  }))

  // סגמנט הכנסה כולל (ללא קטגוריות)
  const incomeSegments: DonutSegment[] = [
    {
      label: 'This month income',
      value: data.monthIncome,
      color: '#34d399'
    }
  ]

  return (
    <>
      <div className="grid">
        <div className="card highlight">
          <h2>Total balance</h2>
          <p className="value">₪ {data.totalBalance.toLocaleString('he-IL')}</p>
          <p className="muted small">All accounts together</p>
        </div>

        <div className="card">
          <h2>This month income</h2>
          <p className="value positive">₪ {data.monthIncome.toLocaleString('he-IL')}</p>
          <p className="muted small">{data.monthName}</p>
        </div>

        <div className="card">
          <h2>This month expenses</h2>
          <p className="value negative">₪ {data.monthExpenses.toLocaleString('he-IL')}</p>
          <p className="muted small">{data.monthName}</p>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h2>Monthly plan</h2>
          <p className="muted small">
            Simple view of your plan: how much you wanted to spend and where you are now.
          </p>
          <div className="categories">
            {data.categories.map((c) => {
              const percent = c.budget > 0 ? Math.min(100, Math.round((c.spent / c.budget) * 100)) : 0
              return (
                <div key={c.name} className="category-row">
                  <div className="category-header">
                    <span>{c.name}</span>
                    <span className="category-amount">
                      ₪ {c.spent.toLocaleString('he-IL')} / ₪ {c.budget.toLocaleString('he-IL')}
                    </span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${percent}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
        <div className="card">
        <h2>My assets total</h2>
        <div className="card-content-bottom">
          <AssetCard total={totalAssets} />
        </div>
    </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h2>Expenses by category</h2>
          <p className="muted small">Visual chart of spending by category</p>
          <DonutChart segments={donutSegments} />
        </div>

        <div className="card">
          <h2>Income</h2>
          <p className="muted small">Visual chart of total income</p>
          <DonutChart segments={incomeSegments} />
        </div>
      </div>
    </>
  )
}

export default DashboardPage