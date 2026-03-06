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

// default data למקרה שאין דוחות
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
  const { getToken } = useAuth() // 👈 לקבל token של Clerk

  // הבאת דוחות מה-API
  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = await getToken({ template: "default" })
        const res = await axios.get('http://localhost:5000/api/report/monthly', {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (res.data) setData(res.data)
        console.log("✅ Dashboard data:", res.data)
      } catch (error) {
        console.error('Error fetching dashboard data:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchDashboard()
  }, [getToken])

  // חישוב נכסים
  useEffect(() => {
    const saved = localStorage.getItem('myAssets')
    if (saved) {
      const assets: Asset[] = JSON.parse(saved)
      const total = assets.reduce((sum, a) => sum + (a.value || 0), 0)
      setTotalAssets(total)
    }
  }, [])

  if (loading) return <p>Loading...</p>

  // הגדרת סגמנטים לגרף donut
  const donutSegments: DonutSegment[] = data.categories.map((c, i) => ({
    label: c.name,
    value: c.spent,
    color: ['#60a5fa', '#34d399', '#fbbf24', '#f472b6', '#a855f7'][i % 5],
  }))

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
          <AssetCard total={totalAssets} />
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h2>Expenses by category</h2>
          <p className="muted small">Visual chart of spending by category</p>
          <DonutChart segments={donutSegments} />
        </div>

        <div className="card">
          <h2>Income by category</h2>
          <p className="muted small">Visual chart of Income by category</p>
          <DonutChart segments={donutSegments} />
        </div>
      </div>
    </>
  )
}

export default DashboardPage