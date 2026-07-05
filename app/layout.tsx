import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AXON — AI Automation Agency',
  description: 'AXON builds bespoke AI automation systems for UK businesses. From lead automation to full workflow transformation.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}