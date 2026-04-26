export default function Spark({ values, w = 220, h = 60, color = '#0F172A', fill = 'rgba(124,58,237,.08)' }) {
  if (!values?.length) return null
  const max = Math.max(...values)
  const min = Math.min(...values)
  const range = max - min || 1
  const pts = values.map((v, i) => [
    i * (w / Math.max(1, values.length - 1)),
    h - 6 - ((v - min) / range) * (h - 12),
  ])
  const d = pts.map((p, i) => (i === 0 ? `M${p[0]},${p[1]}` : `L${p[0]},${p[1]}`)).join(' ')
  const area = `${d} L${w},${h} L0,${h} Z`
  const last = pts[pts.length - 1]
  return (
    <svg width={w} height={h} aria-hidden="true">
      <path d={area} fill={fill} />
      <path d={d} fill="none" stroke={color} strokeWidth={2} />
      <circle cx={last[0]} cy={last[1]} r={3} fill={color} />
    </svg>
  )
}
