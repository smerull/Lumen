import { dataset } from '../utils/dataset.js'
import { DISORDER_KEYS } from './disorders.js'

/* A small prefilled history so the dashboard isn't empty on first load. */
export const SAMPLE_HISTORY = [
  { id: 'h1', name: 'Asesmen rutin', date: '2026-04-25', result: 'Normal', confidence: 0.78, mood: 7 },
  { id: 'h2', name: 'Setelah ujian', date: '2026-04-18', result: 'Depression', confidence: 0.62, mood: 4 },
  { id: 'h3', name: 'Liburan', date: '2026-04-10', result: 'Normal', confidence: 0.81, mood: 8 },
  { id: 'h4', name: 'Minggu sibuk', date: '2026-04-02', result: 'Bipolar Type-2', confidence: 0.55, mood: 5 },
  { id: 'h5', name: 'Awal April', date: '2026-04-01', result: 'Depression', confidence: 0.68, mood: 3 },
  { id: 'h6', name: 'Akhir Maret', date: '2026-03-25', result: 'Normal', confidence: 0.74, mood: 6 },
  { id: 'h7', name: 'Pertengahan Maret', date: '2026-03-15', result: 'Normal', confidence: 0.69, mood: 7 },
]

/* Derive analytics directly from the real 120-patient dataset. */
function computeStats() {
  const total = dataset.length
  const counts = Object.fromEntries(DISORDER_KEYS.map((k) => [k, 0]))
  const sums = Object.fromEntries(
    DISORDER_KEYS.map((k) => [k, { optimism: 0, concentration: 0, sadness: 0 }])
  )
  const FREQ_NUM = { Seldom: 1, Sometimes: 2, Usually: 3, 'Most-Often': 4 }

  dataset.forEach((p) => {
    if (counts[p.diagnosis] === undefined) return
    counts[p.diagnosis] += 1
    sums[p.diagnosis].optimism += p.optimism
    sums[p.diagnosis].concentration += p.concentration
    sums[p.diagnosis].sadness += FREQ_NUM[p.sadness] ?? 0
  })

  const distribution = DISORDER_KEYS.map((k) => ({ label: k, count: counts[k] }))
  const byGroup = DISORDER_KEYS.map((k) => ({
    label: k,
    optimism: counts[k] ? sums[k].optimism / counts[k] : 0,
    concentration: counts[k] ? sums[k].concentration / counts[k] : 0,
    /* sadness is encoded 1..4 — rescale to 0..10 for visual parity with the other axes */
    sadness: counts[k] ? (sums[k].sadness / counts[k]) * 2.5 : 0,
  }))

  return {
    total,
    distribution,
    byGroup,
    /* Static feature importance — consistent with the rule-derived signal weights. */
    featureImportance: [
      { key: 'Suicidal thoughts', val: 0.92 },
      { key: 'Sadness', val: 0.88 },
      { key: 'Mood Swing', val: 0.81 },
      { key: 'Optimism', val: 0.74 },
      { key: 'Euphoric', val: 0.71 },
      { key: 'Exhausted', val: 0.66 },
      { key: 'Overthinking', val: 0.58 },
      { key: 'Sleep disorder', val: 0.51 },
    ],
  }
}

export const DATASET_STATS = computeStats()
