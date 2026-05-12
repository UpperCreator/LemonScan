'use client'

import { cn } from '@/lib/utils'
import type { AnalysisResult } from '@/lib/analysis'
import Image from 'next/image'

interface ResultCardProps {
  result: AnalysisResult
  imageUrl?: string | null
  className?: string
}

const categoryConfig: Record<
  string,
  {
    gradient: string
    iconBg: string
    barColor: string
    label: string
  }
> = {
  'Buena calidad': {
    gradient: 'from-emerald-500/20 to-teal-500/10',
    iconBg: 'bg-emerald-500',
    barColor: 'bg-gradient-to-r from-emerald-500 to-teal-400',
    label: 'Optimo',
  },
  'Mala calidad': {
    gradient: 'from-red-500/20 to-orange-500/10',
    iconBg: 'bg-red-500',
    barColor: 'bg-gradient-to-r from-red-500 to-orange-400',
    label: 'No optimo',
  },
}

export function ResultCard({ result, imageUrl, className }: ResultCardProps) {
  const config = categoryConfig[result.category] || categoryConfig['Buena calidad']
  const isGood = result.category === 'Buena calidad'

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl bg-[#141414] border border-white/5',
        'transition-all duration-300 hover:border-white/10',
        className
      )}
    >
      {/* Image Section */}
      {imageUrl && (
        <div className="relative aspect-video overflow-hidden">
          <Image
            src={imageUrl}
            alt="Lemon analysis"
            fill
            className="object-cover"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
          
          {/* Quality Badge */}
          <div className="absolute top-4 right-4">
            <div className={cn(
              'flex items-center gap-2 px-3 py-1.5 rounded-full backdrop-blur-md',
              isGood ? 'bg-emerald-500/20 border border-emerald-500/30' : 'bg-red-500/20 border border-red-500/30'
            )}>
              <span className={cn('w-2 h-2 rounded-full', isGood ? 'bg-emerald-400' : 'bg-red-400')} />
              <span className={cn('text-xs font-medium', isGood ? 'text-emerald-400' : 'text-red-400')}>
                {config.label}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Content Section */}
      <div className="p-6 space-y-5">
        {/* Category */}
        <div>
          <p className="text-xs font-mono text-white/40 uppercase tracking-wider mb-1">
            Clasificacion
          </p>
          <h3 className="text-2xl font-bold text-white">
            {result.category}
          </h3>
        </div>

        {/* Confidence Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-white/40 uppercase tracking-wider">
              Confianza
            </span>
            <span className="text-lg font-bold text-white font-mono">
              {result.confidence.toFixed(1)}%
            </span>
          </div>
          <div className="h-2 bg-white/5 rounded-full overflow-hidden">
            <div
              className={cn('h-full rounded-full transition-all duration-1000', config.barColor)}
              style={{ width: `${result.confidence}%` }}
            />
          </div>
        </div>

        {/* Recommendation */}
        <div className={cn(
          'p-4 rounded-xl bg-gradient-to-br border',
          config.gradient,
          isGood ? 'border-emerald-500/20' : 'border-red-500/20'
        )}>
          <div className="flex items-start gap-3">
            <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0', config.iconBg)}>
              {isGood ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-white">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-white">
                  <path d="M12 9v4M12 17h.01" />
                </svg>
              )}
            </div>
            <div>
              <p className="text-xs font-mono text-white/50 uppercase tracking-wider mb-1">
                Recomendacion
              </p>
              <p className="text-sm text-white/80 leading-relaxed">
                {result.recommendation}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
