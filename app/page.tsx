'use client'

import { useState, useCallback } from 'react'
import { Sidebar } from '@/components/sidebar'
import { UploadZone } from '@/components/upload-zone'
import { ResultCard } from '@/components/result-card'
import { DetailsPanel } from '@/components/details-panel'
import { HistoryStrip } from '@/components/history-strip'
import { LemonSlice, LemonIcon } from '@/components/lemon-slice'
import { analyzeImage, generateId } from '@/lib/analysis'
import type { AnalysisResult, HistoryItem } from '@/lib/analysis'

export default function LimonScanPage() {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [selectedHistoryId, setSelectedHistoryId] = useState<string>()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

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
    setIsMobileMenuOpen(false)
  }, [])

  const handleReset = useCallback(() => {
    setPreviewUrl(null)
    setResult(null)
    setSelectedHistoryId(undefined)
  }, [])

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-background">
      {/* Mobile Header - Netflix Style */}
      <header className="lg:hidden bg-gradient-to-b from-black/90 to-transparent fixed top-0 left-0 right-0 z-50 p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <LemonIcon size={36} />
          <div>
            <h1 className="font-sans text-xl font-bold text-white tracking-tight">
              LimonScan
            </h1>
            <p className="font-mono text-[10px] text-emerald-400">
              AI Classification
            </p>
          </div>
        </div>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors backdrop-blur-sm"
          aria-label="Menu"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="text-white"
          >
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/80 backdrop-blur-sm z-40"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar - Netflix Style */}
      <div
        className={`
          fixed lg:relative inset-y-0 left-0 z-50
          w-72 lg:w-72
          transform transition-transform duration-300 lg:transform-none
          ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <Sidebar
          history={history}
          onSelectHistory={handleSelectHistory}
          selectedId={selectedHistoryId}
          className="h-full"
        />
      </div>

      {/* Main Content */}
      <main className="flex-1 relative overflow-hidden pt-20 lg:pt-0">
        {/* Background gradient effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-teal-500/5 rounded-full blur-3xl" />
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 right-20 opacity-5 pointer-events-none hidden lg:block">
          <LemonSlice size={200} />
        </div>

        {/* Content */}
        <div className="relative z-10 p-6 lg:p-12 max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-xs text-emerald-400">AI Powered</span>
            </div>
            <h2 className="font-sans text-4xl lg:text-5xl text-white font-bold mb-3 tracking-tight text-balance">
              Analiza tu limon
            </h2>
            <p className="font-mono text-sm text-neutral-400">
              Sube una imagen para conocer su nivel de madurez
            </p>
          </div>

          {/* Upload Zone */}
          <UploadZone
            onImageUpload={handleImageUpload}
            isAnalyzing={isAnalyzing}
            previewUrl={previewUrl}
          />

          {/* Analyzing indicator */}
          {isAnalyzing && (
            <div className="mt-8 flex items-center justify-center gap-4">
              <div className="relative">
                <LemonSlice size={40} animate />
                <div className="absolute inset-0 bg-emerald-400/20 rounded-full blur-xl animate-pulse" />
              </div>
              <div className="flex flex-col">
                <span className="font-sans text-sm text-white font-medium">
                  Analizando imagen...
                </span>
                <span className="font-mono text-xs text-neutral-500">
                  Procesando con IA
                </span>
              </div>
            </div>
          )}

          {/* Results */}
          {result && !isAnalyzing && (
            <div className="mt-10 space-y-6">
              <ResultCard result={result} />
              <DetailsPanel result={result} />

              {/* Reset button */}
              <div className="text-center pt-4">
                <button
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 font-sans text-sm text-white transition-all hover:scale-105"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
                    <path d="M21 3v5h-5" />
                    <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
                    <path d="M8 16H3v5" />
                  </svg>
                  Analizar otro limon
                </button>
              </div>
            </div>
          )}

          {/* Mobile History Strip */}
          {history.length > 0 && (
            <div className="lg:hidden mt-10">
              <h3 className="font-sans text-lg text-white font-semibold mb-4 flex items-center gap-2">
                <span className="w-1 h-5 bg-emerald-500 rounded-full" />
                Historial reciente
              </h3>
              <HistoryStrip
                items={history}
                onSelect={handleSelectHistory}
                selectedId={selectedHistoryId}
                className="bg-neutral-900/50 rounded-xl border border-white/5 -mx-2 px-2"
              />
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
