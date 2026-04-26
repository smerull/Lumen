import Topbar from '../components/ui/Topbar.jsx'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import Pill from '../components/ui/Pill.jsx'
import Donut from '../components/ui/Donut.jsx'
import Spark from '../components/ui/Spark.jsx'
import Icon from '../components/ui/Icon.jsx'
import { DISORDERS, DISORDER_KEYS } from '../data/disorders.js'

export default function Dashboard({ t, lang, onStart, onNav, history, modelReady, trainData }) {
  const last = history[0]
  const lastD = last ? DISORDERS[last.result] : null
  const moods = history.slice().reverse().map((h) => h.mood)

  const counts = {}
  history.forEach((h) => {
    counts[h.result] = (counts[h.result] || 0) + 1
  })
  const distribution = DISORDER_KEYS
    .map((k) => ({ value: counts[k] || 0, color: DISORDERS[k].color, label: k }))
    .filter((d) => d.value > 0)

  const moodAvg = moods.length ? moods.reduce((a, b) => a + b, 0) / moods.length : 0

  return (
    <div className="fade-in" style={{ flex: 1, overflow: 'auto' }}>
      <Topbar
        title={`${t.greeting}, Aulia`}
        subtitle={t.greeting_sub}
        action={
          <Button variant="accent" icon="plus" onClick={onStart} disabled={!modelReady}>
            {t.cta_new_assessment}
          </Button>
        }
      />
      <div style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 24 }}>
        {/* Top row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr', gap: 16 }}>
          {/* Quick check CTA */}
          <Card
            padding={0}
            style={{
              overflow: 'hidden',
              background: 'linear-gradient(135deg, #0F172A 0%, #1E1B4B 100%)',
              color: '#fff',
              border: 'none',
              position: 'relative',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: -40,
                right: -40,
                width: 200,
                height: 200,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(124,58,237,.4), transparent 70%)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: -60,
                left: -20,
                width: 180,
                height: 180,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(6,182,212,.3), transparent 70%)',
              }}
            />
            <div style={{ padding: 26, position: 'relative' }}>
              <Pill bg="rgba(255,255,255,.1)" color="#fff">
                {t.quick_check_sub}
              </Pill>
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 600,
                  letterSpacing: -0.4,
                  marginTop: 14,
                  lineHeight: 1.25,
                }}
              >
                {t.quick_check}
              </div>
              <div style={{ fontSize: 13, opacity: 0.7, marginTop: 6, maxWidth: 280, lineHeight: 1.5 }}>
                {modelReady
                  ? lang === 'id'
                    ? 'Asesmen ini akan membantu memetakan polamu minggu ini.'
                    : 'This check-in will help map your patterns this week.'
                  : t.waiting_model}
              </div>
              <div style={{ marginTop: 20, display: 'flex', alignItems: 'center', gap: 12 }}>
                <Button variant="accent" iconRight="arrow-right" onClick={onStart} disabled={!modelReady}>
                  {t.cta_start}
                </Button>
                {!modelReady && trainData && (
                  <span style={{ fontSize: 12, opacity: 0.7 }}>
                    {t.epoch} {trainData.epoch}/{trainData.totalEpochs}
                  </span>
                )}
              </div>
            </div>
          </Card>

          {/* Last result */}
          <Card>
            <div
              style={{
                fontSize: 11,
                color: '#94A3B8',
                textTransform: 'uppercase',
                letterSpacing: 0.8,
                fontWeight: 600,
              }}
            >
              {t.last_result}
            </div>
            {last ? (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 16 }}>
                  <Donut
                    data={[
                      { value: last.confidence, color: lastD.color },
                      { value: 1 - last.confidence, color: '#F1F5F9' },
                    ]}
                    size={72}
                    thickness={10}
                  />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.2 }}>
                      {lastD[lang].name}
                    </div>
                    <div style={{ fontSize: 12, color: '#64748B', marginTop: 4 }}>
                      {Math.round(last.confidence * 100)}% · {last.date}
                    </div>
                  </div>
                </div>
                <div style={{ height: 1, background: '#F1F5F9', margin: '16px 0' }} />
                <button
                  onClick={() => onNav('history')}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#0F172A',
                    fontSize: 13,
                    fontWeight: 500,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: 0,
                    fontFamily: 'inherit',
                  }}
                >
                  {t.nav_history} <Icon name="arrow-right" size={14} />
                </button>
              </>
            ) : (
              <div style={{ marginTop: 16, fontSize: 13, color: '#64748B', lineHeight: 1.5 }}>
                {t.history_empty}
              </div>
            )}
          </Card>

          {/* Streak */}
          <Card>
            <div
              style={{
                fontSize: 11,
                color: '#94A3B8',
                textTransform: 'uppercase',
                letterSpacing: 0.8,
                fontWeight: 600,
              }}
            >
              {t.streak}
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 12 }}>
              <div style={{ fontSize: 38, fontWeight: 600, letterSpacing: -1 }}>12</div>
              <div style={{ fontSize: 13, color: '#64748B' }}>{t.days}</div>
            </div>
            <div style={{ display: 'flex', gap: 4, marginTop: 16 }}>
              {Array.from({ length: 14 }).map((_, i) => (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    height: 28,
                    borderRadius: 4,
                    background: i >= 2 ? `rgba(124,58,237,${0.3 + (i / 14) * 0.6})` : '#F1F5F9',
                  }}
                />
              ))}
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginTop: 6,
                fontSize: 10,
                color: '#94A3B8',
              }}
            >
              <span>2w {t.weeks_ago}</span>
              <span>{t.today}</span>
            </div>
          </Card>
        </div>

        {/* Mood trend + distribution */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 16 }}>
          <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div
                  style={{
                    fontSize: 11,
                    color: '#94A3B8',
                    textTransform: 'uppercase',
                    letterSpacing: 0.8,
                    fontWeight: 600,
                  }}
                >
                  {t.mood_trend}
                </div>
                <div
                  style={{
                    fontSize: 22,
                    fontWeight: 600,
                    marginTop: 6,
                    letterSpacing: -0.4,
                  }}
                >
                  {moodAvg.toFixed(1)}{' '}
                  <span style={{ fontSize: 13, color: '#64748B', fontWeight: 400 }}>/ 10</span>
                </div>
              </div>
              <Pill color="#059669" bg="#ECFDF5">
                ↑ +0.8 {lang === 'id' ? 'minggu ini' : 'this week'}
              </Pill>
            </div>
            <div style={{ marginTop: 16 }}>
              <Spark values={moods} w={520} h={120} color="#7C3AED" fill="rgba(124,58,237,.08)" />
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 11,
                color: '#94A3B8',
                marginTop: 4,
              }}
            >
              {history.slice().reverse().map((h, i) => (
                <span key={i}>{h.date.slice(5)}</span>
              ))}
            </div>
          </Card>

          <Card>
            <div
              style={{
                fontSize: 11,
                color: '#94A3B8',
                textTransform: 'uppercase',
                letterSpacing: 0.8,
                fontWeight: 600,
              }}
            >
              {t.distribution}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginTop: 14 }}>
              <Donut data={distribution} size={130} thickness={18} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
                {distribution.map((d, i) => (
                  <div
                    key={i}
                    style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}
                  >
                    <span style={{ width: 8, height: 8, borderRadius: 2, background: d.color }} />
                    <span style={{ flex: 1, color: '#334155' }}>
                      {DISORDERS[d.label][lang].name.split(' ')[0]}
                    </span>
                    <span style={{ color: '#94A3B8', fontVariantNumeric: 'tabular-nums' }}>
                      {d.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Recent history + reminders */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 16 }}>
          <Card>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 14,
              }}
            >
              <div style={{ fontSize: 14, fontWeight: 600 }}>{t.history_title}</div>
              <button
                onClick={() => onNav('history')}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#64748B',
                  fontSize: 12,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
              >
                {t.view_all}
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {history.slice(0, 4).map((h, i) => {
                const d = DISORDERS[h.result]
                return (
                  <div
                    key={h.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 14,
                      padding: '12px 0',
                      borderTop: i === 0 ? 'none' : '1px solid #F1F5F9',
                    }}
                  >
                    <div
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 10,
                        background: d.soft,
                        color: d.color,
                        display: 'grid',
                        placeItems: 'center',
                      }}
                    >
                      <Icon name="heart" size={16} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 500 }}>{h.name}</div>
                      <div style={{ fontSize: 11, color: '#94A3B8' }}>{h.date}</div>
                    </div>
                    <Pill color={d.color} bg={d.soft}>
                      {d[lang].name.split(' ')[0]}
                    </Pill>
                    <div
                      style={{
                        fontSize: 12,
                        color: '#64748B',
                        width: 36,
                        textAlign: 'right',
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {Math.round(h.confidence * 100)}%
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>

          <Card>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 14 }}>{t.upcoming}</div>
            <div
              style={{
                padding: 14,
                background: '#FAFBFF',
                borderRadius: 12,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: '#fff',
                  display: 'grid',
                  placeItems: 'center',
                  border: '1px solid #EEF1F4',
                }}
              >
                <Icon name="calendar" size={16} />
              </div>
              <div style={{ fontSize: 12, color: '#334155', lineHeight: 1.5 }}>
                {t.upcoming_item}
              </div>
            </div>
            <div
              style={{
                marginTop: 16,
                padding: 14,
                background: 'linear-gradient(135deg, #F5F3FF 0%, #ECFEFF 100%)',
                borderRadius: 12,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Icon name="sparkle" size={14} color="#7C3AED" />
                <div style={{ fontSize: 12, fontWeight: 600, color: '#6D28D9' }}>Althiera AI</div>
              </div>
              <div style={{ fontSize: 12, color: '#475569', marginTop: 8, lineHeight: 1.55 }}>
                {lang === 'id'
                  ? 'Polamu konsisten 2 minggu terakhir. Pertahankan rutinitas tidur.'
                  : 'Your patterns have been steady the last 2 weeks. Keep up the sleep routine.'}
              </div>
              <button
                onClick={() => onNav('chat')}
                style={{
                  marginTop: 10,
                  background: 'none',
                  border: 'none',
                  color: '#6D28D9',
                  fontSize: 12,
                  fontWeight: 500,
                  cursor: 'pointer',
                  padding: 0,
                  fontFamily: 'inherit',
                }}
              >
                {t.cta_chat} →
              </button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
