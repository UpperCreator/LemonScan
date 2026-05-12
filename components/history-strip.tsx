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
      <div className={cn('text-center py-8', className)}>
        <div className="w-12 h-12 mx-auto rounded-xl bg-white/5 flex items-center justify-center mb-3">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-neutral-500">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="m21 15-5-5L5 21" />
          </svg>
        </div>
        <p className="font-mono text-sm text-neutral-500">
          Sin historial aun
        </p>
      </div>
    )
  }

  return (
    <div
      className={cn(
        'flex gap-3 p-3',
        vertical ? 'flex-col' : 'flex-row overflow-x-auto',
        className
      )}
    >
      {items.map((item, index) => (
        <button
          key={item.id}
          onClick={() => onSelect(item)}
          className={cn(
            'group relative flex-shrink-0 rounded-xl overflow-hidden transition-all duration-300',
            'hover:scale-105 hover:z-10',
            'focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-black',
            vertical ? 'w-full h-24 flex' : 'w-24 h-24',
            selectedId === item.id 
              ? 'ring-2 ring-emerald-500 shadow-lg shadow-emerald-500/20' 
              : 'ring-1 ring-white/10 hover:ring-emerald-500/50',
            'animate-scale-in'
          )}
          style={{ animationDelay: `${index * 0.05}s` }}
          aria-label={`Ver analisis de ${item.result.category}`}
        >
          <img
            src={item.imageUrl}
            alt={`Limon analizado - ${item.result.category}`}
            className={cn(
              'object-cover',
              vertical ? 'w-24 h-full' : 'w-full h-full'
            )}
            crossOrigin="anonymous"
          />

          {/* Info overlay - only visible in vertical mode */}
          {vertical && (
            <div className="flex-1 p-3 flex flex-col justify-center bg-white/5">
              <p className="font-sans text-sm text-white font-medium truncate">
                {item.result.category}
              </p>
              <p className="font-mono text-xs text-neutral-400 mt-1">
                {new Date(item.timestamp).toLocaleTimeString('es-ES', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
              <div className="flex items-center gap-1 mt-2">
                <div className="h-1 flex-1 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full"
                    style={{ width: `${item.result.confidence}%` }}
                  />
                </div>
                <span className="font-mono text-xs text-emerald-400 ml-1">
                  {item.result.confidence.toFixed(0)}%
                </span>
              </div>
            </div>
          )}

          {/* Quality badge */}
          <div
            className={cn(
              'absolute top-2 right-2 px-2 py-1 rounded-md',
              'text-[10px] font-mono font-bold backdrop-blur-sm',
              item.result.category === 'Buena calidad'
                ? 'bg-emerald-500/80 text-white'
                : 'bg-red-500/80 text-white'
            )}
          >
            {item.result.category === 'Buena calidad' ? 'OK' : 'BAD'}
          </div>

          {/* Timestamp - only in horizontal mode */}
          {!vertical && (
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2">
              <p className="text-[10px] font-mono text-white/80 truncate">
                {new Date(item.timestamp).toLocaleTimeString('es-ES', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>
          )}

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-emerald-500/0 group-hover:bg-emerald-500/10 transition-colors pointer-events-none" />
        </button>
      ))}
    </div>
  )
}
