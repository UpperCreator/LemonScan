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

      // Add to history (keep last 6)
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
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Mobile Header */}
      <header className="lg:hidden bg-[#1a3a2a] text-[#faf6e9] p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <LemonIcon size={32} />
          <div>
            <h1 className="font-serif text-xl font-bold">LimonScan</h1>
            <p className="font-mono text-[10px] text-[#faf6e9]/70">
              Clasificación inteligente
            </p>
          </div>
        </div>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 rounded-lg bg-[#2a4a3a] hover:bg-[#3a5a4a] transition-colors"
          aria-label="Menú"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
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
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar - Desktop always visible, Mobile slide-in */}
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
      <main className="flex-1 noise-texture relative overflow-hidden">
        {/* Diagonal gradient overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(135deg, rgba(26, 58, 42, 0.03) 0%, transparent 50%, rgba(245, 230, 66, 0.05) 100%)',
          }}
        />

        {/* Decorative lemon slices */}
        <div className="absolute top-10 right-10 opacity-10 pointer-events-none hidden lg:block">
          <LemonSlice size={120} />
        </div>
        <div className="absolute bottom-20 left-10 opacity-5 pointer-events-none hidden lg:block">
          <LemonSlice size={200} />
        </div>

        {/* Content */}
        <div className="relative z-10 p-6 lg:p-12 max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="font-serif text-3xl lg:text-4xl text-[#1a3a2a] font-bold mb-2 text-balance">
              Analiza tu limón
            </h2>
            <p className="font-mono text-sm text-[#4a5d52]">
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
            <div className="mt-6 flex items-center justify-center gap-3">
              <LemonSlice size={32} animate />
              <span className="font-mono text-sm text-[#1a3a2a]">
                Analizando imagen...
              </span>
            </div>
          )}

          {/* Results */}
          {result && !isAnalyzing && (
            <div className="mt-8 space-y-6">
              <ResultCard result={result} />
              <DetailsPanel result={result} />

              {/* Reset button */}
              <div className="text-center">
                <button
                  onClick={handleReset}
                  className="font-mono text-sm text-[#4a5d52] hover:text-[#1a3a2a] underline underline-offset-4 transition-colors"
                >
                  Analizar otro limón
                </button>
              </div>
            </div>
          )}

          {/* Mobile History Strip */}
          {history.length > 0 && (
            <div className="lg:hidden mt-8">
              <h3 className="font-serif text-lg text-[#1a3a2a] font-semibold mb-3">
                Historial reciente
              </h3>
              <HistoryStrip
                items={history}
                onSelect={handleSelectHistory}
                selectedId={selectedHistoryId}
                className="bg-[#1a3a2a] rounded-xl -mx-2 px-2"
              />
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
