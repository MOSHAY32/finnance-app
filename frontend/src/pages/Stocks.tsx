// src/pages/MyStocksPage.tsx
import { useState, useEffect } from 'react'
import { DonutChart } from '../components/charts/DonutChart'
import './Stocks.css'
import { StockModal } from '../components/charts/StockModal'

type Stock = {
  id: number
  name: string
  valueUSD: number
  valueILS: number
  trend: 'up' | 'down' | 'neutral'
}

const API_KEY = 'd6gqov9r01qg85gvnig0d6gqov9r01qg85gvnigg'

// פונקציה שמושכת מחיר אמיתי מה־Finnhub
async function fetchStockPrice(symbol: string) {
  try {
    const res = await fetch(
      `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${API_KEY}`
    )
    const data = await res.json()
    if (!data.c || data.c === 0) return null
    return data.c
  } catch (err) {
    console.error('Error fetching price for', symbol, err)
    return null
  }
}

// פונקציות עזר ל־localStorage
function saveStocksToStorage(stocks: Stock[]) {
  localStorage.setItem('myStocks', JSON.stringify(stocks))
}

function loadStocksFromStorage(): Stock[] | null {
  const data = localStorage.getItem('myStocks')
  if (!data) return null
  try {
    return JSON.parse(data)
  } catch {
    return null
  }
}

function MyStocksPage() {
  const [stocks, setStocks] = useState<Stock[]>(() => {
    const stored = loadStocksFromStorage()
    return stored ?? [
      { id: 1, name: 'AAPL', valueUSD: 150, valueILS: 555, trend: 'up' },
      { id: 2, name: 'TSLA', valueUSD: 700, valueILS: 2590, trend: 'down' },
    ]
  })

  const [search, setSearch] = useState('')

  const updatePrices = async () => {
    const updated = await Promise.all(
      stocks.map(async (s) => {
        if (!s.name) return s
        const priceUSD = await fetchStockPrice(s.name)
        if (!priceUSD) return s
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
    saveStocksToStorage(updated)
  }

  useEffect(() => {
    updatePrices()
    const interval = setInterval(updatePrices, 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  const handleAddStock = () => {
    const nextId = stocks.length ? Math.max(...stocks.map((s) => s.id)) + 1 : 1
    const newStock: Stock = { id: nextId, name: '', valueUSD: 0, valueILS: 0, trend: 'neutral' }
    const updated = [...stocks, newStock]
    setStocks(updated)
    saveStocksToStorage(updated)
  }

  const handleSearch = async () => {
    if (!search) return
    const symbol = search.toUpperCase()
    const priceUSD = await fetchStockPrice(symbol)

    if (!priceUSD) {
      alert(`Stock "${symbol}" not found or API key issue. You can add it manually with +Add Stock`)
      return
    }

    const nextId = stocks.length ? Math.max(...stocks.map((s) => s.id)) + 1 : 1
    const updated = [
      ...stocks,
      {
        id: nextId,
        name: symbol,
        valueUSD: priceUSD,
        valueILS: +(priceUSD * 3.7).toFixed(2),
        trend: 'neutral',
      },
    ]
    setStocks(updated)
    saveStocksToStorage(updated)
    setSearch('')
  }

  const handleDeleteStock = (id: number) => {
    const updated = stocks.filter((s) => s.id !== id)
    setStocks(updated)
    saveStocksToStorage(updated)
  }

  const handleChangeStockName = (id: number, name: string) => {
    const updated = stocks.map((s) => (s.id === id ? { ...s, name } : s))
    setStocks(updated)
    saveStocksToStorage(updated)
  }

  const handleChangeStockValue = (id: number, valueUSD: number, valueILS: number) => {
    const updated = stocks.map((s) =>
      s.id === id ? { ...s, valueUSD, valueILS } : s
    )
    setStocks(updated)
    saveStocksToStorage(updated)
  }

  const stockSegments = stocks.map((s, i) => ({
    label: s.name || `Stock ${i + 1}`,
    value: s.valueILS || 0,
    color: `hsl(${(i * 60) % 360}, 70%, 50%)`,
  }))

  const [modalStock, setModalStock] = useState<string | null>(null)

  const handleOpenModal = (symbol: string) => {
    setModalStock(symbol)
  }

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
            <span style={{ textAlign: 'center' }}>Value ILS</span>
            <span style={{ textAlign: 'center' }}>Trend</span>
            <span />
          </div>

          {stocks.map((s) => (
            <div key={s.id} className="stocks-row">
              <input
                className="stocks-input"
                placeholder="Stock name"
                value={s.name}
                onChange={(e) => handleChangeStockName(s.id, e.target.value)}
              />
              <input
                className="stocks-input stocks-input-value"
                placeholder="0"
                value={s.valueUSD}
                onChange={(e) =>
                  handleChangeStockValue(s.id, Number(e.target.value) || 0, s.valueILS)
                }
              />
              <input
                className="stocks-input stocks-input-value"
                placeholder="0"
                value={s.valueILS}
                onChange={(e) =>
                  handleChangeStockValue(s.id, s.valueUSD, Number(e.target.value) || 0)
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
                className="stocks-details-btn"
                onClick={() => handleOpenModal(s.name)}
              >
                Graph
              </button>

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

        <div className="stocks-controls">
          <div className="search-bar">
            <input
              type="text"
              className="search-input-modern"
              placeholder="Search stock symbol (AAPL, TSLA...)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSearch()
              }}
            />
            <button className="search-button" onClick={handleSearch} type="button">
              🔍
            </button>
          </div>
        </div>
      </div>

      {/* ----- Stock Modal ----- */}
      {modalStock && (
        <StockModal
          symbol={modalStock}
          onClose={() => setModalStock(null)}
          data={[]} // כרגע ריק, רק לראות את החלון
        />
      )}
    </div>
  )
}

export default MyStocksPage