import type { Metadata } from 'next'
import { Inter, Cormorant_Garamond, Cinzel } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
})

const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-cinzel',
  weight: ['400', '600', '700', '900'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Sailfish Financial — Bookkeeping for Builders, Flippers & Small Developers',
  description:
    'Flat-rate monthly bookkeeping for builders, flippers, and small real estate developers in Georgia and Florida. Job costing, draw tracking, and per-project P&L — books closed by the 5th.',
  keywords: ['bookkeeping', 'construction bookkeeping', 'job costing', 'real estate investor', 'house flipper', 'home builder', 'Georgia', 'Florida', 'QuickBooks'],
  openGraph: {
    title: 'Sailfish Financial',
    description: 'Your books, handled.',
    siteName: 'Sailfish Financial',
    locale: 'en_US',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable} ${cinzel.variable}`}>
      <body>{children}</body>
    </html>
  )
}
