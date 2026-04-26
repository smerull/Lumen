export default function Bars({ items, color = '#0F172A', labelW = 160, max }) {
  const m = max ?? Math.max(...items.map((i) => i.val), 0.0001)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {items.map((it, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: labelW,
              fontSize: 13,
              color: '#475569',
              textAlign: 'right',
              flexShrink: 0,
            }}
          >
            {it.label}
          </div>
          <div
            style={{
              flex: 1,
              height: 10,
              background: '#F1F5F9',
              borderRadius: 999,
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${(it.val / m) * 100}%`,
                height: '100%',
                background: it.color || color,
                borderRadius: 999,
                transition: 'width .5s cubic-bezier(.2,.7,.2,1)',
              }}
            />
          </div>
          <div
            style={{
              width: 44,
              fontSize: 12,
              color: '#64748B',
              fontVariantNumeric: 'tabular-nums',
              textAlign: 'right',
            }}
          >
            {typeof it.val === 'number' && it.val < 1 ? `${Math.round(it.val * 100)}%` : it.val}
          </div>
        </div>
      ))}
    </div>
  )
}
