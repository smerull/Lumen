export default function Card({ children, padding = 24, style, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: '#fff',
        border: '1px solid #EEF1F4',
        borderRadius: 16,
        padding,
        boxShadow: '0 1px 2px rgba(15,23,42,.04)',
        cursor: onClick ? 'pointer' : 'default',
        ...style,
      }}
    >
      {children}
    </div>
  )
}
