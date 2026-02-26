type BarChartProps = {
  values: number[]
  labels?: string[]
  height?: number
}

export function BarChart({ values, labels = [], height = 160 }: BarChartProps) {
  const max = Math.max(1, ...values)

  return (
    <div className="bar-chart" style={{ height }}>
      {values.map((v, idx) => {
        const pct = Math.round((v / max) * 100)
        return (
          <div key={idx} className="bar">
            <div className="bar-fill" style={{ height: `${pct}%` }} />
            <div className="bar-label">{labels[idx] ?? ''}</div>
          </div>
        )
      })}
    </div>
  )
}

