'use client'

import { useState } from 'react'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  if (!isOpen) return null

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        onClick={onClose}
      />
      <div className="fixed left-0 top-0 h-full w-64 bg-white z-50 lg:hidden overflow-y-auto">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <span className="text-xl font-bold text-gray-900">Semantics X</span>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-600 hover:text-gray-900"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        {/* Mobile navigation content - simplified version */}
        <nav className="p-4">
          <a
            href="/dashboard/e-e-a-t-audit"
            className="block px-3 py-2 text-sm bg-blue-50 text-blue-600 font-semibold rounded-lg mb-2"
          >
            E-E-A-T Audit
          </a>
          <a
            href="/dashboard/robots-txt"
            className="block px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg mb-2"
          >
            Robots.txt Analyzer
          </a>
          {/* Add more links as needed */}
        </nav>
      </div>
    </>
  )
}

