type YearPoint = {
  label: string
  income: number
  expense: number
}

type YearCandleChartProps = {
  data: YearPoint[]
}

export function YearCandleChart({ data }: YearCandleChartProps) {
  const max = Math.max(
    1,
    ...data.map((d) => Math.max(d.income, d.expense)),
  )

  return (
    <div className="candle-chart">
      {data.map((d) => {
        const incomePct = Math.round((d.income / max) * 100)
        const expensePct = Math.round((d.expense / max) * 100)
        return (
          <div key={d.label} className="candle-month">
            <div className="candle-bars">
              <div className="candle-bar income" style={{ height: `${incomePct}%` }} />
              <div className="candle-bar expense" style={{ height: `${expensePct}%` }} />
            </div>
            <div className="candle-label">{d.label}</div>
          </div>
        )
      })}
    </div>
  )
}

