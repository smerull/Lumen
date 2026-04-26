export default function Progress({ value, color = '#0F172A', height = 6 }) {
  const pct = Math.min(100, Math.max(0, value * 100))
  return (
    <div
      style={{
        width: '100%',
        height,
        background: '#F1F5F9',
        borderRadius: 999,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: `${pct}%`,
          height: '100%',
          background: color,
          transition: 'width .35s ease',
        }}
      />
    </div>
  )
}
