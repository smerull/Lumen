export default function Donut({ data, size = 160, thickness = 22, track = '#F1F5F9' }) {
  const total = data.reduce((a, b) => a + b.value, 0) || 1
  const r = size / 2 - thickness / 2
  const c = 2 * Math.PI * r
  let offset = 0
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={thickness} />
      {data.map((d, i) => {
        const frac = d.value / total
        const dash = `${frac * c} ${c}`
        const node = (
          <circle
            key={i}
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={d.color}
            strokeWidth={thickness}
            strokeDasharray={dash}
            strokeDashoffset={-offset}
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
            strokeLinecap="butt"
          />
        )
        offset += frac * c
        return node
      })}
    </svg>
  )
}
