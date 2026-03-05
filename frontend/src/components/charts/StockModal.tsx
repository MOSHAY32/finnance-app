// src/components/charts/StockModal.tsx
import { useEffect, useRef, useState } from "react"
import { createChart } from "lightweight-charts"

type Props = {
  symbol: string
  onClose: () => void
}

const API_KEY = "cc50515cc992419bb3a56ef4c8c01b41"

export function StockModal({ symbol, onClose }: Props) {
  const chartRef = useRef<HTMLDivElement | null>(null)
  const [data, setData] = useState<{ time: number; value: number }[]>([])
  const [loading, setLoading] = useState(true)

  // ---- Fetch historical daily data רצף יומי ----
  useEffect(() => {
    const fetchDailyData = async () => {
      try {
        const res = await fetch(
          `https://api.twelvedata.com/time_series?symbol=${symbol}&interval=1day&outputsize=30&apikey=${API_KEY}`
        )
        const json = await res.json()

        if (!json.values) {
          console.warn("No daily history for", symbol, json)
          setData([])
        } else {
          const formatted = json.values
            .map((item: any) => ({
              time: Math.floor(new Date(item.datetime).getTime() / 1000),
              value: parseFloat(item.close),
            }))
            // סדר מהישן לחדש
            .reverse()
          setData(formatted)
        }
      } catch (err) {
        console.error("Error fetching Twelve Data history", err)
        setData([])
      } finally {
        setLoading(false)
      }
    }

    fetchDailyData()
  }, [symbol])

  // ---- Build chart ----
  useEffect(() => {
    if (!chartRef.current) return

    const chart = createChart(chartRef.current, {
      width: 600,
      height: 400,
      layout: { background: { color: "#fff" }, textColor: "#000" },
      rightPriceScale: { visible: true },
      timeScale: { timeVisible: true },
    })

    const series = chart.addLineSeries({
      color: "#4CAF50",
      lineWidth: 2,
    })

    if (data.length > 0) {
      series.setData(data)
    }

    return () => chart.remove()
  }, [data])

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: "#fff",
          padding: 20,
          borderRadius: 8,
          textAlign: "center",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h2>{symbol} Daily Chart</h2>

        {loading && <p>Loading chart...</p>}
        {!loading && data.length === 0 && (
          <p>No historical data available 😕</p>
        )}

        <div ref={chartRef} />

        <button
          onClick={onClose}
          style={{
            marginTop: 15,
            padding: "8px 16px",
            backgroundColor: "#f44336",
            color: "#fff",
            border: "none",
            borderRadius: 4,
            cursor: "pointer",
          }}
        >
          Close
        </button>
      </div>
    </div>
  )
}