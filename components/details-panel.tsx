'use client'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { cn } from '@/lib/utils'
import type { AnalysisResult } from '@/lib/analysis'

interface DetailsPanelProps {
  result: AnalysisResult
  className?: string
}

function ColorSwatch({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/5">
      <div
        className="w-8 h-8 rounded-lg border border-white/20 shadow-lg"
        style={{ backgroundColor: color }}
      />
      <div>
        <span className="font-mono text-xs text-neutral-400">{label}</span>
        <p className="font-mono text-sm text-white">{color}</p>
      </div>
    </div>
  )
}

function LemonRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className={cn(
            'w-8 h-8 rounded-lg flex items-center justify-center transition-all',
            i <= rating 
              ? 'bg-emerald-500/20 border border-emerald-500/30' 
              : 'bg-white/5 border border-white/5'
          )}
        >
          <span
            className={cn(
              'text-lg transition-opacity',
              i <= rating ? 'opacity-100' : 'opacity-30'
            )}
          >
            🍋
          </span>
        </div>
      ))}
    </div>
  )
}

export function DetailsPanel({ result, className }: DetailsPanelProps) {
  return (
    <div className={cn('w-full max-w-md mx-auto', className)}>
      <Accordion type="single" collapsible className="space-y-3">
        <AccordionItem
          value="color"
          className="bg-neutral-900/80 backdrop-blur-xl rounded-xl border border-white/10 px-5 overflow-hidden"
        >
          <AccordionTrigger className="font-sans text-white hover:no-underline py-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-400">
                  <circle cx="13.5" cy="6.5" r="0.5" fill="currentColor" />
                  <circle cx="17.5" cy="10.5" r="0.5" fill="currentColor" />
                  <circle cx="8.5" cy="7.5" r="0.5" fill="currentColor" />
                  <circle cx="6.5" cy="12.5" r="0.5" fill="currentColor" />
                  <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.555C21.965 6.012 17.461 2 12 2z" />
                </svg>
              </div>
              <span className="font-medium">Analisis de Color</span>
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-5 pb-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <p className="font-mono text-xs text-neutral-400 mb-3">Tono (Hue)</p>
                  <div className="h-3 rounded-full bg-gradient-to-r from-red-500 via-yellow-500 via-green-500 via-blue-500 to-purple-500 relative">
                    <div
                      className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-emerald-500 rounded-full shadow-lg"
                      style={{ left: `${result.details.hue}%` }}
                    />
                  </div>
                  <p className="font-mono text-sm text-white mt-2 font-medium">
                    {result.details.hue}°
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <p className="font-mono text-xs text-neutral-400 mb-3">Saturacion</p>
                  <div className="h-3 rounded-full bg-gradient-to-r from-neutral-600 to-emerald-400 relative">
                    <div
                      className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-emerald-500 rounded-full shadow-lg"
                      style={{ left: `${result.details.saturation}%` }}
                    />
                  </div>
                  <p className="font-mono text-sm text-white mt-2 font-medium">
                    {result.details.saturation}%
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <ColorSwatch color={result.details.dominantColor} label="Dominante" />
                <ColorSwatch color={result.details.secondaryColor} label="Secundario" />
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem
          value="texture"
          className="bg-neutral-900/80 backdrop-blur-xl rounded-xl border border-white/10 px-5 overflow-hidden"
        >
          <AccordionTrigger className="font-sans text-white hover:no-underline py-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-teal-500/20 flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-teal-400">
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              </div>
              <span className="font-medium">Textura y Calidad</span>
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-5 pb-4">
              <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                <div className="flex justify-between mb-3">
                  <span className="font-mono text-xs text-neutral-400">
                    Puntuacion de textura
                  </span>
                  <span className="font-mono text-sm text-white font-bold">
                    {result.details.textureScore}/100
                  </span>
                </div>
                <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-1000"
                    style={{ width: `${result.details.textureScore}%` }}
                  />
                </div>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                <p className="font-mono text-xs text-neutral-400 mb-3">
                  Calificacion de calidad
                </p>
                <LemonRating rating={result.details.qualityRating} />
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem
          value="timing"
          className="bg-neutral-900/80 backdrop-blur-xl rounded-xl border border-white/10 px-5 overflow-hidden"
        >
          <AccordionTrigger className="font-sans text-white hover:no-underline py-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-lime-500/20 flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-lime-400">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <span className="font-medium">Estimacion de Tiempo</span>
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4 pb-4">
              <div className="flex items-center justify-between p-5 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-xl border border-emerald-500/20">
                <span className="font-mono text-sm text-neutral-300">
                  Dias hasta madurez optima
                </span>
                <span className="font-sans text-3xl text-white font-bold">
                  {result.details.daysToRipe}
                </span>
              </div>
              <p className="font-mono text-xs text-neutral-400 leading-relaxed">
                {result.details.daysToRipe === 0
                  ? 'El limon esta en su punto optimo de madurez'
                  : result.details.daysToRipe < 0
                  ? 'El limon ha pasado su punto optimo'
                  : `Se recomienda esperar ${result.details.daysToRipe} dias para obtener el mejor sabor`}
              </p>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
