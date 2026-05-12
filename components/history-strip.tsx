'use client'

import { cn } from '@/lib/utils'
import type { HistoryItem } from '@/lib/analysis'

interface HistoryStripProps {
  items: HistoryItem[]
  onSelect: (item: HistoryItem) => void
  selectedId?: string
  className?: string
  vertical?: boolean
}

export function HistoryStrip({
  items,
  onSelect,
  selectedId,
  className,
  vertical = false,
}: HistoryStripProps) {
  if (items.length === 0) {
    return (
      <div className={cn('text-center py-6', className)}>
        <p className="text-sm text-white/30 font-mono">Sin historial aun</p>
      </div>
    )
  }

  return (
    <div
      className={cn(
        'flex gap-4',
        vertical ? 'flex-col' : 'flex-row overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-white/10',
        className
      )}
    >
      {items.map((item, index) => {
        const isGood = item.result.category === 'Buena calidad'
        
        return (
          <button
            key={item.id}
            onClick={() => onSelect(item)}
            className={cn(
              'group relative flex-shrink-0 rounded-xl overflow-hidden transition-all duration-300',
              'hover:scale-[1.03] hover:z-10',
              'focus:outline-none focus:ring-2 focus:ring-emerald-500',
              vertical ? 'w-full flex h-20' : 'w-40 h-24',
              selectedId === item.id
                ? 'ring-2 ring-emerald-500 shadow-lg shadow-emerald-500/20'
                : 'ring-1 ring-white/10 hover:ring-white/20',
              'animate-scale-in'
            )}
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            {/* Image */}
            <div className={cn('relative', vertical ? 'w-20 h-full' : 'w-full h-full')}>
              <img
                src={item.imageUrl}
                alt={`Analisis - ${item.result.category}`}
                className="w-full h-full object-cover"
                crossOrigin="anonymous"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>

            {/* Info */}
            <div className={cn(
              'flex flex-col justify-between',
              vertical ? 'flex-1 p-3 bg-[#1a1a1a]' : 'absolute bottom-0 left-0 right-0 p-2'
            )}>
              <div className="flex items-center gap-2">
                <span className={cn(
                  'w-1.5 h-1.5 rounded-full',
                  isGood ? 'bg-emerald-400' : 'bg-red-400'
                )} />
                <span className={cn(
                  'text-xs font-medium truncate',
                  isGood ? 'text-emerald-400' : 'text-red-400'
                )}>
                  {isGood ? 'Buena' : 'Mala'}
                </span>
              </div>
              
              {vertical && (
                <div className="mt-1.5 flex items-center gap-2">
                  <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-full"
                      style={{ width: `${item.result.confidence}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-mono text-white/50">
                    {item.result.confidence.toFixed(0)}%
                  </span>
                </div>
              )}
              
              <p className="text-[10px] font-mono text-white/40 mt-1">
                {new Date(item.timestamp).toLocaleTimeString('es-ES', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>

            {/* Hover effect */}
            <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-colors pointer-events-none" />
          </button>
        )
      })}
    </div>
  )
}
