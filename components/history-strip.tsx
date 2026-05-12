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

const categoryColors: Record<string, string> = {
  'Verde / Inmaduro': 'bg-[#1a3a2a]',
  'En desarrollo': 'bg-[#6b8c42]',
  'Casi listo': 'bg-[#d4a84b]',
  'Maduro': 'bg-[#f5e642]',
  'Sobre-maduro': 'bg-[#c4622d]',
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
      <div className={cn('text-center py-4', className)}>
        <p className="font-mono text-sm text-[#faf6e9]/60">
          Sin historial aún
        </p>
      </div>
    )
  }

  return (
    <div
      className={cn(
        'flex gap-3 p-2',
        vertical ? 'flex-col' : 'flex-row overflow-x-auto',
        className
      )}
    >
      {items.map((item, index) => (
        <button
          key={item.id}
          onClick={() => onSelect(item)}
          className={cn(
            'group relative flex-shrink-0 rounded-xl overflow-hidden transition-all duration-200',
            'hover:scale-105 hover:shadow-lg hover:shadow-[#f5e642]/20',
            'focus:outline-none focus:ring-2 focus:ring-[#f5e642]',
            vertical ? 'w-full h-20' : 'w-20 h-20',
            selectedId === item.id && 'ring-2 ring-[#f5e642]',
            'animate-scale-in'
          )}
          style={{ animationDelay: `${index * 0.05}s` }}
          aria-label={`Ver análisis de ${item.result.category}`}
        >
          <img
            src={item.imageUrl}
            alt={`Limón analizado - ${item.result.category}`}
            className="w-full h-full object-cover"
            crossOrigin="anonymous"
          />

          {/* Ripeness badge */}
          <div
            className={cn(
              'absolute top-1 right-1 w-5 h-5 rounded-full flex items-center justify-center',
              'text-[10px] font-mono font-bold',
              categoryColors[item.result.category] || 'bg-[#f5e642]',
              item.result.category === 'Maduro' ||
                item.result.category === 'Casi listo'
                ? 'text-[#1a3a2a]'
                : 'text-[#faf6e9]'
            )}
          >
            {item.result.ripeness}
          </div>

          {/* Timestamp */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-1">
            <p className="text-[8px] font-mono text-white truncate">
              {new Date(item.timestamp).toLocaleTimeString('es-ES', {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </p>
          </div>

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-[#f5e642]/0 group-hover:bg-[#f5e642]/10 transition-colors" />
        </button>
      ))}
    </div>
  )
}
