'use client'

import { useState } from 'react'

interface NavSection {
  title: string
  items: NavItem[]
}

interface NavItem {
  label: string
  href: string
  icon?: string
  active?: boolean
}

const navigation: NavSection[] = [
  {
    title: 'Technical SEO',
    items: [
      { label: 'E-E-A-T Audit', href: '/dashboard/e-e-a-t-audit', active: true },
      { label: 'Robots.txt Analyzer', href: '/dashboard/robots-txt' },
      { label: 'Crawl Optimization', href: '/dashboard/crawl' },
      { label: 'Speed Optimization', href: '/dashboard/speed' },
      { label: 'GSC Audit', href: '/dashboard/gsc' },
      { label: 'Bing Webmaster', href: '/dashboard/bing' },
      { label: 'Screaming Frog', href: '/dashboard/screaming-frog' },
      { label: 'Backlinks Audit', href: '/dashboard/backlinks-audit' },
    ],
  },
  {
    title: 'On Page SEO',
    items: [
      { label: 'On Page Audit', href: '/dashboard/on-page' },
    ],
  },
  {
    title: 'Off Page SEO',
    items: [
      { label: 'AI Backlink Generator', href: '/dashboard/backlink-generator' },
      { label: 'Backlink Directory', href: '/dashboard/backlink-directory' },
      { label: 'CSV Generator', href: '/dashboard/csv-generator' },
    ],
  },
  {
    title: 'Keyword Research',
    items: [
      { label: 'Suggest Keywords', href: '/dashboard/keywords' },
    ],
  },
  {
    title: 'Semantic SEO',
    items: [
      { label: 'Encyclopedia', href: '/dashboard/encyclopedia' },
      { label: 'Topical Map', href: '/dashboard/topical-map' },
    ],
  },
  {
    title: 'Content Creation',
    items: [
      { label: 'Outline Creator', href: '/dashboard/outline' },
      { label: 'Entities Extractor', href: '/dashboard/entities' },
      { label: 'N-Grams Extractor', href: '/dashboard/n-grams' },
      { label: 'NLP Extractor', href: '/dashboard/nlp' },
      { label: 'Grammar Generator', href: '/dashboard/grammar' },
      { label: 'Unique N-Grams', href: '/dashboard/unique-n-grams' },
      { label: 'Content Optimization', href: '/dashboard/content-optimization' },
    ],
  },
  {
    title: 'SEO Tools',
    items: [
      { label: 'SEO Tools', href: '/dashboard/seo-tools' },
    ],
  },
  {
    title: 'Schema SEO',
    items: [
      { label: 'Schema SEO', href: '/dashboard/schema' },
      { label: 'Schema Checker', href: '/dashboard/schema-checker' },
    ],
  },
  {
    title: 'GEO SEO',
    items: [
      { label: 'Encyclopedia', href: '/dashboard/geo-encyclopedia' },
      { label: 'LLMs.txt Creator', href: '/dashboard/llms-txt' },
    ],
  },
  {
    title: 'YouTube',
    items: [
      { label: 'YouTube Checklist', href: '/dashboard/youtube-checklist' },
      { label: 'YouTube SEO Checker', href: '/dashboard/youtube-seo' },
    ],
  },
  {
    title: 'Upwork',
    items: [
      { label: 'Upwork Checklist', href: '/dashboard/upwork-checklist' },
      { label: 'Encyclopedia', href: '/dashboard/upwork-encyclopedia' },
    ],
  },
]

export default function Sidebar() {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(['Technical SEO'])
  )

  const toggleSection = (title: string) => {
    const newExpanded = new Set(expandedSections)
    if (newExpanded.has(title)) {
      newExpanded.delete(title)
    } else {
      newExpanded.add(title)
    }
    setExpandedSections(newExpanded)
  }

  return (
    <aside className="hidden lg:block fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 overflow-y-auto z-30">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">S</span>
          </div>
          <span className="text-xl font-bold text-gray-900">Semantics X</span>
        </div>
      </div>

      <nav className="p-4">
        {navigation.map((section) => (
          <div key={section.title} className="mb-6">
            <button
              onClick={() => toggleSection(section.title)}
              className="w-full flex items-center justify-between text-sm font-semibold text-gray-700 mb-2 px-2 py-1 hover:text-gray-900 transition-colors"
            >
              <span>{section.title}</span>
              <svg
                className={`w-4 h-4 transition-transform ${
                  expandedSections.has(section.title) ? 'rotate-90' : ''
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>

            {expandedSections.has(section.title) && (
              <ul className="space-y-1">
                {section.items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className={`relative flex items-center px-3 py-2 text-sm rounded-lg transition-colors ${
                        item.active
                          ? 'sidebar-link-active'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </nav>
    </aside>
  )
}

