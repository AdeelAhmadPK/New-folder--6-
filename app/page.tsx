'use client'

import { useState } from 'react'
import Sidebar from '@/components/Sidebar'
import Header from '@/components/Header'
import AuditCard from '@/components/AuditCard'
import EmptyState from '@/components/EmptyState'
import AuditResults from '@/components/AuditResults'
import MobileMenu from '@/components/MobileMenu'

export default function Dashboard() {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisComplete, setAnalysisComplete] = useState(false)
  const [analysisData, setAnalysisData] = useState<{
    url: string
    isAffiliate: boolean
  } | null>(null)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleAnalyze = async (url: string, isAffiliate: boolean) => {
    setIsAnalyzing(true)
    setAnalysisComplete(false)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setAnalysisData({ url, isAffiliate })
    setIsAnalyzing(false)
    setAnalysisComplete(true)
  }

  const handleNewAnalysis = () => {
    setAnalysisComplete(false)
    setAnalysisData(null)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Menu Toggle - only visible on mobile */}
      <button
        onClick={() => setIsMobileMenuOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-md"
      >
        <svg
          className="w-6 h-6 text-gray-700"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      {/* Sidebar - hidden on mobile */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="lg:ml-64 pt-16 lg:pt-0">
        <Header />

        <main className="p-6">
          <div className="max-w-7xl mx-auto">
            <AuditCard onAnalyze={handleAnalyze} isLoading={isAnalyzing} />

            {analysisComplete && analysisData ? (
              <AuditResults
                url={analysisData.url}
                isAffiliate={analysisData.isAffiliate}
                onNewAnalysis={handleNewAnalysis}
              />
            ) : (
              <EmptyState />
            )}
          </div>
        </main>
      </div>
    </div>
  )
}

