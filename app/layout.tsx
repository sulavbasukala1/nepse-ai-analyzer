import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Navbar } from '@/components/navbar'
import { MarketStatus } from '@/components/market-status'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'NEPSE AI Analyzer - Smart Stock Analysis',
  description: 'AI-powered Nepal Stock Exchange analysis and recommendations',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={\ bg-gradient-to-br from-gray-900 to-black text-white}>
        <ThemeProvider attribute="class" defaultTheme="dark">
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <MarketStatus />
            <main className="flex-1 p-4 md:p-6">
              {children}
            </main>
            <footer className="border-t border-gray-800 p-4 text-center text-gray-400">
              <p>© 2024 NEPSE AI Analyzer. Data from ShareSansar. Not financial advice.</p>
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
