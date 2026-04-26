import { useState } from 'react'
import Topbar from '../components/ui/Topbar.jsx'
import Card from '../components/ui/Card.jsx'
import Pill from '../components/ui/Pill.jsx'
import Button from '../components/ui/Button.jsx'
import Icon from '../components/ui/Icon.jsx'
import { DISORDERS, DISORDER_KEYS } from '../data/disorders.js'

export default function History({ t, lang, history, onNewAssessment, onDelete }) {
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')

  const filtered = history.filter(
    (h) =>
      (filter === 'all' || h.result === filter) &&
      (!query || h.name.toLowerCase().includes(query.toLowerCase()))
  )

  return (
    <div className="fade-in" style={{ flex: 1, overflow: 'auto' }}>
      <Topbar
        title={t.history_title}
        subtitle={t.history_sub}
        action={
          <Button variant="accent" icon="plus" onClick={onNewAssessment}>
            {t.cta_new_assessment}
          </Button>
        }
      />
      <div style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <div style={{ position: 'absolute', left: 14, top: 11, color: '#94A3B8' }}>
              <Icon name="search" size={15} />
            </div>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.search}
              style={{
                width: '100%',
                padding: '10px 14px 10px 38px',
                border: '1px solid #E2E8F0',
                borderRadius: 10,
                fontSize: 13,
                fontFamily: 'inherit',
                background: '#fff',
                outline: 'none',
              }}
            />
          </div>
          <div style={{ display: 'flex', gap: 4, padding: 4, background: '#F1F5F9', borderRadius: 10 }}>
            {[{ k: 'all', l: t.all }, ...DISORDER_KEYS.map((k) => ({ k, l: DISORDERS[k][lang].name.split(' ')[0] }))].map(
              (o) => (
                <button
                  key={o.k}
                  onClick={() => setFilter(o.k)}
                  style={{
                    padding: '6px 12px',
                    border: 'none',
                    borderRadius: 7,
                    fontSize: 12,
                    fontWeight: 500,
                    background: filter === o.k ? '#fff' : 'transparent',
                    color: filter === o.k ? '#0F172A' : '#64748B',
                    boxShadow: filter === o.k ? '0 1px 2px rgba(0,0,0,.06)' : 'none',
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                  }}
                >
                  {o.l}
                </button>
              )
            )}
          </div>
        </div>

        <Card padding={0}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '40px 1.4fr 1fr 1fr 100px 80px',
              gap: 12,
              padding: '14px 22px',
              borderBottom: '1px solid #F1F5F9',
              fontSize: 11,
              color: '#94A3B8',
              textTransform: 'uppercase',
              letterSpacing: 0.8,
              fontWeight: 600,
            }}
          >
            <span></span>
            <span>{t.name_col}</span>
            <span>{t.date_col}</span>
            <span>{t.result_col}</span>
            <span>{t.confidence}</span>
            <span></span>
          </div>
          {filtered.length === 0 ? (
            <div
              style={{
                padding: '40px 22px',
                textAlign: 'center',
                color: '#94A3B8',
                fontSize: 13,
              }}
            >
              {t.history_empty}
            </div>
          ) : (
            filtered.map((h) => {
              const d = DISORDERS[h.result]
              return (
                <div
                  key={h.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '40px 1.4fr 1fr 1fr 100px 80px',
                    gap: 12,
                    padding: '14px 22px',
                    borderBottom: '1px solid #F1F5F9',
                    alignItems: 'center',
                  }}
                >
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 8,
                      background: d.soft,
                      color: d.color,
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <Icon name="heart" size={14} />
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{h.name}</div>
                  <div style={{ fontSize: 12, color: '#64748B' }}>{h.date}</div>
                  <div>
                    <Pill color={d.color} bg={d.soft}>
                      {d[lang].name}
                    </Pill>
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      color: '#0F172A',
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {Math.round(h.confidence * 100)}%
                  </div>
                  <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
                    <button
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 6,
                        border: '1px solid #E2E8F0',
                        background: '#fff',
                        cursor: 'pointer',
                        display: 'grid',
                        placeItems: 'center',
                        color: '#64748B',
                      }}
                      title={t.edit}
                    >
                      <Icon name="edit" size={13} />
                    </button>
                    <button
                      onClick={() => onDelete?.(h.id)}
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 6,
                        border: '1px solid #FECACA',
                        background: '#fff',
                        cursor: 'pointer',
                        display: 'grid',
                        placeItems: 'center',
                        color: '#DC2626',
                      }}
                      title={t.delete}
                    >
                      <Icon name="trash" size={13} />
                    </button>
                  </div>
                </div>
              )
            })
          )}
        </Card>
      </div>
    </div>
  )
}
