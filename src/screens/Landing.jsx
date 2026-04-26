import AlthieraLogo from '../components/ui/Logo.jsx'
import Icon from '../components/ui/Icon.jsx'
import Button from '../components/ui/Button.jsx'
import Donut from '../components/ui/Donut.jsx'
import Bars from '../components/ui/Bars.jsx'

export default function Landing({ t, lang, setLang, onStart, onLogin }) {
  return (
    <div
      className="fade-in"
      style={{
        minHeight: '100%',
        background: 'linear-gradient(180deg, #FAFBFF 0%, #FFFFFF 50%)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '20px 56px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <AlthieraLogo size={26} />
          <span style={{ fontSize: 17, fontWeight: 600, letterSpacing: -0.3 }}>Althiera</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ display: 'flex', gap: 4, padding: 3, background: '#F1F5F9', borderRadius: 8 }}>
            {['id', 'en'].map((L) => (
              <button
                key={L}
                onClick={() => setLang(L)}
                style={{
                  padding: '4px 10px',
                  border: 'none',
                  borderRadius: 6,
                  background: lang === L ? '#fff' : 'transparent',
                  color: lang === L ? '#0F172A' : '#64748B',
                  fontSize: 12,
                  fontWeight: 500,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
              >
                {L.toUpperCase()}
              </button>
            ))}
          </div>
          <Button variant="ghost" size="sm" onClick={onLogin}>
            {t.cta_login}
          </Button>
          <Button variant="primary" size="sm" onClick={onStart}>
            {t.cta_signup}
          </Button>
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.1fr 1fr',
          gap: 56,
          padding: '56px 56px 80px',
          alignItems: 'center',
          maxWidth: 1280,
          margin: '0 auto',
          width: '100%',
        }}
      >
        <div>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '5px 12px',
              background: '#F5F3FF',
              color: '#6D28D9',
              borderRadius: 999,
              fontSize: 12,
              fontWeight: 500,
              marginBottom: 24,
            }}
          >
            <Icon name="sparkle" size={13} /> AI-powered self check-in · LSTM in-browser
          </div>
          <h1
            style={{
              fontSize: 56,
              lineHeight: 1.05,
              letterSpacing: -1.5,
              fontWeight: 600,
              margin: 0,
              color: '#0F172A',
            }}
          >
            {t.tagline}
          </h1>
          <p style={{ fontSize: 17, lineHeight: 1.55, color: '#475569', marginTop: 20, maxWidth: 480 }}>
            {t.heroSub}
          </p>
          <div style={{ display: 'flex', gap: 10, marginTop: 32 }}>
            <Button variant="accent" size="lg" iconRight="arrow-right" onClick={onStart}>
              {t.cta_start}
            </Button>
            <Button variant="secondary" size="lg" onClick={onLogin}>
              {t.cta_login}
            </Button>
          </div>
          <div style={{ display: 'flex', gap: 36, marginTop: 44 }}>
            {[
              { icon: 'shield', title: t.private, sub: t.private_sub },
              { icon: 'sparkle', title: t.science, sub: t.science_sub },
              { icon: 'heart', title: t.gentle, sub: t.gentle_sub },
            ].map((f, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 6, maxWidth: 160 }}>
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 8,
                    background: '#F1F5F9',
                    display: 'grid',
                    placeItems: 'center',
                    color: '#0F172A',
                  }}
                >
                  <Icon name={f.icon} size={16} />
                </div>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{f.title}</div>
                <div style={{ fontSize: 12, color: '#64748B', lineHeight: 1.45 }}>{f.sub}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ position: 'relative', height: 480 }}>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(circle at 60% 40%, rgba(124,58,237,.15), transparent 60%), radial-gradient(circle at 30% 70%, rgba(6,182,212,.15), transparent 60%)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: 30,
              left: 20,
              right: 60,
              background: '#fff',
              borderRadius: 18,
              padding: 22,
              boxShadow: '0 20px 60px -20px rgba(15,23,42,.25), 0 0 0 1px #EEF1F4',
              transform: 'rotate(-3deg)',
            }}
          >
            <div
              style={{
                fontSize: 11,
                color: '#94A3B8',
                textTransform: 'uppercase',
                letterSpacing: 0.8,
                fontWeight: 600,
              }}
            >
              {t.likely}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 12 }}>
              <Donut
                data={[
                  { value: 78, color: '#10B981' },
                  { value: 22, color: '#F1F5F9' },
                ]}
                size={70}
                thickness={10}
              />
              <div>
                <div style={{ fontSize: 18, fontWeight: 600 }}>
                  {lang === 'id' ? 'Sehat secara umum' : 'Generally well'}
                </div>
                <div style={{ fontSize: 12, color: '#64748B' }}>78% {t.confidence.toLowerCase()}</div>
              </div>
            </div>
            <div style={{ marginTop: 16, height: 1, background: '#F1F5F9' }} />
            <div style={{ marginTop: 12 }}>
              <Bars
                items={[
                  { label: t.optimism_label, val: 0.78, color: '#10B981' },
                  { label: lang === 'id' ? 'Tidur' : 'Sleep', val: 0.62, color: '#06B6D4' },
                  { label: lang === 'id' ? 'Fokus' : 'Focus', val: 0.55, color: '#7C3AED' },
                ]}
                labelW={70}
              />
            </div>
          </div>
          <div
            style={{
              position: 'absolute',
              bottom: 30,
              right: 0,
              left: 80,
              background: '#fff',
              borderRadius: 18,
              padding: 18,
              boxShadow: '0 20px 60px -20px rgba(15,23,42,.2), 0 0 0 1px #EEF1F4',
              transform: 'rotate(2deg)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 8,
                  background: 'linear-gradient(135deg, #7C3AED, #06B6D4)',
                  display: 'grid',
                  placeItems: 'center',
                  color: '#fff',
                }}
              >
                <Icon name="chat" size={15} />
              </div>
              <div style={{ fontSize: 13, fontWeight: 500 }}>Althiera AI</div>
            </div>
            <div
              style={{
                marginTop: 10,
                padding: 12,
                background: '#F8FAFC',
                borderRadius: 10,
                fontSize: 13,
                color: '#334155',
                lineHeight: 1.5,
              }}
            >
              "{lang === 'id'
                ? 'Sepertinya kamu sedang tidur lebih sedikit minggu ini. Mau cerita?'
                : "Looks like you're sleeping a bit less this week. Want to talk?"}"
            </div>
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'center', padding: '0 0 32px', fontSize: 12, color: '#94A3B8' }}>
        {t.disclaimer}
      </div>
    </div>
  )
}
