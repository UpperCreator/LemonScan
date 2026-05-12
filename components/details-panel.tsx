'use client'

import { cn } from '@/lib/utils'
import type { AnalysisResult } from '@/lib/analysis'

interface DetailsPanelProps {
  result: AnalysisResult
  className?: string
}

export function DetailsPanel({ result, className }: DetailsPanelProps) {
  return (
    <div className={cn('rounded-2xl bg-[#141414] border border-white/5 overflow-hidden', className)}>
      {/* Header */}
      <div className="p-5 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-400">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <path d="M14 2v6h6" />
              <path d="M16 13H8" />
              <path d="M16 17H8" />
              <path d="M10 9H8" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Detalles del analisis</h3>
            <p className="text-xs text-white/40 font-mono">Metricas avanzadas</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-5">
        {/* Color Analysis */}
        <div className="space-y-3">
          <p className="text-xs font-mono text-white/40 uppercase tracking-wider">Analisis de color</p>
          
          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 rounded-xl bg-white/5 border border-white/5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-white/50">Tono</span>
                <span className="text-sm font-bold text-white font-mono">{result.details.hue}°</span>
              </div>
              <div className="h-2 rounded-full bg-gradient-to-r from-red-500 via-yellow-500 via-green-500 via-cyan-500 to-blue-500 relative">
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white border-2 border-emerald-500 rounded-full shadow-lg"
                  style={{ left: `${(result.details.hue / 360) * 100}%` }}
                />
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white/5 border border-white/5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-white/50">Saturacion</span>
                <span className="text-sm font-bold text-white font-mono">{result.details.saturation}%</span>
              </div>
              <div className="h-2 rounded-full bg-gradient-to-r from-neutral-600 to-emerald-400 relative">
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white border-2 border-emerald-500 rounded-full shadow-lg"
                  style={{ left: `${result.details.saturation}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="flex-1 flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
              <div
                className="w-8 h-8 rounded-lg border border-white/20 shadow-inner"
                style={{ backgroundColor: result.details.dominantColor }}
              />
              <div>
                <p className="text-[10px] text-white/40 uppercase">Dominante</p>
                <p className="text-xs font-mono text-white">{result.details.dominantColor}</p>
              </div>
            </div>
            <div className="flex-1 flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
              <div
                className="w-8 h-8 rounded-lg border border-white/20 shadow-inner"
                style={{ backgroundColor: result.details.secondaryColor }}
              />
              <div>
                <p className="text-[10px] text-white/40 uppercase">Secundario</p>
                <p className="text-xs font-mono text-white">{result.details.secondaryColor}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Texture Score */}
        <div className="space-y-3">
          <p className="text-xs font-mono text-white/40 uppercase tracking-wider">Textura</p>
          <div className="p-4 rounded-xl bg-white/5 border border-white/5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-white/70">Puntuacion</span>
              <span className="text-xl font-bold text-white font-mono">{result.details.textureScore}<span className="text-white/40 text-sm">/100</span></span>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-1000"
                style={{ width: `${result.details.textureScore}%` }}
              />
            </div>
          </div>
        </div>

        {/* Quality Rating */}
        <div className="space-y-3">
          <p className="text-xs font-mono text-white/40 uppercase tracking-wider">Calificacion</p>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className={cn(
                  'flex-1 h-10 rounded-lg flex items-center justify-center transition-all',
                  i <= result.details.qualityRating
                    ? 'bg-emerald-500/20 border border-emerald-500/30'
                    : 'bg-white/5 border border-white/5'
                )}
              >
                <span className={cn('text-lg', i <= result.details.qualityRating ? 'opacity-100' : 'opacity-20')}>
                  🍋
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Days to Ripe */}
        <div className="p-5 rounded-xl bg-gradient-to-br from-emerald-500/10 to-teal-500/5 border border-emerald-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-mono text-emerald-400/70 uppercase tracking-wider mb-1">Dias hasta madurez</p>
              <p className="text-sm text-white/60">
                {result.details.daysToRipe === 0
                  ? 'En punto optimo'
                  : result.details.daysToRipe < 0
                  ? 'Pasado de madurez'
                  : 'Esperar para mejor sabor'}
              </p>
            </div>
            <div className="text-4xl font-bold text-white">
              {Math.abs(result.details.daysToRipe)}
              <span className="text-lg text-white/40 ml-1">d</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
