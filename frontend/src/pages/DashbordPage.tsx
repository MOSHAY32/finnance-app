import React from 'react'
import { Sparkline } from '../components/charts/Sparkline'
import { DonutChart } from '../components/charts/DonutChart'
import { BarChart } from '../components/charts/BarChart'

function DashboardPage() {
  const totalBalance = 12450
  const monthIncome = 9300
  const monthExpenses = 4100
  const monthName = 'February 2026'

  const categories = [
    { name: 'Rent', spent: 3200, budget: 3200 },
    { name: 'Groceries', spent: 1100, budget: 1300 },
    { name: 'Transport', spent: 480, budget: 650 },
    { name: 'Fun', spent: 350, budget: 600 },
    { name: 'Health', spent: 260, budget: 400 },
  ]

  const donutSegments = [
    { label: 'Home', value: 3200, color: '#60a5fa' },
    { label: 'Food', value: 1100, color: '#34d399' },
    { label: 'Transport', value: 480, color: '#fbbf24' },
    { label: 'Health', value: 260, color: '#f472b6' },
    { label: 'Fun', value: 350, color: '#a855f7' },
  ]

  const trend = [7200, 8600, 7900, 9100, 8700, 9400, 9050, 9800, 9300]
  const monthlyBars = [3850, 4020, 3950, 4180, 4320, 4600, 4410, 4275, 4530]
  const monthlyLabels = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb']

  return (
    <>
      <div className="grid">
        <div className="card highlight">
          <h2>Total balance</h2>
          <p className="value">₪ {totalBalance.toLocaleString('he-IL')}</p>
          <p className="muted small">All accounts together</p>
        </div>
        <div className="card">
          <h2>This month income</h2>
          <p className="value positive">₪ {monthIncome.toLocaleString('he-IL')}</p>
          <p className="muted small">{monthName}</p>
        </div>
        <div className="card">
          <h2>This month expenses</h2>
          <p className="value negative">₪ {monthExpenses.toLocaleString('he-IL')}</p>
          <p className="muted small">{monthName}</p>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h2>Monthly plan</h2>
          <p className="muted small">
            Simple view of your plan: how much you wanted to spend and where you are now.
          </p>
          <div className="categories">
            {categories.map((c) => {
              const percent = Math.min(100, Math.round((c.spent / c.budget) * 100))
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
          <h2>Income trend</h2>
          <p className="muted small">Sparkline preview (placeholder data for now).</p>
          <Sparkline values={trend} />
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h2>Expenses by category</h2>
          <p className="muted small">Visual chart of spending by category</p>
          <DonutChart segments={donutSegments} />
        </div>
        <div className="card">
          <h2>Last 9 months</h2>
          <p className="muted small">Expenses history for the last months</p>
          <BarChart values={monthlyBars} labels={monthlyLabels} />
        </div>
      </div>
    </>
  )
}

export default DashboardPage