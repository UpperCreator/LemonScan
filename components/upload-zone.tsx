'use client'

import { useRef, useState } from 'react'
import Webcam from 'react-webcam'

interface UploadZoneProps {
  onImageUpload: (file: File, url: string) => void
  isAnalyzing: boolean
  previewUrl: string | null
}

export function UploadZone({
  onImageUpload,
  isAnalyzing,
  previewUrl,
}: UploadZoneProps) {
  const webcamRef = useRef<Webcam>(null)
  const [cameraEnabled, setCameraEnabled] = useState(false)

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0]

    if (!file) return

    const url = URL.createObjectURL(file)

    onImageUpload(file, url)
  }

  const capture = async () => {
    if (!webcamRef.current) return

    const imageSrc = webcamRef.current.getScreenshot()

    if (!imageSrc) return

    const response = await fetch(imageSrc)
    const blob = await response.blob()

    const file = new File([blob], 'webcam-capture.jpg', {
      type: 'image/jpeg',
    })

    onImageUpload(file, imageSrc)
  }

  return (
    <div className="space-y-4">
      {/* Upload */}
      <label className="block border-2 border-dashed border-[#b7c2b5] rounded-2xl p-8 text-center cursor-pointer hover:border-[#1a3a2a] transition-colors bg-white/50">
        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
          disabled={isAnalyzing}
        />

        <div className="space-y-2">
          <p className="font-serif text-xl text-[#1a3a2a]">
            Subir imagen
          </p>

          <p className="font-mono text-sm text-[#4a5d52]">
            JPG, PNG o WEBP
          </p>
        </div>
      </label>

      {/* Webcam Button */}
      <button
        onClick={() => setCameraEnabled(!cameraEnabled)}
        className="w-full bg-[#1a3a2a] text-white py-3 rounded-xl font-mono hover:bg-[#244c37] transition-colors"
      >
        {cameraEnabled ? 'Cerrar cámara' : 'Usar cámara'}
      </button>

      {/* Webcam */}
      {cameraEnabled && (
        <div className="space-y-4">
          <div className="overflow-hidden rounded-2xl border border-[#d9e2d6]">
            <Webcam
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              className="w-full"
              videoConstraints={{
                facingMode: 'environment',
              }}
            />
          </div>

          <button
            onClick={capture}
            disabled={isAnalyzing}
            className="w-full bg-yellow-400 text-[#1a3a2a] py-3 rounded-xl font-bold hover:bg-yellow-300 transition-colors"
          >
            Capturar y analizar
          </button>
        </div>
      )}

      {/* Preview */}
      {previewUrl && (
        <div className="overflow-hidden rounded-2xl border border-[#d9e2d6]">
          <img
            src={previewUrl}
            alt="Preview"
            className="w-full object-cover"
          />
        </div>
      )}
    </div>
  )
}