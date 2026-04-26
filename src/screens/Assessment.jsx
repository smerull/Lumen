import { useState } from 'react'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import { QUESTION_SECTIONS, FREQ_LEVELS, SCORE_LEVELS } from '../data/sections.js'

const FREQ_LABELS_ID = { Seldom: 'Jarang', Sometimes: 'Kadang', Usually: 'Sering', 'Most-Often': 'Sangat sering' }

function freqLabel(level, lang) {
  return lang === 'id' ? FREQ_LABELS_ID[level] : level
}

/* Convert the answers (one entry per question key) to the symptoms object that
   the LSTM worker expects via encodeFeatures(). */
function toSymptoms(answers) {
  return {
    sadness: answers.sadness,
    euphoric: answers.euphoric,
    exhausted: answers.exhausted,
    sleepDisorder: answers.sleepDisorder,
    moodSwing: answers.moodSwing === 'YES',
    suicidalThoughts: answers.suicidalThoughts === 'YES',
    anorexia: answers.anorexia === 'YES',
    authorityRespect: answers.authorityRespect === 'YES',
    tryExplanation: answers.tryExplanation === 'YES',
    aggressiveResponse: answers.aggressiveResponse === 'YES',
    ignoreMoveOn: answers.ignoreMoveOn === 'YES',
    nervousBreakdown: answers.nervousBreakdown === 'YES',
    admitMistakes: answers.admitMistakes === 'YES',
    overthinking: answers.overthinking === 'YES',
    sexualActivity: Number(answers.sexualActivity) || 5,
    concentration: Number(answers.concentration) || 5,
    optimism: Number(answers.optimism) || 5,
  }
}

export default function Assessment({ t, lang, onFinish, onBack, modelReady }) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({})

  const totalSteps = QUESTION_SECTIONS.length
  const section = QUESTION_SECTIONS[step]
  const sectionTitle = t[section.titleKey]

  const setAns = (k, v) => setAnswers((prev) => ({ ...prev, [k]: v }))
  const allAnswered = section.questions.every((q) => answers[q.key] !== undefined)

  const next = () => {
    if (step < totalSteps - 1) {
      setStep(step + 1)
      window.scrollTo?.({ top: 0, behavior: 'smooth' })
    } else {
      onFinish(toSymptoms(answers))
    }
  }
  const back = () => {
    if (step > 0) setStep(step - 1)
    else onBack()
  }

  return (
    <div className="fade-in" style={{ flex: 1, overflow: 'auto', background: '#FAFBFF' }}>
      <div style={{ maxWidth: 720, margin: '0 auto', padding: '40px 32px 80px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 22,
          }}
        >
          <Button variant="ghost" size="sm" icon="arrow-left" onClick={back}>
            {t.cta_back}
          </Button>
          <div style={{ fontSize: 12, color: '#64748B' }}>
            {step + 1} {t.step_of} {totalSteps}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 6, marginBottom: 30 }}>
          {QUESTION_SECTIONS.map((s, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: 4,
                borderRadius: 999,
                background: i <= step ? '#0F172A' : '#E2E8F0',
                transition: 'background .3s',
              }}
            />
          ))}
        </div>

        <div
          style={{
            fontSize: 11,
            color: '#7C3AED',
            textTransform: 'uppercase',
            letterSpacing: 0.8,
            fontWeight: 600,
          }}
        >
          {t.section} {step + 1}
        </div>
        <h1
          style={{
            fontSize: 32,
            fontWeight: 600,
            letterSpacing: -0.8,
            margin: '8px 0 32px',
            lineHeight: 1.15,
          }}
        >
          {sectionTitle}
        </h1>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {section.questions.map((q, qi) => {
            const labelObj = q[lang]
            return (
              <Card key={q.key} padding={22}>
                <div style={{ fontSize: 13, color: '#94A3B8', marginBottom: 6 }}>
                  {t.question} {qi + 1}
                </div>
                <div
                  style={{
                    fontSize: 16,
                    fontWeight: 500,
                    color: '#0F172A',
                    lineHeight: 1.4,
                  }}
                >
                  {labelObj.q}
                </div>
                {labelObj.help && (
                  <div style={{ fontSize: 12, color: '#64748B', marginTop: 6 }}>{labelObj.help}</div>
                )}

                <div style={{ marginTop: 16 }}>
                  {q.type === 'freq' && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
                      {FREQ_LEVELS.map((l) => {
                        const sel = answers[q.key] === l
                        return (
                          <button
                            key={l}
                            onClick={() => setAns(q.key, l)}
                            style={{
                              padding: '12px 8px',
                              borderRadius: 10,
                              fontSize: 13,
                              fontWeight: 500,
                              border: sel ? '1.5px solid #0F172A' : '1px solid #E2E8F0',
                              background: sel ? '#0F172A' : '#fff',
                              color: sel ? '#fff' : '#334155',
                              cursor: 'pointer',
                              transition: 'all .15s',
                              fontFamily: 'inherit',
                            }}
                          >
                            {freqLabel(l, lang)}
                          </button>
                        )
                      })}
                    </div>
                  )}
                  {q.type === 'yesno' && (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                      {[
                        { v: 'NO', l: t.no },
                        { v: 'YES', l: t.yes },
                      ].map((o) => {
                        const sel = answers[q.key] === o.v
                        return (
                          <button
                            key={o.v}
                            onClick={() => setAns(q.key, o.v)}
                            style={{
                              padding: '12px 16px',
                              borderRadius: 10,
                              fontSize: 14,
                              fontWeight: 500,
                              border: sel ? '1.5px solid #0F172A' : '1px solid #E2E8F0',
                              background: sel ? '#0F172A' : '#fff',
                              color: sel ? '#fff' : '#334155',
                              cursor: 'pointer',
                              fontFamily: 'inherit',
                            }}
                          >
                            {o.l}
                          </button>
                        )
                      })}
                    </div>
                  )}
                  {q.type === 'score' && (
                    <div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 4 }}>
                        {SCORE_LEVELS.map((s) => {
                          const sel = Number(answers[q.key]) === s
                          return (
                            <button
                              key={s}
                              onClick={() => setAns(q.key, s)}
                              style={{
                                padding: '10px 0',
                                borderRadius: 8,
                                fontSize: 13,
                                fontWeight: 600,
                                border: sel ? '1.5px solid #0F172A' : '1px solid #E2E8F0',
                                background: sel ? '#0F172A' : '#fff',
                                color: sel ? '#fff' : '#334155',
                                cursor: 'pointer',
                                fontFamily: 'inherit',
                              }}
                            >
                              {s}
                            </button>
                          )
                        })}
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          marginTop: 6,
                          fontSize: 11,
                          color: '#94A3B8',
                        }}
                      >
                        <span>{t.very_low}</span>
                        <span>{t.very_high}</span>
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            )
          })}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: 28,
            gap: 16,
          }}
        >
          <div style={{ fontSize: 12, color: '#94A3B8', maxWidth: 360, lineHeight: 1.5 }}>
            {t.disclaimer_long}
          </div>
          <Button
            variant="accent"
            size="lg"
            iconRight="arrow-right"
            onClick={next}
            disabled={!allAnswered || (step === totalSteps - 1 && !modelReady)}
          >
            {step < totalSteps - 1 ? t.cta_continue : modelReady ? t.cta_finish : t.waiting_model}
          </Button>
        </div>
      </div>
    </div>
  )
}
