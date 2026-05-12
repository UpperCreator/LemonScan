import * as tf from '@tensorflow/tfjs'
import { loadModel } from './model'

export interface AnalysisDetails {
  hue: number
  saturation: number
  dominantColor: string
  secondaryColor: string
  textureScore: number
  qualityRating: number
  daysToRipe: number
}

export interface AnalysisResult {
  ripeness: number
  category: string
  confidence: number
  recommendation: string
  details: AnalysisDetails
}

export interface HistoryItem {
  id: string
  imageUrl: string
  timestamp: Date
  result: AnalysisResult
}

async function fileToImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()

    img.onload = () => resolve(img)
    img.onerror = reject

    img.src = URL.createObjectURL(file)
  })
}

export async function analyzeImage(file: File): Promise<AnalysisResult> {
  const { model, labels } = await loadModel()

  if (!model) {
    throw new Error('Modelo no cargado')
  }

  const image = await fileToImage(file)

  const tensor = tf.browser
    .fromPixels(image)
    .resizeNearestNeighbor([224, 224])
    .toFloat()
    .div(127.5)
    .sub(1)
    .expandDims()

  const prediction = model.predict(tensor) as tf.Tensor

  const data = await prediction.data()

  const predictions = Array.from(data)

  const maxIndex = predictions.indexOf(Math.max(...predictions))

  const predictedClass = labels[maxIndex]
  const confidence = predictions[maxIndex] * 100

  tensor.dispose()
  prediction.dispose()

  const isGood =
    predictedClass.toLowerCase().includes('buena')

  return {
    ripeness: isGood ? 85 : 25,

    category: isGood
      ? 'Buena calidad'
      : 'Mala calidad',

    confidence: Number(confidence.toFixed(1)),

    recommendation: isGood
      ? 'Limón apto para comercialización'
      : 'Limón no recomendado para venta',

    details: {
      hue: isGood ? 65 : 45,

      saturation: isGood ? 82 : 50,

      dominantColor: isGood
        ? 'rgb(220, 210, 40)'
        : 'rgb(120, 90, 40)',

      secondaryColor: isGood
        ? '#c4a62d'
        : '#6b5a42',

      textureScore: Math.floor(confidence),

      qualityRating: isGood ? 5 : 2,

      daysToRipe: 0,
    },
  }
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 9)
}