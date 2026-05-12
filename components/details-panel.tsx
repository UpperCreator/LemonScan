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
    <div className="flex items-center gap-2">
      <div
        className="w-6 h-6 rounded-md border border-[#d4cdb8]"
        style={{ backgroundColor: color }}
      />
      <span className="font-mono text-sm text-[#4a5d52]">{label}</span>
    </div>
  )
}

function LemonRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className={cn(
            'text-xl transition-opacity',
            i <= rating ? 'opacity-100' : 'opacity-30'
          )}
        >
          🍋
        </span>
      ))}
    </div>
  )
}

export function DetailsPanel({ result, className }: DetailsPanelProps) {
  return (
    <div className={cn('w-full max-w-md mx-auto', className)}>
      <Accordion type="single" collapsible className="space-y-2">
        <AccordionItem
          value="color"
          className="bg-white/80 backdrop-blur-sm rounded-xl border border-[#d4cdb8] px-4"
        >
          <AccordionTrigger className="font-serif text-[#1a3a2a] hover:no-underline">
            Análisis de Color
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4 pb-2">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="font-mono text-xs text-[#4a5d52] mb-2">Tono (Hue)</p>
                  <div className="h-4 rounded-full bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 relative">
                    <div
                      className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white border-2 border-[#1a3a2a] rounded-full"
                      style={{ left: `${result.details.hue}%` }}
                    />
                  </div>
                  <p className="font-mono text-sm text-[#1a3a2a] mt-1">
                    {result.details.hue}°
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-[#4a5d52] mb-2">Saturación</p>
                  <div className="h-4 rounded-full bg-gradient-to-r from-gray-300 to-[#f5e642] relative">
                    <div
                      className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white border-2 border-[#1a3a2a] rounded-full"
                      style={{ left: `${result.details.saturation}%` }}
                    />
                  </div>
                  <p className="font-mono text-sm text-[#1a3a2a] mt-1">
                    {result.details.saturation}%
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <ColorSwatch color={result.details.dominantColor} label="Dominante" />
                <ColorSwatch color={result.details.secondaryColor} label="Secundario" />
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem
          value="texture"
          className="bg-white/80 backdrop-blur-sm rounded-xl border border-[#d4cdb8] px-4"
        >
          <AccordionTrigger className="font-serif text-[#1a3a2a] hover:no-underline">
            Textura y Calidad
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4 pb-2">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-mono text-xs text-[#4a5d52]">
                    Puntuación de textura
                  </span>
                  <span className="font-mono text-sm text-[#1a3a2a] font-medium">
                    {result.details.textureScore}/100
                  </span>
                </div>
                <div className="h-2 bg-[#e8e2d0] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#6b8c42] to-[#f5e642] rounded-full"
                    style={{ width: `${result.details.textureScore}%` }}
                  />
                </div>
              </div>
              <div>
                <p className="font-mono text-xs text-[#4a5d52] mb-2">
                  Calificación de calidad
                </p>
                <LemonRating rating={result.details.qualityRating} />
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem
          value="timing"
          className="bg-white/80 backdrop-blur-sm rounded-xl border border-[#d4cdb8] px-4"
        >
          <AccordionTrigger className="font-serif text-[#1a3a2a] hover:no-underline">
            Estimación de Tiempo
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3 pb-2">
              <div className="flex items-center justify-between p-3 bg-[#faf6e9] rounded-lg">
                <span className="font-mono text-sm text-[#4a5d52]">
                  Días hasta madurez óptima
                </span>
                <span className="font-serif text-xl text-[#1a3a2a] font-bold">
                  {result.details.daysToRipe}
                </span>
              </div>
              <p className="font-mono text-xs text-[#4a5d52]">
                {result.details.daysToRipe === 0
                  ? 'El limón está en su punto óptimo de madurez'
                  : result.details.daysToRipe < 0
                  ? 'El limón ha pasado su punto óptimo'
                  : `Se recomienda esperar ${result.details.daysToRipe} días para obtener el mejor sabor`}
              </p>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
