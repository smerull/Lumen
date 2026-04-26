export default function Pill({ children, color = '#0F172A', bg = '#F1F5F9', style }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
        padding: '3px 10px',
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 500,
        color,
        background: bg,
        ...style,
      }}
    >
      {children}
    </span>
  )
}
