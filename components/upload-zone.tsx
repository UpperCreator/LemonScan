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
  const [isDragging, setIsDragging] = useState(false)

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    onImageUpload(file, url)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (file && file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file)
      onImageUpload(file, url)
    }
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
      <label
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`
          block border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all duration-300
          ${isDragging 
            ? 'border-emerald-400 bg-emerald-500/10 scale-[1.02]' 
            : 'border-white/10 hover:border-emerald-500/50 bg-white/5 hover:bg-emerald-500/5'
          }
        `}
      >
        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
          disabled={isAnalyzing}
        />

        <div className="space-y-4">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/20 flex items-center justify-center">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-400">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
          </div>
          <div>
            <p className="font-sans text-lg text-white font-medium">
              Arrastra una imagen aqui
            </p>
            <p className="font-mono text-sm text-neutral-400 mt-1">
              o haz clic para seleccionar
            </p>
          </div>
          <div className="flex items-center justify-center gap-2">
            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 font-mono text-xs text-neutral-400">JPG</span>
            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 font-mono text-xs text-neutral-400">PNG</span>
            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 font-mono text-xs text-neutral-400">WEBP</span>
          </div>
        </div>
      </label>

      {/* Webcam Toggle Button */}
      <button
        onClick={() => setCameraEnabled(!cameraEnabled)}
        className={`
          w-full py-4 rounded-xl font-sans font-medium transition-all duration-300
          flex items-center justify-center gap-3
          ${cameraEnabled 
            ? 'bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30' 
            : 'bg-emerald-500 text-white hover:bg-emerald-400 glow-emerald-sm hover:glow-emerald'
          }
        `}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {cameraEnabled ? (
            <>
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </>
          ) : (
            <>
              <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
              <circle cx="12" cy="13" r="3" />
            </>
          )}
        </svg>
        {cameraEnabled ? 'Cerrar camara' : 'Usar camara'}
      </button>

      {/* Webcam */}
      {cameraEnabled && (
        <div className="space-y-4 animate-slide-up">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-black">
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
            className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-sans font-bold transition-all hover:from-emerald-400 hover:to-teal-400 disabled:opacity-50 disabled:cursor-not-allowed glow-emerald flex items-center justify-center gap-3"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            Capturar y analizar
          </button>
        </div>
      )}

      {/* Preview */}
      {previewUrl && (
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-black netflix-card">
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
