import Topbar from '../components/ui/Topbar.jsx'
import Card from '../components/ui/Card.jsx'
import Donut from '../components/ui/Donut.jsx'
import Bars from '../components/ui/Bars.jsx'
import { DISORDERS, DISORDER_KEYS } from '../data/disorders.js'
import { DATASET_STATS } from '../data/sample.js'

export default function Analytics({ t, lang, trainData }) {
  const total = DATASET_STATS.total
  const distData = DATASET_STATS.distribution.map((d) => ({
    ...d,
    color: DISORDERS[d.label].color,
    value: d.count,
  }))

  const accuracy = trainData ? `${(trainData.accuracy * 100).toFixed(1)}%` : '—'

  return (
    <div className="fade-in" style={{ flex: 1, overflow: 'auto' }}>
      <Topbar title={t.analytics_title} subtitle={t.analytics_sub} />
      <div style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Top stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          {[
            { k: t.total_respondents, v: total, sub: t.clinical_records },
            {
              k: t.model_accuracy,
              v: accuracy,
              sub: trainData ? `Loss: ${trainData.loss?.toFixed(3) ?? '—'}` : t.waiting_model,
            },
            { k: t.input_features, v: '17', sub: t.behavioral_indicators },
            { k: t.model_version, v: 'v1.0', sub: 'LSTM(32) → Dense(16)' },
          ].map((s, i) => (
            <Card key={i}>
              <div
                style={{
                  fontSize: 11,
                  color: '#94A3B8',
                  textTransform: 'uppercase',
                  letterSpacing: 0.8,
                  fontWeight: 600,
                }}
              >
                {s.k}
              </div>
              <div style={{ fontSize: 28, fontWeight: 600, letterSpacing: -0.8, marginTop: 8 }}>
                {s.v}
              </div>
              <div style={{ fontSize: 11, color: '#64748B', marginTop: 4 }}>{s.sub}</div>
            </Card>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 16 }}>
          <Card>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 18 }}>{t.distribution}</div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 20,
              }}
            >
              <Donut data={distData} size={200} thickness={28} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {distData.map((d, i) => (
                <div
                  key={i}
                  style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}
                >
                  <span style={{ width: 10, height: 10, borderRadius: 3, background: d.color }} />
                  <span style={{ flex: 1, color: '#334155' }}>
                    {DISORDERS[d.label][lang].name}
                  </span>
                  <span style={{ color: '#94A3B8', fontVariantNumeric: 'tabular-nums' }}>
                    {d.count}
                  </span>
                  <span
                    style={{
                      color: '#0F172A',
                      fontWeight: 500,
                      width: 44,
                      textAlign: 'right',
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {Math.round((d.count / total) * 100)}%
                  </span>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 18 }}>{t.feature_imp}</div>
            <Bars
              items={DATASET_STATS.featureImportance.slice(0, 8).map((f) => ({
                label: f.key,
                val: f.val,
              }))}
              labelW={150}
            />
          </Card>
        </div>

        <Card>
          <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}>{t.avg_profile}</div>
          <div style={{ fontSize: 12, color: '#64748B', marginBottom: 18 }}>{t.avg_profile_sub}</div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '180px repeat(3, 1fr)',
              gap: 12,
              padding: '10px 0',
              borderBottom: '1px solid #F1F5F9',
              fontSize: 11,
              color: '#94A3B8',
              textTransform: 'uppercase',
              letterSpacing: 0.8,
              fontWeight: 600,
            }}
          >
            <span></span>
            <span>{t.optimism_label}</span>
            <span>{t.concentration_label}</span>
            <span>{t.sadness_label}</span>
          </div>
          {DATASET_STATS.byGroup.map((g, i) => {
            const d = DISORDERS[g.label]
            return (
              <div
                key={i}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '180px repeat(3, 1fr)',
                  gap: 12,
                  padding: '14px 0',
                  borderBottom: '1px solid #F1F5F9',
                  alignItems: 'center',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ width: 8, height: 8, borderRadius: 2, background: d.color }} />
                  <span style={{ fontSize: 13, fontWeight: 500 }}>{d[lang].name}</span>
                </div>
                {[g.optimism, g.concentration, g.sadness].map((v, j) => (
                  <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div
                      style={{
                        flex: 1,
                        height: 6,
                        background: '#F1F5F9',
                        borderRadius: 999,
                      }}
                    >
                      <div
                        style={{
                          width: `${(v / 10) * 100}%`,
                          height: '100%',
                          background: d.color,
                          borderRadius: 999,
                        }}
                      />
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color: '#64748B',
                        width: 30,
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {v.toFixed(1)}
                    </div>
                  </div>
                ))}
              </div>
            )
          })}
        </Card>

        {trainData?.history?.loss && (
          <Card>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}>
              {lang === 'id' ? 'Kurva pelatihan LSTM' : 'LSTM training curves'}
            </div>
            <div style={{ fontSize: 12, color: '#64748B', marginBottom: 14 }}>
              {trainData.totalEpochs} {t.epoch.toLowerCase()} · 120{' '}
              {lang === 'id' ? 'sampel' : 'samples'}
            </div>
            <TrainingCurve history={trainData.history} t={t} />
          </Card>
        )}
      </div>
    </div>
  )
}

function TrainingCurve({ history, t }) {
  const losses = history.loss
  const accs = history.accuracy
  const w = 720
  const h = 180
  const pad = 24

  const lossMax = Math.max(...losses)
  const accMax = 1

  const lossPath = losses
    .map((v, i) => {
      const x = pad + (i / Math.max(1, losses.length - 1)) * (w - pad * 2)
      const y = h - pad - (v / lossMax) * (h - pad * 2)
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')
  const accPath = accs
    .map((v, i) => {
      const x = pad + (i / Math.max(1, accs.length - 1)) * (w - pad * 2)
      const y = h - pad - (v / accMax) * (h - pad * 2)
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')

  return (
    <div>
      <svg width="100%" viewBox={`0 0 ${w} ${h}`} style={{ display: 'block' }}>
        <line x1={pad} x2={w - pad} y1={h - pad} y2={h - pad} stroke="#EEF1F4" />
        <line x1={pad} x2={pad} y1={pad} y2={h - pad} stroke="#EEF1F4" />
        <path d={lossPath} fill="none" stroke="#DC2626" strokeWidth={2} />
        <path d={accPath} fill="none" stroke="#10B981" strokeWidth={2} />
      </svg>
      <div style={{ display: 'flex', gap: 16, fontSize: 12, color: '#64748B', marginTop: 6 }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 10, height: 2, background: '#DC2626' }} /> {t.loss}
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 10, height: 2, background: '#10B981' }} /> {t.accuracy}
        </span>
      </div>
    </div>
  )
}
