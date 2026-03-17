// src/pages/MyStocksPage.tsx
import { useState, useEffect } from 'react'
import { DonutChart } from '../components/charts/DonutChart'
import './Stocks.css'
import { StockModal } from '../components/charts/StockModal'
import axios from 'axios'
import { useAuth } from "@clerk/clerk-react"

type Stock = {
  _id?: string
  name: string
  valueUSD: number
  valueILS: number
  trend: 'up' | 'down' | 'neutral'
}

const API_KEY = 'd6gqov9r01qg85gvnig0d6gqov9r01qg85gvnigg'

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

function MyStocksPage() {
  const [stocks, setStocks] = useState<Stock[]>([])
  const [search, setSearch] = useState('')
  const [modalStock, setModalStock] = useState<string | null>(null)
  const { getToken } = useAuth()

  // 🔹 Fetch מניות מה־DB
  const fetchStocksFromDB = async () => {
    try {
      const token = await getToken()
      const res = await axios.get(`http://${import.meta.env.VITE_API_URL}/api/stocks`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      setStocks(res.data)
    } catch (err) {
      console.error('Error fetching stocks:', err)
    }
  }

  // 🔹 Save מניה חדשה ל־DB
  const saveStockToDB = async (stock: Stock) => {
    try {
      const token = await getToken()
      const res = await axios.post(`http://${import.meta.env.VITE_API_URL}/api/stocks`, stock, {
        headers: { Authorization: `Bearer ${token}` },
      })
      return res.data
    } catch (err) {
      console.error('Error saving stock:', err)
      return null
    }
  }

  // 🔹 Delete מניה מה־DB
  const deleteStockFromDB = async (id: string) => {
    try {
      const token = await getToken()
      await axios.delete(`http://${import.meta.env.VITE_API_URL}/api/stocks/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
    } catch (err) {
      console.error('Error deleting stock:', err)
    }
  }

  // 🔹 Update prices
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
  }

  useEffect(() => {
    fetchStocksFromDB()
    const interval = setInterval(updatePrices, 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  const handleAddStock = async () => {
    const newStock: Stock = { name: '', valueUSD: 0, valueILS: 0, trend: 'neutral' }
    setStocks(prev => [...prev, newStock])
    const saved = await saveStockToDB(newStock)
    if (saved) {
      setStocks(prev => prev.map(s => (s === newStock ? saved : s)))
    }
  }

  const handleSearch = async () => {
    if (!search) return
    const symbol = search.toUpperCase()
    const priceUSD = await fetchStockPrice(symbol)

    if (!priceUSD) {
      alert(`Stock "${symbol}" not found or API key issue. You can add it manually with +Add Stock`)
      return
    }

    const newStock: Stock = {
      name: symbol,
      valueUSD: priceUSD,
      valueILS: +(priceUSD * 3.7).toFixed(2),
      trend: 'neutral',
    }

    const saved = await saveStockToDB(newStock)
    if (saved) {
      setStocks(prev => [...prev, saved])
      setSearch('')
    }
  }

  const handleDeleteStock = async (_id?: string) => {
    if (!_id) return
    await deleteStockFromDB(_id)
    setStocks(prev => prev.filter(s => s._id !== _id))
  }

  const handleChangeStockName = (id: string | undefined, name: string) => {
    if (!id) return
    setStocks(prev => prev.map(s => (s._id === id ? { ...s, name } : s)))
  }

  const handleChangeStockValue = (id: string | undefined, valueUSD: number, valueILS: number) => {
    if (!id) return
    setStocks(prev => prev.map(s => (s._id === id ? { ...s, valueUSD, valueILS } : s)))
  }

  const stockSegments = stocks.map((s, i) => ({
    label: s.name || `Stock ${i + 1}`,
    value: s.valueILS || 0,
    color: `hsl(${(i * 60) % 360}, 70%, 50%)`,
  }))

  const handleOpenModal = (symbol: string) => setModalStock(symbol)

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
            <div key={s._id || s.name} className="stocks-row">
              <input
                className="stocks-input"
                placeholder="Stock name"
                value={s.name}
                onChange={(e) => handleChangeStockName(s._id, e.target.value)}
              />
              <input
                className="stocks-input stocks-input-value"
                placeholder="0"
                value={s.valueUSD}
                onChange={(e) =>
                  handleChangeStockValue(s._id, Number(e.target.value) || 0, s.valueILS)
                }
              />
              <input
                className="stocks-input stocks-input-value"
                placeholder="0"
                value={s.valueILS}
                onChange={(e) =>
                  handleChangeStockValue(s._id, s.valueUSD, Number(e.target.value) || 0)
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
                onClick={() => handleDeleteStock(s._id)}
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

      {modalStock && (
        <StockModal
          symbol={modalStock}
          onClose={() => setModalStock(null)}
          data={[]} // כרגע ריק
        />
      )}
    </div>
  )
}

export default MyStocksPage