import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Semantics X - E-E-A-T Audit Dashboard',
  description: 'Comprehensive E-E-A-T Website Analysis Tool',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

