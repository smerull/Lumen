import { useEffect, useRef, useState } from 'react'
import AlthieraLogo from '../components/ui/Logo.jsx'
import Icon from '../components/ui/Icon.jsx'
import Button from '../components/ui/Button.jsx'
import {
  isGoogleConfigured,
  setupGoogleAuth,
  renderGoogleButton,
} from '../utils/googleAuth.js'

export default function Login({ t, lang, onSignIn, onGoogleUser, onBack }) {
  const googleSlotRef = useRef(null)
  const [authError, setAuthError] = useState('')

  useEffect(() => {
    if (!isGoogleConfigured) return
    let cancelled = false
    setupGoogleAuth((user) => {
      if (cancelled) return
      onGoogleUser?.(user)
    })
      .then(() => {
        if (!cancelled && googleSlotRef.current) {
          renderGoogleButton(googleSlotRef.current, {
            locale: lang === 'id' ? 'id' : 'en',
          })
        }
      })
      .catch((err) => {
        if (!cancelled) setAuthError(err.message)
      })
    return () => {
      cancelled = true
    }
  }, [lang, onGoogleUser])

  return (
    <div
      className="fade-in"
      style={{
        minHeight: '100%',
        background: 'linear-gradient(180deg, #FAFBFF 0%, #FFFFFF 50%)',
        display: 'grid',
        placeItems: 'center',
        padding: 24,
      }}
    >
      <div style={{ width: 400 }}>
        <button
          onClick={onBack}
          style={{
            background: 'none',
            border: 'none',
            color: '#64748B',
            fontSize: 13,
            cursor: 'pointer',
            marginBottom: 24,
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            padding: 0,
            fontFamily: 'inherit',
          }}
        >
          <Icon name="arrow-left" size={14} /> Althiera
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
          <AlthieraLogo size={32} />
          <span style={{ fontSize: 22, fontWeight: 600, letterSpacing: -0.4 }}>Althiera</span>
        </div>
        <h1 style={{ fontSize: 28, fontWeight: 600, letterSpacing: -0.6, margin: '0 0 8px' }}>
          {t.welcome_back}
        </h1>
        <p style={{ fontSize: 14, color: '#64748B', margin: '0 0 28px' }}>{t.sign_in_sub}</p>

        {isGoogleConfigured ? (
          <div
            ref={googleSlotRef}
            style={{ display: 'flex', justifyContent: 'center', minHeight: 44 }}
          />
        ) : (
          <Button variant="secondary" full size="lg" onClick={onSignIn}>
            <svg width="16" height="16" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.5 12.2c0-.7-.1-1.4-.2-2.1H12v4h5.9c-.3 1.4-1 2.5-2.2 3.3v2.8h3.6c2.1-2 3.2-4.9 3.2-8z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.9 0 5.4-1 7.2-2.6l-3.6-2.8c-1 .7-2.3 1.1-3.6 1.1-2.8 0-5.2-1.9-6-4.4H2.3v2.9C4.1 20.7 7.8 23 12 23z"
              />
              <path
                fill="#FBBC04"
                d="M6 14.3c-.2-.7-.3-1.4-.3-2.3s.1-1.6.3-2.3V6.8H2.3C1.5 8.4 1 10.1 1 12s.5 3.6 1.3 5.2L6 14.3z"
              />
              <path
                fill="#EA4335"
                d="M12 5.4c1.6 0 3 .5 4.1 1.6l3.1-3.1C17.4 2.1 14.9 1 12 1 7.8 1 4.1 3.3 2.3 6.8L6 9.7c.8-2.5 3.2-4.3 6-4.3z"
              />
            </svg>
            {t.continue_google}
          </Button>
        )}

        {authError && (
          <div
            style={{
              marginTop: 10,
              fontSize: 12,
              color: '#DC2626',
              textAlign: 'center',
            }}
          >
            {authError}
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '20px 0' }}>
          <div style={{ flex: 1, height: 1, background: '#E2E8F0' }} />
          <span
            style={{
              fontSize: 11,
              color: '#94A3B8',
              textTransform: 'uppercase',
              letterSpacing: 1,
            }}
          >
            {t.or}
          </span>
          <div style={{ flex: 1, height: 1, background: '#E2E8F0' }} />
        </div>

        <form
          style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
          onSubmit={(e) => {
            e.preventDefault()
            onSignIn()
          }}
        >
          <input
            type="email"
            placeholder={t.email}
            defaultValue="aulia@gmail.com"
            style={{
              padding: '12px 14px',
              border: '1px solid #E2E8F0',
              borderRadius: 10,
              fontSize: 14,
              fontFamily: 'inherit',
              outline: 'none',
            }}
          />
          <input
            type="password"
            placeholder={t.password}
            defaultValue="althierabright"
            style={{
              padding: '12px 14px',
              border: '1px solid #E2E8F0',
              borderRadius: 10,
              fontSize: 14,
              fontFamily: 'inherit',
              outline: 'none',
            }}
          />
          <Button variant="primary" size="lg" full type="submit">
            {t.cta_login}
          </Button>
        </form>

        <div style={{ fontSize: 13, color: '#64748B', textAlign: 'center', marginTop: 20 }}>
          {t.no_account}{' '}
          <button
            onClick={onSignIn}
            style={{
              background: 'none',
              border: 'none',
              color: '#0F172A',
              fontWeight: 500,
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >
            {t.create_account}
          </button>
        </div>
      </div>
    </div>
  )
}
