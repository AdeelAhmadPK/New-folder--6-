'use client'

interface AuditResultsProps {
  url: string
  isAffiliate: boolean
  onNewAnalysis: () => void
}

export default function AuditResults({ url, isAffiliate, onNewAnalysis }: AuditResultsProps) {
  // Mock results data - in production, this would come from an API
  const results = {
    overallScore: 72,
    expertise: 85,
    experience: 70,
    authoritativeness: 75,
    trustworthiness: 65,
    issues: [
      { type: 'critical', message: 'Missing author bio on key pages', count: 12 },
      { type: 'warning', message: 'No clear contact information', count: 5 },
      { type: 'info', message: 'Consider adding more external citations', count: 8 },
    ],
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-1">
              Analysis Results for {url}
            </h2>
            <p className="text-sm text-gray-500">
              {isAffiliate && (
                <span className="inline-block px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs mr-2">
                  Affiliate Mode
                </span>
              )}
              Analysis completed on {new Date().toLocaleDateString()}
            </p>
          </div>
          <button
            onClick={onNewAnalysis}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
          >
            New Analysis
          </button>
        </div>

        {/* Overall Score */}
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Overall E-E-A-T Score</p>
              <p className="text-4xl font-bold text-gray-900">{results.overallScore}</p>
              <p className="text-sm text-gray-500 mt-1">out of 100</p>
            </div>
            <div className="w-24 h-24 relative">
              <svg className="w-24 h-24 transform -rotate-90">
                <circle
                  cx="48"
                  cy="48"
                  r="40"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  className="text-gray-200"
                />
                <circle
                  cx="48"
                  cy="48"
                  r="40"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={`${(results.overallScore / 100) * 251.2} 251.2`}
                  className="text-blue-600"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-gray-900">
                  {results.overallScore}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* E-E-A-T Breakdown */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <p className="text-xs text-gray-500 mb-1">Expertise</p>
            <p className="text-2xl font-bold text-gray-900">{results.expertise}</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <p className="text-xs text-gray-500 mb-1">Experience</p>
            <p className="text-2xl font-bold text-gray-900">{results.experience}</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <p className="text-xs text-gray-500 mb-1">Authoritativeness</p>
            <p className="text-2xl font-bold text-gray-900">{results.authoritativeness}</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <p className="text-xs text-gray-500 mb-1">Trustworthiness</p>
            <p className="text-2xl font-bold text-gray-900">{results.trustworthiness}</p>
          </div>
        </div>

        {/* Issues List */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Issues Found</h3>
          <div className="space-y-3">
            {results.issues.map((issue, index) => (
              <div
                key={index}
                className={`flex items-center justify-between p-4 rounded-lg border ${
                  issue.type === 'critical'
                    ? 'bg-red-50 border-red-200'
                    : issue.type === 'warning'
                    ? 'bg-yellow-50 border-yellow-200'
                    : 'bg-blue-50 border-blue-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      issue.type === 'critical'
                        ? 'bg-red-500'
                        : issue.type === 'warning'
                        ? 'bg-yellow-500'
                        : 'bg-blue-500'
                    }`}
                  />
                  <span className="text-sm font-medium text-gray-900">
                    {issue.message}
                  </span>
                </div>
                <span className="text-sm text-gray-600 font-medium">
                  {issue.count} {issue.count === 1 ? 'page' : 'pages'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

