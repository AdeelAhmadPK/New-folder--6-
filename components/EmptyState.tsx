export default function EmptyState() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-16">
      <div className="flex flex-col items-center justify-center text-center">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
          <svg
            className="w-10 h-10 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 002 2h2.945M3.055 11H2.055M3.055 11a9 9 0 0117.89 0M21.945 13H19a2 2 0 00-2-2v-1a2 2 0 00-2-2h-2.945M21.945 13h1M21.945 13a9 9 0 01-17.89 0M12 8v4m0 4h.01"
            />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Enter a URL to Begin Analysis
        </h3>
        <p className="text-gray-500 text-sm max-w-md">
          Start by entering a website URL above to perform a comprehensive E-E-A-T technical audit.
        </p>
      </div>
    </div>
  )
}

