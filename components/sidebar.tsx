'use client'

import { cn } from '@/lib/utils'
import { LemonIcon } from './lemon-slice'
import { HistoryStrip } from './history-strip'
import type { HistoryItem } from '@/lib/analysis'

interface SidebarProps {
  history: HistoryItem[]
  onSelectHistory: (item: HistoryItem) => void
  selectedId?: string
  className?: string
}

export function Sidebar({ history, onSelectHistory, selectedId, className }: SidebarProps) {
  return (
    <aside
      className={cn(
        'bg-[#1a3a2a] text-[#faf6e9] p-6 flex flex-col',
        className
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 mb-8">
        <LemonIcon size={40} />
        <div>
          <h1 className="font-serif text-2xl font-bold tracking-tight">
            LimonScan
          </h1>
          <p className="font-mono text-xs text-[#faf6e9]/70">
            Clasificación inteligente de madurez
          </p>
        </div>
      </div>

      {/* Instructions */}
      <div className="mb-8 space-y-4">
        <h2 className="font-serif text-lg font-semibold mb-4">
          ¿Cómo funciona?
        </h2>
        <div className="space-y-3">
          {[
            { icon: '📷', step: '1', text: 'Sube imagen' },
            { icon: '🔍', step: '2', text: 'Analizamos' },
            { icon: '✅', step: '3', text: 'Resultado' },
          ].map((item) => (
            <div
              key={item.step}
              className="flex items-center gap-3 p-3 rounded-lg bg-[#2a4a3a]"
            >
              <span className="text-xl">{item.icon}</span>
              <div>
                <span className="font-mono text-xs text-[#f5e642]">
                  Paso {item.step}
                </span>
                <p className="font-serif text-sm">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* History */}
      <div className="flex-1 min-h-0">
        <h2 className="font-serif text-lg font-semibold mb-4">
          Historial reciente
        </h2>
        <HistoryStrip
          items={history}
          onSelect={onSelectHistory}
          selectedId={selectedId}
          vertical
          className="-mx-2 overflow-y-auto max-h-[300px]"
        />
      </div>

      {/* Footer */}
      <div className="mt-6 pt-4 border-t border-[#2a4a3a]">
        <p className="font-mono text-xs text-[#faf6e9]/50 text-center">
          Simulación con IA • v0.1.0
        </p>
      </div>
    </aside>
  )
}
