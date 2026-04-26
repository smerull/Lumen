const freqMap = {
  'Seldom': 'rarely',
  'Sometimes': 'sometimes',
  'Usually': 'often',
  'Most-Often': 'very frequently',
}

export function encodeToText(p) {
  const sad = freqMap[p.sadness] || p.sadness
  const eup = freqMap[p.euphoric] || p.euphoric
  const exh = freqMap[p.exhausted] || p.exhausted
  const slp = freqMap[p.sleepDisorder] || p.sleepDisorder

  return (
    `Patient ${sad} feels sad, ${eup} feels euphoric, ${exh} feels exhausted, and ${slp} has sleep disorder. ` +
    `They ${p.moodSwing ? 'have' : 'do not have'} mood swings and ${p.suicidalThoughts ? 'report' : 'do not report'} suicidal thoughts. ` +
    `They ${p.anorexia ? 'show signs of anorexia' : 'do not show anorexia'} and ${p.authorityRespect ? 'respect' : 'do not respect'} authority. ` +
    `They ${p.tryExplanation ? 'try to explain their behavior' : 'do not try to explain their behavior'}, ` +
    `${p.aggressiveResponse ? 'respond aggressively' : 'do not respond aggressively'}, ` +
    `${p.ignoreMoveOn ? 'can ignore and move on' : 'cannot ignore and move on'}, and ` +
    `${p.nervousBreakdown ? 'experience nervous breakdowns' : 'do not experience nervous breakdowns'}. ` +
    `They ${p.admitMistakes ? 'admit their mistakes' : 'do not admit their mistakes'} and ` +
    `${p.overthinking ? 'tend to overthink' : 'do not tend to overthink'}. ` +
    `Sexual activity: ${p.sexualActivity}/10, Concentration: ${p.concentration}/10, Optimism: ${p.optimism}/10.`
  )
}
