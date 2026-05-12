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
        'bg-black/95 backdrop-blur-xl text-white p-6 flex flex-col border-r border-white/5',
        className
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 mb-10">
        <div className="relative">
          <LemonIcon size={44} />
          <div className="absolute inset-0 bg-emerald-400/20 rounded-full blur-lg" />
        </div>
        <div>
          <h1 className="font-sans text-2xl font-bold tracking-tight text-white">
            LimonScan
          </h1>
          <p className="font-mono text-xs text-emerald-400">
            AI Classification
          </p>
        </div>
      </div>

      {/* Instructions */}
      <div className="mb-10">
        <h2 className="font-sans text-sm font-semibold text-white/70 uppercase tracking-wider mb-5">
          Como funciona
        </h2>
        <div className="space-y-3">
          {[
            { icon: 'upload', step: '1', text: 'Sube imagen', desc: 'JPG, PNG o WEBP' },
            { icon: 'scan', step: '2', text: 'Analizamos', desc: 'IA procesa tu imagen' },
            { icon: 'check', step: '3', text: 'Resultado', desc: 'Obten la clasificacion' },
          ].map((item) => (
            <div
              key={item.step}
              className="group flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-emerald-500/10 border border-white/5 hover:border-emerald-500/20 transition-all cursor-default"
            >
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500/30 transition-colors">
                {item.icon === 'upload' && (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                )}
                {item.icon === 'scan' && (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 7V5a2 2 0 0 1 2-2h2" />
                    <path d="M17 3h2a2 2 0 0 1 2 2v2" />
                    <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
                    <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
                    <line x1="7" y1="12" x2="17" y2="12" />
                  </svg>
                )}
                {item.icon === 'check' && (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-emerald-400">
                    0{item.step}
                  </span>
                  <span className="font-sans text-sm font-medium text-white">{item.text}</span>
                </div>
                <p className="font-mono text-xs text-white/50 mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* History */}
      <div className="flex-1 min-h-0">
        <h2 className="font-sans text-sm font-semibold text-white/70 uppercase tracking-wider mb-4 flex items-center gap-2">
          <span className="w-1 h-4 bg-emerald-500 rounded-full" />
          Historial reciente
        </h2>
        <HistoryStrip
          items={history}
          onSelect={onSelectHistory}
          selectedId={selectedId}
          vertical
          className="-mx-2 overflow-y-auto max-h-[280px] scrollbar-thin scrollbar-thumb-white/10"
        />
      </div>

      {/* Footer */}
      <div className="mt-6 pt-4 border-t border-white/10">
        <div className="flex items-center justify-between">
          <p className="font-mono text-xs text-white/30">
            v1.0.0
          </p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-mono text-xs text-emerald-400">AI Online</span>
          </div>
        </div>
      </div>
    </aside>
  )
}
