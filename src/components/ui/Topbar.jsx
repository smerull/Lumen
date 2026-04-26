export default function Topbar({ title, subtitle, action }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        gap: 16,
        padding: '28px 32px 18px',
        borderBottom: '1px solid #EEF1F4',
      }}
    >
      <div>
        <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: -0.4 }}>{title}</div>
        {subtitle && <div style={{ fontSize: 13, color: '#64748B', marginTop: 4 }}>{subtitle}</div>}
      </div>
      {action}
    </div>
  )
}
