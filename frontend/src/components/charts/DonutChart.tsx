type DonutSegment = {
  label: string
  value: number
  color: string
}

type DonutChartProps = {
  segments: DonutSegment[]
  size?: number
  thickness?: number
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
}

function arcPath(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle)
  const end = polarToCartesian(cx, cy, r, startAngle)
  const largeArc = endAngle - startAngle <= 180 ? 0 : 1
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y}`
}

export function DonutChart({ segments, size = 220, thickness = 18 }: DonutChartProps) {
  const total = segments.reduce((s, x) => s + x.value, 0) || 1
  const cx = size / 2
  const cy = size / 2
  const r = (size - thickness) / 2

  let angle = 0
  const paths = segments.map((seg) => {
    const sweep = (seg.value / total) * 360
    const start = angle
    const end = angle + sweep
    angle = end

    return {
      ...seg,
      d: arcPath(cx, cy, r, start, end),
    }
  })

  return (
    <div className="donut">
      <svg
        className="chart chart-donut"
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        role="img"
        aria-label="Category breakdown"
      >
        <circle
          cx={cx}
          cy={cy}
          r={r}
          stroke="rgba(148,163,184,0.25)"
          strokeWidth={thickness}
          fill="none"
        />
        {paths.map((p) => (
          <path
            key={p.label}
            d={p.d}
            fill="none"
            stroke={p.color}
            strokeWidth={thickness}
            strokeLinecap="round"
          />
        ))}
      </svg>

      <div className="donut-legend">
        {segments.map((s) => (
          <div key={s.label} className="legend-row">
            <span className="legend-dot" style={{ background: s.color }} />
            <span className="legend-label">{s.label}</span>
            <span className="legend-value">₪ {s.value.toLocaleString('he-IL')}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

