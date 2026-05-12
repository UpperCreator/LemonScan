'use client'

import { cn } from '@/lib/utils'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { AnalysisResult } from '@/lib/analysis'

interface ResultCardProps {
  result: AnalysisResult
  className?: string
}

const categoryStyles: Record<
  string,
  {
    bg: string
    text: string
    border: string
    icon: string
    confidenceBar: string
  }
> = {
  'Buena calidad': {
    bg: 'bg-green-100',
    text: 'text-green-700',
    border: 'border-green-200',
    icon: '✅',
    confidenceBar: 'bg-green-500',
  },

  'Mala calidad': {
    bg: 'bg-red-100',
    text: 'text-red-700',
    border: 'border-red-200',
    icon: '❌',
    confidenceBar: 'bg-red-500',
  },
}

export function ResultCard({
  result,
  className,
}: ResultCardProps) {
  const style =
    categoryStyles[result.category] ||
    categoryStyles['Buena calidad']

  return (
    <Card
      className={cn(
        'w-full max-w-md mx-auto animate-slide-up bg-white/90 backdrop-blur-sm border shadow-lg rounded-3xl',
        style.border,
        className
      )}
    >
      <CardHeader className="text-center pb-2">
        <CardTitle className="font-serif text-3xl text-[#1a3a2a]">
          Resultado IA
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Result badge */}
        <div className="flex justify-center">
          <div
            className={cn(
              'inline-flex items-center gap-3 px-6 py-4 rounded-2xl border',
              style.bg,
              style.text,
              style.border
            )}
          >
            <span className="text-3xl">
              {style.icon}
            </span>

            <div>
              <p className="font-serif text-xl font-bold">
                {result.category}
              </p>

              <p className="text-xs opacity-80 font-mono">
                Clasificación automática
              </p>
            </div>
          </div>
        </div>

        {/* Confidence */}
        <div className="space-y-3">
          <div className="flex justify-between text-sm font-mono">
            <span className="text-[#4a5d52]">
              Confianza del modelo
            </span>

            <span className="text-[#1a3a2a] font-bold">
              {result.confidence.toFixed(1)}%
            </span>
          </div>

          <div className="h-4 bg-[#edf2ea] rounded-full overflow-hidden">
            <div
              className={cn(
                'h-full rounded-full transition-all duration-1000',
                style.confidenceBar
              )}
              style={{
                width: `${result.confidence}%`,
              }}
            />
          </div>
        </div>

        {/* Recommendation */}
        <div className="p-5 bg-[#f8faf7] rounded-2xl border border-[#e2eadf]">
          <p className="text-sm font-mono text-[#4a5d52] mb-2">
            Recomendación
          </p>

          <p className="font-serif text-lg text-[#1a3a2a] font-semibold leading-relaxed">
            {result.recommendation}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}