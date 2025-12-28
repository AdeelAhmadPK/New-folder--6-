'use client'

import { useState } from 'react'

interface AuditCardProps {
  onAnalyze: (url: string, isAffiliate: boolean) => void
  isLoading?: boolean
}

export default function AuditCard({ onAnalyze, isLoading = false }: AuditCardProps) {
  const [url, setUrl] = useState('')
  const [isAffiliate, setIsAffiliate] = useState(false)
  const [isValid, setIsValid] = useState(false)

  const validateUrl = (input: string) => {
    // Basic URL validation - accepts domain names with or without protocol
    const urlPattern = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/
    const isValid = urlPattern.test(input.trim())
    setIsValid(isValid)
    return isValid
  }

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setUrl(value)
    validateUrl(value)
  }

  const handleAnalyze = () => {
    if (isValid && !isLoading) {
      onAnalyze(url.trim(), isAffiliate)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && isValid && !isLoading) {
      handleAnalyze()
    }
  }

  return (
    <div className="bg-gradient-to-r from-blue-500 via-blue-600 to-purple-600 rounded-xl shadow-lg p-8 mb-6">
      <div className="flex items-start justify-between gap-6">
        <div className="flex items-start gap-4 flex-1">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center flex-shrink-0">
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-white mb-1">
              E-E-A-T Technical Audit
            </h2>
            <p className="text-blue-100 text-sm">
              Comprehensive E-E-A-T Website Analysis Tool
            </p>
          </div>
        </div>

        <div className="flex-1 max-w-md">
          <div className="bg-white rounded-lg p-4 mb-4">
            <input
              type="text"
              value={url}
              onChange={handleUrlChange}
              onKeyPress={handleKeyPress}
              placeholder="Enter website URL (e.g., example.com)"
              disabled={isLoading}
              className="w-full text-gray-900 placeholder-gray-400 focus:outline-none text-sm"
            />
          </div>

          <div className="flex items-center justify-between mb-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isAffiliate}
                onChange={(e) => setIsAffiliate(e.target.checked)}
                disabled={isLoading}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="text-white text-sm font-medium">
                Affiliate Site Mode
              </span>
            </label>

            <button
              onClick={handleAnalyze}
              disabled={!isValid || isLoading}
              className={`px-6 py-2.5 rounded-lg font-semibold text-sm transition-all ${
                isValid && !isLoading
                  ? 'bg-white text-blue-600 hover:bg-blue-50 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
                  : 'bg-white/50 text-gray-400 cursor-not-allowed'
              }`}
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <svg
                    className="animate-spin h-4 w-4"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Analyzing...
                </span>
              ) : (
                'Analyze Website'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

