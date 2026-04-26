import * as tf from '@tensorflow/tfjs'
import { dataset, LABELS } from './utils/dataset.js'
import { encodeFeatures } from './utils/dataset.js'

const LABEL_INDEX = { 'Normal': 0, 'Depression': 1, 'Bipolar Type-1': 2, 'Bipolar Type-2': 3 }
const EPOCHS = 50
const SEQ_LEN = 17

let model = null

function buildModel() {
  const m = tf.sequential()

  m.add(tf.layers.lstm({
    units: 32,
    inputShape: [SEQ_LEN, 1],
    returnSequences: false,
  }))
  m.add(tf.layers.dropout({ rate: 0.15 }))
  m.add(tf.layers.dense({ units: 16, activation: 'relu' }))
  m.add(tf.layers.dense({ units: 4, activation: 'softmax' }))

  m.compile({
    optimizer: tf.train.adam(0.001),
    loss: 'categoricalCrossentropy',
    metrics: ['accuracy'],
  })
  return m
}

async function trainModel() {
  // Prepare data
  const xs = tf.tensor3d(
    dataset.map((p) => encodeFeatures(p).map((v) => [v])),
    [dataset.length, SEQ_LEN, 1]
  )

  const ys = tf.tensor2d(
    dataset.map((p) => {
      const one_hot = [0, 0, 0, 0]
      one_hot[LABEL_INDEX[p.diagnosis]] = 1
      return one_hot
    }),
    [dataset.length, 4]
  )

  model = buildModel()

  const history = { loss: [], accuracy: [] }

  await model.fit(xs, ys, {
    epochs: EPOCHS,
    batchSize: 32,
    shuffle: true,
    callbacks: {
      onEpochEnd: (epoch, logs) => {
        history.loss.push(logs.loss)
        history.accuracy.push(logs.acc ?? logs.accuracy ?? 0)

        // Report every epoch
        self.postMessage({
          type: 'training_progress',
          data: {
            epoch: epoch + 1,
            totalEpochs: EPOCHS,
            loss: logs.loss,
            accuracy: logs.acc ?? logs.accuracy ?? 0,
            history,
          },
        })
      },
    },
  })

  xs.dispose()
  ys.dispose()
}

self.addEventListener('message', async ({ data: msg }) => {
  if (msg.type === 'load') {
    try {
      self.postMessage({ type: 'progress', data: { status: 'building', message: 'Membangun arsitektur LSTM...' } })
      await trainModel()
      self.postMessage({ type: 'loaded' })
    } catch (e) {
      self.postMessage({ type: 'error', data: e.message })
    }
  }

  if (msg.type === 'classify') {
    try {
      const features = encodeFeatures(msg.data)
      const input = tf.tensor3d([features.map((v) => [v])], [1, SEQ_LEN, 1])
      const pred = model.predict(input)
      const probs = Array.from(await pred.data())
      input.dispose()
      pred.dispose()

      const scores = LABELS.map((label, i) => ({
        label,
        score: probs[i],
      })).sort((a, b) => b.score - a.score)

      self.postMessage({
        type: 'result',
        data: {
          prediction: scores[0].label,
          confidence: scores[0].score,
          scores,
        },
      })
    } catch (e) {
      self.postMessage({ type: 'error', data: e.message })
    }
  }
})
