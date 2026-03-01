// src/pages/MyStocksPage.tsx
import { useState, useEffect } from 'react'
import { DonutChart } from '../components/charts/DonutChart'
import './Stocks.css'

type Stock = {
  id: number
  name: string
  valueUSD: number
  valueILS: number
  trend: 'up' | 'down' | 'neutral'
}

const API_KEY = 'd6gqov9r01qg85gvnig0d6gqov9r01qg85nvigg'

async function fetchStockPrice(symbol: string) {
  try {
    const res = await fetch(
      `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${API_KEY}`
    )
    const data = await res.json()
    return data.c || 0
  } catch (err) {
    console.error('Error fetching price for', symbol, err)
    return 0
  }
}

function MyStocksPage() {
  const [stocks, setStocks] = useState<Stock[]>([
    { id: 1, name: 'AAPL', valueUSD: 150, valueILS: 555, trend: 'up' },
    { id: 2, name: 'TSLA', valueUSD: 700, valueILS: 2590, trend: 'down' },
  ])
  const [search, setSearch] = useState('')

  // --- עדכון מחירי המניות כל דקה ---
  const updatePrices = async () => {
    const updated = await Promise.all(
      stocks.map(async (s) => {
        if (!s.name) return s
        const priceUSD = await fetchStockPrice(s.name)
        return {
          ...s,
          trend:
            priceUSD > s.valueUSD
              ? 'up'
              : priceUSD < s.valueUSD
              ? 'down'
              : 'neutral',
          valueUSD: priceUSD,
          valueILS: +(priceUSD * 3.7).toFixed(2),
        }
      })
    )
    setStocks(updated)
  }

  useEffect(() => {
    updatePrices()
    const interval = setInterval(updatePrices, 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  // --- הוספת מניה ידנית ---
  const handleAddStock = () => {
    const nextId = stocks.length ? Math.max(...stocks.map((s) => s.id)) + 1 : 1
    setStocks([
      ...stocks,
      { id: nextId, name: '', valueUSD: 0, valueILS: 0, trend: 'neutral' },
    ])
  }

  // --- חיפוש מניה בינלאומית והוספתה ---
  const handleSearch = async () => {
    if (!search) return
    const symbol = search.toUpperCase()
    const priceUSD = await fetchStockPrice(symbol)
    if (priceUSD === 0) {
      alert('Stock not found or invalid symbol')
      return
    }
    const nextId = stocks.length ? Math.max(...stocks.map((s) => s.id)) + 1 : 1
    setStocks([
      ...stocks,
      {
        id: nextId,
        name: symbol,
        valueUSD: priceUSD,
        valueILS: +(priceUSD * 3.7).toFixed(2),
        trend: 'neutral',
      },
    ])
    setSearch('')
  }

  const handleDeleteStock = (id: number) => {
    setStocks((prev) => prev.filter((s) => s.id !== id))
  }

  const stockSegments = stocks.map((s, i) => ({
    label: s.name || `Stock ${i + 1}`,
    value: s.valueILS || 0,
    color: `hsl(${(i * 60) % 360}, 70%, 50%)`,
  }))

  return (
    <div className="stocks-layout">
      <h1>My Stocks</h1>

      {stockSegments.length > 0 && (
        <div className="stocks-donut">
          <DonutChart segments={stockSegments} />
        </div>
      )}

      <div className="stocks-table-wrapper">
        <div className="stocks-table">
          <div className="stocks-header-row">
            <span>Stock</span>
            <span>Value USD</span>
            <span>Value ILS</span>
            <span>Trend</span>
            <span />
          </div>

          {stocks.map((s) => (
            <div key={s.id} className="stocks-row">
              <input
                className="stocks-input"
                placeholder="Stock name"
                value={s.name}
                onChange={(e) =>
                  setStocks((prev) =>
                    prev.map((st) =>
                      st.id === s.id ? { ...st, name: e.target.value } : st
                    )
                  )
                }
              />
              <input
                className="stocks-input stocks-input-value"
                placeholder="0"
                value={s.valueUSD}
                onChange={(e) =>
                  setStocks((prev) =>
                    prev.map((st) =>
                      st.id === s.id
                        ? { ...st, valueUSD: Number(e.target.value) || 0 }
                        : st
                    )
                  )
                }
              />
              <input
                className="stocks-input stocks-input-value"
                placeholder="0"
                value={s.valueILS}
                onChange={(e) =>
                  setStocks((prev) =>
                    prev.map((st) =>
                      st.id === s.id
                        ? { ...st, valueILS: Number(e.target.value) || 0 }
                        : st
                    )
                  )
                }
              />
              <div
                className={`stocks-trend-dot ${
                  s.trend === 'up'
                    ? 'up'
                    : s.trend === 'down'
                    ? 'down'
                    : 'neutral'
                }`}
              />
              <button
                type="button"
                className="stocks-delete-btn"
                onClick={() => handleDeleteStock(s.id)}
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        {/* כפתור Add + חיפוש בתחתית הטבלה, בשורה אחת */}
        <div className="stocks-controls">
          <button className="add-row-btn" onClick={handleAddStock}>
            + Add stock
          </button>
          <input
            className="stocks-input search-input"
            placeholder="Search symbol"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>
    </div>
  )
}

export default MyStocksPage