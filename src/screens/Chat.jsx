import { useEffect, useRef, useState } from 'react'
import Topbar from '../components/ui/Topbar.jsx'
import Button from '../components/ui/Button.jsx'
import Icon from '../components/ui/Icon.jsx'

export default function Chat({ t, lang }) {
  const [msgs, setMsgs] = useState([{ role: 'ai', text: t.chat_init }])
  const [input, setInput] = useState('')
  const [thinking, setThinking] = useState(false)
  const scrollRef = useRef(null)

  useEffect(() => {
    setMsgs([{ role: 'ai', text: t.chat_init }])
  }, [t.chat_init])

  useEffect(() => {
    scrollRef.current?.scrollTo?.({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [msgs, thinking])

  const send = () => {
    if (!input.trim()) return
    const text = input
    setMsgs((m) => [...m, { role: 'user', text }])
    setInput('')
    setThinking(true)
    setTimeout(() => {
      setMsgs((m) => [...m, { role: 'ai', text: t.chat_reply }])
      setThinking(false)
    }, 1100)
  }

  const suggestions = [t.suggestion_1, t.suggestion_2, t.suggestion_3]

  return (
    <div className="fade-in" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <Topbar title="Althiera AI" subtitle={t.chat_intro} />
      <div ref={scrollRef} style={{ flex: 1, overflow: 'auto', padding: '24px 32px' }}>
        <div
          style={{
            maxWidth: 720,
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          {msgs.map((m, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                gap: 10,
                justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start',
              }}
            >
              {m.role === 'ai' && (
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 8,
                    background: 'linear-gradient(135deg, #7C3AED, #06B6D4)',
                    display: 'grid',
                    placeItems: 'center',
                    color: '#fff',
                    flexShrink: 0,
                  }}
                >
                  <Icon name="sparkle" size={14} />
                </div>
              )}
              <div
                style={{
                  maxWidth: 480,
                  padding: '12px 16px',
                  borderRadius: 14,
                  fontSize: 14,
                  lineHeight: 1.5,
                  background: m.role === 'user' ? '#0F172A' : '#fff',
                  color: m.role === 'user' ? '#fff' : '#0F172A',
                  border: m.role === 'user' ? 'none' : '1px solid #EEF1F4',
                }}
              >
                {m.text}
              </div>
            </div>
          ))}
          {thinking && (
            <div style={{ display: 'flex', gap: 10 }}>
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  background: 'linear-gradient(135deg, #7C3AED, #06B6D4)',
                  display: 'grid',
                  placeItems: 'center',
                  color: '#fff',
                }}
              >
                <Icon name="sparkle" size={14} />
              </div>
              <div
                style={{
                  padding: '12px 16px',
                  borderRadius: 14,
                  background: '#fff',
                  border: '1px solid #EEF1F4',
                  display: 'flex',
                  gap: 4,
                }}
              >
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: 999,
                      background: '#94A3B8',
                      animation: `bounce 1.2s ${i * 0.15}s infinite`,
                    }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <div style={{ padding: '0 32px 24px' }}>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          {msgs.length <= 1 && (
            <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
              {suggestions.map((s, i) => (
                <button
                  key={i}
                  onClick={() => setInput(s)}
                  style={{
                    padding: '8px 14px',
                    borderRadius: 999,
                    border: '1px solid #E2E8F0',
                    background: '#fff',
                    fontSize: 12,
                    cursor: 'pointer',
                    color: '#334155',
                    fontFamily: 'inherit',
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
          <div
            style={{
              display: 'flex',
              gap: 8,
              padding: 6,
              border: '1px solid #E2E8F0',
              borderRadius: 12,
              background: '#fff',
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send()}
              placeholder={t.chat_placeholder}
              style={{
                flex: 1,
                border: 'none',
                outline: 'none',
                padding: '10px 12px',
                fontSize: 14,
                fontFamily: 'inherit',
                background: 'transparent',
              }}
            />
            <Button variant="accent" icon="send" onClick={send} disabled={!input.trim()}>
              {t.chat_send}
            </Button>
          </div>
          <div
            style={{
              fontSize: 11,
              color: '#94A3B8',
              marginTop: 10,
              textAlign: 'center',
            }}
          >
            {t.disclaimer}
          </div>
        </div>
      </div>
    </div>
  )
}
