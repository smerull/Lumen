import { useMemo } from 'react'
import Card from '../components/ui/Card.jsx'
import Pill from '../components/ui/Pill.jsx'
import Button from '../components/ui/Button.jsx'
import Donut from '../components/ui/Donut.jsx'
import Bars from '../components/ui/Bars.jsx'
import Progress from '../components/ui/Progress.jsx'
import Icon from '../components/ui/Icon.jsx'
import { DISORDERS } from '../data/disorders.js'
import { topSignals } from '../data/sections.js'

export default function Result({ t, lang, result, symptoms, onNewAssessment, onSave, onChat, trainData }) {
  const signals = useMemo(() => topSignals(symptoms, lang), [symptoms, lang])
  if (!result) return null

  const top = result.scores[0]
  const others = result.scores.slice(1)
  const D = DISORDERS[top.label]

  return (
    <div className="fade-in" style={{ flex: 1, overflow: 'auto', background: '#FAFBFF' }}>
      <div style={{ maxWidth: 880, margin: '0 auto', padding: '40px 32px 80px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 28,
            gap: 16,
          }}
        >
          <div>
            <div
              style={{
                fontSize: 11,
                color: '#7C3AED',
                textTransform: 'uppercase',
                letterSpacing: 0.8,
                fontWeight: 600,
              }}
            >
              {t.result_eyebrow}
            </div>
            <div style={{ fontSize: 13, color: '#64748B', marginTop: 4 }}>
              {t.today} · {t.feature_count_sub}
              {trainData && (
                <>
                  {' · '}
                  <span style={{ color: '#0F172A' }}>
                    LSTM {(trainData.accuracy * 100).toFixed(1)}% acc
                  </span>
                </>
              )}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Button variant="secondary" icon="download" onClick={() => alert(t.pdf_demo)}>
              {t.cta_export}
            </Button>
            <Button variant="primary" icon="plus" onClick={onNewAssessment}>
              {t.cta_new_assessment}
            </Button>
          </div>
        </div>

        {/* Hero result card */}
        <Card
          padding={32}
          style={{
            background: `linear-gradient(135deg, ${D.soft} 0%, #fff 70%)`,
            border: `1px solid ${D.color}30`,
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'auto 1fr',
              gap: 32,
              alignItems: 'center',
            }}
          >
            <div style={{ position: 'relative' }}>
              <Donut
                data={[
                  { value: top.score, color: D.color },
                  { value: 1 - top.score, color: '#fff' },
                ]}
                size={170}
                thickness={18}
              />
              <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
                <div style={{ textAlign: 'center' }}>
                  <div
                    style={{
                      fontSize: 32,
                      fontWeight: 600,
                      letterSpacing: -1,
                      color: D.color,
                    }}
                  >
                    {Math.round(top.score * 100)}%
                  </div>
                  <div
                    style={{
                      fontSize: 10,
                      color: '#94A3B8',
                      textTransform: 'uppercase',
                      letterSpacing: 0.8,
                    }}
                  >
                    {t.confidence}
                  </div>
                </div>
              </div>
            </div>
            <div>
              <Pill color={D.color} bg="#fff" style={{ border: `1px solid ${D.color}30` }}>
                {t.likely}
              </Pill>
              <h1
                style={{
                  fontSize: 36,
                  fontWeight: 600,
                  letterSpacing: -1,
                  margin: '10px 0 8px',
                  color: '#0F172A',
                }}
              >
                {D[lang].name}
              </h1>
              <p
                style={{
                  fontSize: 15,
                  color: '#475569',
                  lineHeight: 1.5,
                  margin: 0,
                  maxWidth: 460,
                }}
              >
                {D[lang].blurb}
              </p>
            </div>
          </div>
        </Card>

        {/* Other possibilities + top signals */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 16 }}>
          <Card>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>
              {t.other_possibilities}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {others.map((o, i) => {
                const dd = DISORDERS[o.label]
                return (
                  <div key={i}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                      <span style={{ fontSize: 13, color: '#334155' }}>{dd[lang].name}</span>
                      <span
                        style={{
                          fontSize: 13,
                          fontWeight: 500,
                          color: '#64748B',
                          fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        {Math.round(o.score * 100)}%
                      </span>
                    </div>
                    <Progress value={o.score} color={dd.color} height={6} />
                  </div>
                )
              })}
            </div>
          </Card>

          <Card>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
              <Icon name="sparkle" size={14} color="#7C3AED" />
              <div
                style={{
                  fontSize: 11,
                  color: '#7C3AED',
                  textTransform: 'uppercase',
                  letterSpacing: 0.8,
                  fontWeight: 600,
                }}
              >
                {t.why_this}
              </div>
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>{t.top_signals}</div>
            {signals.length > 0 ? (
              <Bars
                items={signals.map((s) => ({
                  label: s.label,
                  val: s.strength,
                  color: s.dir === 'high' ? '#7C3AED' : '#06B6D4',
                }))}
                labelW={140}
              />
            ) : (
              <div style={{ fontSize: 13, color: '#64748B' }}>—</div>
            )}
            <div style={{ marginTop: 14, fontSize: 11, color: '#94A3B8', lineHeight: 1.5 }}>
              {t.signals_caption}
            </div>
          </Card>
        </div>

        {/* Next steps */}
        <Card style={{ marginTop: 16 }}>
          <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 14 }}>{t.next_steps}</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
            <button
              onClick={onChat}
              style={{
                textAlign: 'left',
                background: '#FAFBFF',
                border: '1px solid #EEF1F4',
                borderRadius: 12,
                padding: 16,
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  background: 'linear-gradient(135deg, #7C3AED, #06B6D4)',
                  display: 'grid',
                  placeItems: 'center',
                  color: '#fff',
                  marginBottom: 12,
                }}
              >
                <Icon name="chat" size={15} />
              </div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{t.talk_to_ai}</div>
              <div style={{ fontSize: 11, color: '#64748B', marginTop: 4, lineHeight: 1.5 }}>
                {t.next_step_chat_sub}
              </div>
            </button>
            <button
              onClick={onSave}
              style={{
                textAlign: 'left',
                background: '#FAFBFF',
                border: '1px solid #EEF1F4',
                borderRadius: 12,
                padding: 16,
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  background: '#0F172A',
                  display: 'grid',
                  placeItems: 'center',
                  color: '#fff',
                  marginBottom: 12,
                }}
              >
                <Icon name="check" size={15} />
              </div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{t.save_result}</div>
              <div style={{ fontSize: 11, color: '#64748B', marginTop: 4, lineHeight: 1.5 }}>
                {t.next_step_save_sub}
              </div>
            </button>
            <button
              style={{
                textAlign: 'left',
                background: '#FAFBFF',
                border: '1px solid #EEF1F4',
                borderRadius: 12,
                padding: 16,
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  background: '#10B981',
                  display: 'grid',
                  placeItems: 'center',
                  color: '#fff',
                  marginBottom: 12,
                }}
              >
                <Icon name="heart" size={15} />
              </div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{t.book_pro}</div>
              <div style={{ fontSize: 11, color: '#64748B', marginTop: 4, lineHeight: 1.5 }}>
                {t.next_step_pro_sub}
              </div>
            </button>
          </div>
        </Card>

        <div
          style={{
            fontSize: 11,
            color: '#94A3B8',
            textAlign: 'center',
            marginTop: 24,
            lineHeight: 1.6,
            maxWidth: 600,
            marginLeft: 'auto',
            marginRight: 'auto',
          }}
        >
          {t.disclaimer_long}
        </div>
      </div>
    </div>
  )
}
