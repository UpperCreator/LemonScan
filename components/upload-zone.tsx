'use client'

import { useRef, useState } from 'react'
import Webcam from 'react-webcam'
import { cn } from '@/lib/utils'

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

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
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
    const file = new File([blob], 'webcam-capture.jpg', { type: 'image/jpeg' })
    onImageUpload(file, imageSrc)
  }

  return (
    <div className="space-y-4 max-w-xl">
      {/* Upload Area */}
      <label
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={cn(
          'flex flex-col items-center justify-center h-56 rounded-2xl border-2 border-dashed cursor-pointer transition-all duration-300',
          isDragging
            ? 'border-emerald-500 bg-emerald-500/10 scale-[1.01]'
            : 'border-white/10 bg-white/[0.02] hover:border-emerald-500/50 hover:bg-emerald-500/5',
          isAnalyzing && 'pointer-events-none opacity-50'
        )}
      >
        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
          disabled={isAnalyzing}
        />

        <div className="flex flex-col items-center gap-4">
          <div className={cn(
            'w-14 h-14 rounded-xl flex items-center justify-center transition-colors',
            isDragging ? 'bg-emerald-500/20' : 'bg-white/5'
          )}>
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={cn('transition-colors', isDragging ? 'text-emerald-400' : 'text-white/40')}
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
          </div>
          
          <div className="text-center">
            <p className={cn(
              'text-base font-medium transition-colors',
              isDragging ? 'text-emerald-400' : 'text-white'
            )}>
              {isDragging ? 'Suelta aqui' : 'Arrastra una imagen'}
            </p>
            <p className="text-sm text-white/40 mt-1">o haz clic para seleccionar</p>
          </div>

          <div className="flex items-center gap-2">
            {['JPG', 'PNG', 'WEBP'].map((format) => (
              <span
                key={format}
                className="px-2.5 py-1 rounded-md bg-white/5 text-[10px] font-mono text-white/30 uppercase"
              >
                {format}
              </span>
            ))}
          </div>
        </div>
      </label>

      {/* Camera Toggle */}
      <button
        onClick={() => setCameraEnabled(!cameraEnabled)}
        className={cn(
          'w-full py-3.5 rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-3',
          cameraEnabled
            ? 'bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20'
            : 'bg-emerald-500 text-white hover:bg-emerald-400 shadow-lg shadow-emerald-500/20'
        )}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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

      {/* Webcam View */}
      {cameraEnabled && (
        <div className="space-y-3 animate-slide-up">
          <div className="overflow-hidden rounded-xl border border-white/10 bg-black">
            <Webcam
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              className="w-full"
              videoConstraints={{ facingMode: 'environment' }}
            />
          </div>
          <button
            onClick={capture}
            disabled={isAnalyzing}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold transition-all hover:from-emerald-400 hover:to-teal-400 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-3"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            Capturar y analizar
          </button>
        </div>
      )}

      {/* Preview */}
      {previewUrl && !cameraEnabled && (
        <div className="overflow-hidden rounded-xl border border-white/10 bg-black transition-transform hover:scale-[1.01]">
          <img src={previewUrl} alt="Preview" className="w-full object-cover" />
        </div>
      )}
    </div>
  )
}
