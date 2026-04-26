import AlthieraLogo from '../components/ui/Logo.jsx'
import Icon from '../components/ui/Icon.jsx'
import Progress from '../components/ui/Progress.jsx'

export default function Loading({ t, stage, trainData }) {
  const isTraining = stage === 'training' && trainData
  const pct = trainData ? trainData.epoch / trainData.totalEpochs : 0

  return (
    <div
      style={{
        minHeight: '100%',
        background: 'linear-gradient(180deg, #FAFBFF 0%, #FFFFFF 50%)',
        display: 'grid',
        placeItems: 'center',
        padding: 24,
      }}
    >
      <div
        style={{
          width: 480,
          background: '#fff',
          border: '1px solid #EEF1F4',
          borderRadius: 18,
          padding: 32,
          boxShadow: '0 20px 60px -20px rgba(15,23,42,.12)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
          <AlthieraLogo size={26} />
          <span style={{ fontSize: 16, fontWeight: 600, letterSpacing: -0.3 }}>Althiera</span>
          <span
            style={{
              marginLeft: 'auto',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '4px 10px',
              borderRadius: 999,
              background: '#F5F3FF',
              color: '#6D28D9',
              fontSize: 11,
              fontWeight: 500,
            }}
          >
            <Icon name="sparkle" size={12} /> in-browser LSTM
          </span>
        </div>

        <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: -0.4, marginBottom: 6 }}>
          {t.model_loading_title}
        </div>
        <div style={{ fontSize: 13, color: '#64748B', marginBottom: 24, lineHeight: 1.5 }}>
          {t.model_loading_sub}
        </div>

        {!isTraining && (
          <div
            style={{
              padding: '20px 24px',
              border: '1px solid #EEF1F4',
              borderRadius: 12,
              background: '#FAFBFF',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <div
              style={{
                width: 28,
                height: 28,
                border: '3px solid #E2E8F0',
                borderTopColor: '#7C3AED',
                borderRadius: '50%',
                animation: 'spin 0.8s linear infinite',
              }}
            />
            <div style={{ fontSize: 13, color: '#334155' }}>{t.model_building}</div>
          </div>
        )}

        {isTraining && (
          <>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 10,
              }}
            >
              <div style={{ fontSize: 13, color: '#475569' }}>
                {t.epoch}{' '}
                <strong style={{ color: '#0F172A' }}>{trainData.epoch}</strong> /{' '}
                {trainData.totalEpochs}
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: '#0F172A',
                  fontWeight: 500,
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {Math.round(pct * 100)}%
              </div>
            </div>
            <Progress value={pct} color="#7C3AED" height={6} />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 18 }}>
              <Stat label={t.loss} value={trainData.loss?.toFixed(3) ?? '—'} />
              <Stat
                label={t.accuracy}
                value={`${(trainData.accuracy * 100).toFixed(1)}%`}
                color="#10B981"
              />
            </div>

            {trainData.history?.loss?.length > 2 && (
              <div style={{ marginTop: 16 }}>
                <MiniCurve history={trainData.history} />
              </div>
            )}

            <div
              style={{
                marginTop: 18,
                fontSize: 11,
                color: '#94A3B8',
                lineHeight: 1.55,
              }}
            >
              {t.model_training} · LSTM(32) → Dense(16) → Dense(4) · Adam(lr=1e-3)
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function Stat({ label, value, color = '#0F172A' }) {
  return (
    <div
      style={{
        background: '#FAFBFF',
        border: '1px solid #EEF1F4',
        borderRadius: 10,
        padding: '10px 14px',
      }}
    >
      <div
        style={{
          fontSize: 10,
          color: '#94A3B8',
          textTransform: 'uppercase',
          letterSpacing: 0.8,
          fontWeight: 600,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: 18,
          fontWeight: 600,
          color,
          marginTop: 2,
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {value}
      </div>
    </div>
  )
}

function MiniCurve({ history }) {
  const w = 416
  const h = 80
  const losses = history.loss
  const accs = history.accuracy
  const lossMax = Math.max(...losses) || 1
  const lossPath = losses
    .map((v, i) => {
      const x = (i / Math.max(1, losses.length - 1)) * w
      const y = h - (v / lossMax) * (h - 6) - 3
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')
  const accPath = accs
    .map((v, i) => {
      const x = (i / Math.max(1, accs.length - 1)) * w
      const y = h - v * (h - 6) - 3
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')
  return (
    <svg width="100%" viewBox={`0 0 ${w} ${h}`} style={{ display: 'block' }}>
      <path d={lossPath} fill="none" stroke="#DC2626" strokeWidth={1.5} />
      <path d={accPath} fill="none" stroke="#10B981" strokeWidth={1.5} />
    </svg>
  )
}
