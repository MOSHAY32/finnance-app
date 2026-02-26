type SparklineProps = {
  values: number[]
  width?: number
  height?: number
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n))
}

export function Sparkline({ values, width = 520, height = 160 }: SparklineProps) {
  const safe = values.length ? values : [0]
  const min = Math.min(...safe)
  const max = Math.max(...safe)
  const range = max - min || 1

  const padX = 10
  const padY = 10

  const innerW = width - padX * 2
  const innerH = height - padY * 2

  const points = safe
    .map((v, i) => {
      const x = padX + (innerW * i) / Math.max(1, safe.length - 1)
      const y = padY + innerH - ((v - min) / range) * innerH
      return `${x.toFixed(2)},${y.toFixed(2)}`
    })
    .join(' ')

  const last = safe[safe.length - 1] ?? 0
  const lastNorm = clamp((last - min) / range, 0, 1)
  const endX = padX + innerW
  const endY = padY + innerH - lastNorm * innerH

  return (
    <svg
      className="chart chart-sparkline"
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Trend chart"
    >
      <defs>
        <linearGradient id="sparklineStroke" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="55%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#a855f7" />
        </linearGradient>
      </defs>

      <polyline points={points} fill="none" stroke="url(#sparklineStroke)" strokeWidth="3" />
      <circle cx={endX} cy={endY} r="5" fill="#38bdf8" />
      <circle cx={endX} cy={endY} r="10" fill="rgba(56,189,248,0.18)" />
    </svg>
  )
}

