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
    border: string
    icon: string
    iconBg: string
    confidenceBar: string
    glow: string
  }
> = {
  'Buena calidad': {
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/30',
    icon: 'check',
    iconBg: 'bg-emerald-500',
    confidenceBar: 'bg-gradient-to-r from-emerald-500 to-teal-400',
    glow: 'shadow-emerald-500/20',
  },
  'Mala calidad': {
    bg: 'bg-red-500/10',
    border: 'border-red-500/30',
    icon: 'x',
    iconBg: 'bg-red-500',
    confidenceBar: 'bg-gradient-to-r from-red-500 to-orange-400',
    glow: 'shadow-red-500/20',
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
        'w-full max-w-md mx-auto animate-slide-up bg-neutral-900/80 backdrop-blur-xl border-white/10 shadow-2xl',
        style.glow,
        className
      )}
    >
      <CardHeader className="text-center pb-2">
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-xs text-emerald-400 uppercase tracking-wider">Resultado IA</span>
        </div>
        <CardTitle className="font-sans text-2xl text-white font-bold">
          Clasificacion
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Result badge */}
        <div className="flex justify-center">
          <div
            className={cn(
              'inline-flex items-center gap-4 px-8 py-5 rounded-2xl border backdrop-blur-sm',
              style.bg,
              style.border
            )}
          >
            <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', style.iconBg)}>
              {style.icon === 'check' ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              )}
            </div>

            <div>
              <p className="font-sans text-xl font-bold text-white">
                {result.category}
              </p>
              <p className="text-xs text-white/60 font-mono">
                Clasificacion automatica
              </p>
            </div>
          </div>
        </div>

        {/* Confidence */}
        <div className="space-y-3 p-4 rounded-xl bg-white/5 border border-white/5">
          <div className="flex justify-between items-center">
            <span className="font-mono text-xs text-neutral-400 uppercase tracking-wider">
              Confianza del modelo
            </span>
            <span className="font-mono text-lg text-white font-bold">
              {result.confidence.toFixed(1)}%
            </span>
          </div>

          <div className="h-3 bg-white/5 rounded-full overflow-hidden">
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
        <div className="p-5 bg-gradient-to-br from-emerald-500/10 to-teal-500/5 rounded-2xl border border-emerald-500/20">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-400">
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
              </svg>
            </div>
            <div>
              <p className="text-xs font-mono text-emerald-400 mb-1 uppercase tracking-wider">
                Recomendacion
              </p>
              <p className="font-sans text-base text-white leading-relaxed">
                {result.recommendation}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
