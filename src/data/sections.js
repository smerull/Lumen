/* Multi-step questionnaire — keys map directly to the model's encodeFeatures() input. */

export const FREQ_LEVELS = ['Seldom', 'Sometimes', 'Usually', 'Most-Often']
export const SCORE_LEVELS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

/* Each `key` matches a field name on the symptoms object passed to the worker. */
export const QUESTION_SECTIONS = [
  {
    id: 'mood',
    titleKey: 'section_mood',
    questions: [
      {
        key: 'sadness',
        type: 'freq',
        id: { q: 'Seberapa sering kamu merasa sedih?', help: 'Termasuk perasaan kosong atau hampa.' },
        en: { q: 'How often do you feel sad?', help: 'Includes feeling empty or numb.' },
      },
      {
        key: 'euphoric',
        type: 'freq',
        id: { q: 'Seberapa sering kamu merasa sangat bersemangat / euforia?', help: 'Senang berlebihan tanpa sebab jelas.' },
        en: { q: 'How often do you feel euphoric?', help: 'Excessive elation without clear reason.' },
      },
      {
        key: 'moodSwing',
        type: 'yesno',
        id: { q: 'Apakah suasana hatimu berubah cepat dalam sehari?' },
        en: { q: 'Does your mood swing quickly within a day?' },
      },
    ],
  },
  {
    id: 'energy',
    titleKey: 'section_energy',
    questions: [
      {
        key: 'exhausted',
        type: 'freq',
        id: { q: 'Seberapa sering kamu merasa kelelahan?' },
        en: { q: 'How often do you feel exhausted?' },
      },
      {
        key: 'sleepDisorder',
        type: 'freq',
        id: { q: 'Seberapa sering tidurmu terganggu?', help: 'Sulit tidur, sering bangun, atau tidur berlebihan.' },
        en: { q: 'How often is your sleep disturbed?', help: 'Trouble falling asleep, waking, or oversleeping.' },
      },
      {
        key: 'anorexia',
        type: 'yesno',
        id: { q: 'Apakah nafsu makanmu menurun drastis?' },
        en: { q: 'Has your appetite dropped significantly?' },
      },
    ],
  },
  {
    id: 'thought',
    titleKey: 'section_thought',
    questions: [
      {
        key: 'suicidalThoughts',
        type: 'yesno',
        id: { q: 'Apakah kamu pernah punya pikiran untuk menyakiti diri?', help: 'Tidak ada jawaban yang akan dihakimi.' },
        en: { q: 'Have you had thoughts of harming yourself?', help: 'No answer will be judged.' },
      },
      {
        key: 'overthinking',
        type: 'yesno',
        id: { q: 'Apakah kamu sering berpikir berlebihan?' },
        en: { q: 'Do you often overthink?' },
      },
      {
        key: 'nervousBreakdown',
        type: 'yesno',
        id: { q: 'Pernahkah kamu mengalami breakdown / panik berat?' },
        en: { q: 'Have you experienced a nervous breakdown?' },
      },
    ],
  },
  {
    id: 'behavior',
    titleKey: 'section_behavior',
    questions: [
      {
        key: 'authorityRespect',
        type: 'yesno',
        id: { q: 'Apakah kamu menghormati otoritas (atasan, orang tua, dll)?' },
        en: { q: 'Do you respect authority figures?' },
      },
      {
        key: 'tryExplanation',
        type: 'yesno',
        id: { q: 'Apakah kamu cenderung menjelaskan diri saat berkonflik?' },
        en: { q: 'Do you try to explain yourself in conflicts?' },
      },
      {
        key: 'aggressiveResponse',
        type: 'yesno',
        id: { q: 'Apakah kamu mudah merespons dengan agresif?' },
        en: { q: 'Do you respond aggressively easily?' },
      },
      {
        key: 'ignoreMoveOn',
        type: 'yesno',
        id: { q: 'Apakah kamu cenderung mengabaikan dan move on?' },
        en: { q: 'Do you tend to ignore things and move on?' },
      },
      {
        key: 'admitMistakes',
        type: 'yesno',
        id: { q: 'Apakah kamu bisa mengakui kesalahan?' },
        en: { q: 'Can you admit your mistakes?' },
      },
    ],
  },
  {
    id: 'self',
    titleKey: 'section_self',
    questions: [
      {
        key: 'sexualActivity',
        type: 'score',
        id: { q: 'Skor aktivitas seksual / dorongan', help: '1 = sangat rendah, 10 = sangat tinggi' },
        en: { q: 'Sexual activity / drive score', help: '1 = very low, 10 = very high' },
      },
      {
        key: 'concentration',
        type: 'score',
        id: { q: 'Skor konsentrasi', help: '1 = sangat sulit fokus, 10 = sangat fokus' },
        en: { q: 'Concentration score', help: '1 = very hard to focus, 10 = laser focus' },
      },
      {
        key: 'optimism',
        type: 'score',
        id: { q: 'Skor optimisme', help: '1 = sangat pesimis, 10 = sangat optimis' },
        en: { q: 'Optimism score', help: '1 = very pessimistic, 10 = very optimistic' },
      },
    ],
  },
]

