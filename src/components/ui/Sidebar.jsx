import { useState, useRef, useEffect } from 'react'
import AlthieraLogo from './Logo.jsx'
import Icon from './Icon.jsx'

export default function Sidebar({ current, onNav, t, lang, setLang, user, onSignOut }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    if (!menuOpen) return
    const handler = (e) => {
      if (!menuRef.current?.contains(e.target)) setMenuOpen(false)
    }
    window.addEventListener('mousedown', handler)
    return () => window.removeEventListener('mousedown', handler)
  }, [menuOpen])

  const items = [
    { key: 'dashboard', icon: 'home', label: t.nav_dashboard },
    { key: 'assessment', icon: 'clipboard', label: t.nav_assessment },
    { key: 'history', icon: 'history', label: t.nav_history },
    { key: 'analytics', icon: 'chart', label: t.nav_analytics },
    { key: 'chat', icon: 'chat', label: t.nav_chat },
  ]

  const displayName = user?.given_name || user?.name?.split(' ')[0] || 'Aulia'
  const displayEmail = user?.email || 'aulia@gmail.com'
  const initial = (user?.name || displayName).slice(0, 1).toUpperCase()

  return (
    <aside
      style={{
        width: 240,
        background: '#FAFBFC',
        borderRight: '1px solid #EEF1F4',
        padding: 18,
        display: 'flex',
        flexDirection: 'column',
        flexShrink: 0,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 8px 22px' }}>
        <AlthieraLogo size={26} />
        <span style={{ fontSize: 17, fontWeight: 600, letterSpacing: -0.3 }}>Althiera</span>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {items.map((it) => {
          const active = current === it.key
          return (
            <button
              key={it.key}
              onClick={() => onNav(it.key)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '9px 10px',
                borderRadius: 8,
                border: 'none',
                textAlign: 'left',
                cursor: 'pointer',
                background: active ? '#fff' : 'transparent',
                color: active ? '#0F172A' : '#64748B',
                fontWeight: active ? 500 : 400,
                fontSize: 14,
                fontFamily: 'inherit',
                boxShadow: active
                  ? '0 1px 2px rgba(15,23,42,.04), inset 0 0 0 1px #EEF1F4'
                  : 'none',
                transition: 'background .15s, color .15s',
              }}
            >
              <Icon name={it.icon} size={17} />
              {it.label}
            </button>
          )
        })}
      </nav>

      <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', gap: 4, padding: 4, background: '#F1F5F9', borderRadius: 8 }}>
          {['id', 'en'].map((L) => (
            <button
              key={L}
              onClick={() => setLang(L)}
              style={{
                flex: 1,
                padding: '5px 0',
                border: 'none',
                borderRadius: 6,
                background: lang === L ? '#fff' : 'transparent',
                color: lang === L ? '#0F172A' : '#64748B',
                fontSize: 12,
                fontWeight: 500,
                cursor: 'pointer',
                fontFamily: 'inherit',
                boxShadow: lang === L ? '0 1px 2px rgba(15,23,42,.05)' : 'none',
              }}
            >
              {L.toUpperCase()}
            </button>
          ))}
        </div>

        <div ref={menuRef} style={{ position: 'relative' }}>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '8px 6px',
              border: 'none',
              borderRadius: 8,
              background: menuOpen ? '#F1F5F9' : 'transparent',
              cursor: 'pointer',
              fontFamily: 'inherit',
              textAlign: 'left',
            }}
          >
            {user?.picture ? (
              <img
                src={user.picture}
                alt=""
                referrerPolicy="no-referrer"
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 999,
                  objectFit: 'cover',
                }}
              />
            ) : (
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 999,
                  background: 'linear-gradient(135deg, #7C3AED, #06B6D4)',
                  display: 'grid',
                  placeItems: 'center',
                  color: '#fff',
                  fontSize: 13,
                  fontWeight: 600,
                  flexShrink: 0,
                }}
              >
                {initial}
              </div>
            )}
            <div style={{ minWidth: 0, flex: 1 }}>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 500,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {displayName}
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: '#94A3B8',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {displayEmail}
              </div>
            </div>
          </button>

          {menuOpen && (
            <div
              style={{
                position: 'absolute',
                bottom: '100%',
                left: 0,
                right: 0,
                marginBottom: 6,
                background: '#fff',
                border: '1px solid #EEF1F4',
                borderRadius: 10,
                boxShadow: '0 10px 30px -10px rgba(15,23,42,.18)',
                padding: 4,
                zIndex: 10,
              }}
            >
              <button
                onClick={() => {
                  setMenuOpen(false)
                  onSignOut?.()
                }}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 10px',
                  border: 'none',
                  borderRadius: 6,
                  background: 'transparent',
                  color: '#0F172A',
                  fontSize: 13,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  textAlign: 'left',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = '#F8FAFC')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >
                <Icon name="arrow-left" size={14} />
                {lang === 'id' ? 'Keluar' : 'Sign out'}
              </button>
            </div>
          )}
        </div>
      </div>
    </aside>
  )
}
