import * as tf from '@tensorflow/tfjs'

let model: tf.LayersModel | null = null
let labels: string[] = []

export async function loadModel() {
  if (!model) {
    model = await tf.loadLayersModel('/model/model.json')

    const metadata = await fetch('/model/metadata.json')
    const meta = await metadata.json()

    labels = meta.labels
  }

  return { model, labels }
}