/* Top-k contributing signals — derived from the user's own answers. */
export function topSignals(symptoms, lang) {
  const labels = {
    sadness: { id: 'Kesedihan', en: 'Sadness' },
    euphoric: { id: 'Euforia', en: 'Euphoria' },
    exhausted: { id: 'Kelelahan', en: 'Exhaustion' },
    sleepDisorder: { id: 'Gangguan tidur', en: 'Sleep issues' },
    moodSwing: { id: 'Perubahan suasana hati', en: 'Mood swings' },
    suicidalThoughts: { id: 'Pikiran menyakiti diri', en: 'Self-harm thoughts' },
    overthinking: { id: 'Overthinking', en: 'Overthinking' },
    nervousBreakdown: { id: 'Breakdown', en: 'Breakdown' },
    aggressiveResponse: { id: 'Respons agresif', en: 'Aggressive response' },
    anorexia: { id: 'Penurunan nafsu makan', en: 'Low appetite' },
    optimism: { id: 'Optimisme rendah', en: 'Low optimism' },
    concentration: { id: 'Konsentrasi rendah', en: 'Low concentration' },
  }

  const FREQ_W = { Seldom: 0, Sometimes: 0.33, Usually: 0.67, 'Most-Often': 1 }
  const f = (k) => FREQ_W[symptoms[k]] ?? 0
  const y = (k) => (symptoms[k] ? 1 : 0)
  const s = (k) => Number(symptoms[k] ?? 5)

  const items = [
    { key: 'sadness', strength: f('sadness'), dir: 'high' },
    { key: 'euphoric', strength: f('euphoric'), dir: 'high' },
    { key: 'exhausted', strength: f('exhausted'), dir: 'high' },
    { key: 'sleepDisorder', strength: f('sleepDisorder'), dir: 'high' },
    { key: 'moodSwing', strength: y('moodSwing'), dir: 'high' },
    { key: 'suicidalThoughts', strength: y('suicidalThoughts'), dir: 'high' },
    { key: 'overthinking', strength: y('overthinking'), dir: 'high' },
    { key: 'nervousBreakdown', strength: y('nervousBreakdown'), dir: 'high' },
    { key: 'aggressiveResponse', strength: y('aggressiveResponse'), dir: 'high' },
    { key: 'anorexia', strength: y('anorexia'), dir: 'high' },
    { key: 'optimism', strength: (10 - s('optimism')) / 10, dir: 'low' },
    { key: 'concentration', strength: (10 - s('concentration')) / 10, dir: 'low' },
  ]

  return items
    .filter((it) => it.strength > 0.05)
    .sort((a, b) => b.strength - a.strength)
    .slice(0, 5)
    .map((it) => ({ label: labels[it.key][lang] || it.key, strength: it.strength, dir: it.dir }))
}
