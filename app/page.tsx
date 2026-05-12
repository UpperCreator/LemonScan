'use client'

import { useState, useCallback } from 'react'
import { Sidebar } from '@/components/sidebar'
import { UploadZone } from '@/components/upload-zone'
import { ResultCard } from '@/components/result-card'
import { DetailsPanel } from '@/components/details-panel'
import { HistoryStrip } from '@/components/history-strip'
import { analyzeImage, generateId } from '@/lib/analysis'
import type { AnalysisResult, HistoryItem } from '@/lib/analysis'

export default function LimonScanPage() {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [selectedHistoryId, setSelectedHistoryId] = useState<string>()

  const handleImageUpload = useCallback(async (file: File, url: string) => {
    setPreviewUrl(url)
    setResult(null)
    setSelectedHistoryId(undefined)
    setIsAnalyzing(true)

    try {
      const analysisResult = await analyzeImage(file)
      setResult(analysisResult)

      const newItem: HistoryItem = {
        id: generateId(),
        imageUrl: url,
        timestamp: new Date(),
        result: analysisResult,
      }
      setHistory((prev) => [newItem, ...prev].slice(0, 6))
      setSelectedHistoryId(newItem.id)
    } finally {
      setIsAnalyzing(false)
    }
  }, [])

  const handleSelectHistory = useCallback((item: HistoryItem) => {
    setPreviewUrl(item.imageUrl)
    setResult(item.result)
    setSelectedHistoryId(item.id)
  }, [])

  const handleReset = useCallback(() => {
    setPreviewUrl(null)
    setResult(null)
    setSelectedHistoryId(undefined)
  }, [])

  return (
    <div className="min-h-screen flex bg-[#0a0a0a]">
      {/* Sidebar - Icon only */}
      <Sidebar
        history={history}
        onSelectHistory={handleSelectHistory}
        selectedId={selectedHistoryId}
        className="hidden lg:flex"
      />

      {/* Main Content */}
      <main className="flex-1 relative overflow-y-auto">
        {/* Background gradient effects */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-200px] right-[-100px] w-[600px] h-[600px] bg-emerald-500/8 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-100px] left-[-100px] w-[400px] h-[400px] bg-teal-500/5 rounded-full blur-[100px]" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 min-h-screen flex flex-col">
          {/* Header */}
          <header className="p-6 lg:p-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="lg:hidden w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-white">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                </div>
                <div>
                  <h1 className="text-2xl lg:text-3xl font-bold text-white tracking-tight">
                    LimonScan
                  </h1>
                  <p className="text-sm text-white/40 font-mono">
                    Clasificacion con IA
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-mono text-emerald-400">AI Ready</span>
                </div>
              </div>
            </div>
          </header>

          {/* Main Area */}
          <div className="flex-1 px-6 lg:px-10 pb-10">
            {/* Title Section */}
            <div className="mb-10 max-w-2xl">
              <h2 className="text-4xl lg:text-6xl font-bold text-white mb-4 leading-tight">
                Analiza la calidad
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">
                  de tus limones
                </span>
              </h2>
              <p className="text-lg text-white/50">
                Sube una imagen y obtendras un analisis instantaneo con IA
              </p>
            </div>

            {/* Upload Zone */}
            <div className="mb-10">
              <UploadZone
                onImageUpload={handleImageUpload}
                isAnalyzing={isAnalyzing}
                previewUrl={previewUrl}
              />
            </div>

            {/* Analyzing State */}
            {isAnalyzing && (
              <div className="flex items-center gap-4 p-6 rounded-2xl bg-white/5 border border-white/10 max-w-md animate-pulse">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                  <svg className="w-6 h-6 text-emerald-400 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                  </svg>
                </div>
                <div>
                  <p className="text-white font-medium">Analizando imagen...</p>
                  <p className="text-sm text-white/40 font-mono">Procesando con inteligencia artificial</p>
                </div>
              </div>
            )}

            {/* Results */}
            {result && !isAnalyzing && (
              <div className="space-y-8 animate-slide-up">
                {/* Results Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <ResultCard result={result} imageUrl={previewUrl} />
                  <DetailsPanel result={result} />
                </div>

                {/* Reset Button */}
                <div>
                  <button
                    onClick={handleReset}
                    className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-all hover:border-emerald-500/30"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
                      <path d="M21 3v5h-5" />
                      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
                      <path d="M8 16H3v5" />
                    </svg>
                    <span>Analizar otra imagen</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* History Strip */}
          {history.length > 0 && (
            <div className="border-t border-white/5 p-6 lg:px-10 bg-black/40 backdrop-blur-xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-1 h-5 rounded-full bg-emerald-500" />
                <h3 className="text-sm font-semibold text-white/70 uppercase tracking-wider">
                  Historial reciente
                </h3>
              </div>
              <HistoryStrip
                items={history}
                onSelect={handleSelectHistory}
                selectedId={selectedHistoryId}
              />
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
