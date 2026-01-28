'use client'

import { useEffect, useState } from 'react'
import { TrendingUp, TrendingDown, Clock, RefreshCw } from 'lucide-react'

export function MarketStatus() {
  const [isMarketOpen, setIsMarketOpen] = useState(false)
  const [lastUpdated, setLastUpdated] = useState<string>('')
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const updateStatus = () => {
      const now = new Date()
      const nepaliTime = now.getUTCHours() + 5 + 45/60 // Nepal is UTC+5:45
      const isOpen = nepaliTime >= 10 && nepaliTime < 15 // Market hours: 10 AM - 3 PM NPT
      
      setIsMarketOpen(isOpen)
      setLastUpdated(now.toLocaleTimeString())
    }

    updateStatus()
    const interval = setInterval(updateStatus, 60000) // Update every minute
    return () => clearInterval(interval)
  }, [])

  const handleRefresh = () => {
    setIsLoading(true)
    // Trigger data refresh
    setTimeout(() => setIsLoading(false), 1000)
  }

  return (
    <div className="bg-gradient-to-r from-gray-900 to-black border-b border-gray-800">
      <div className="container mx-auto px-4 py-2">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              {isMarketOpen ? (
                <>
                  <div className="w-2 h-2 bg-neongreen rounded-full animate-pulse" />
                  <span className="font-medium text-neongreen">MARKET LIVE</span>
                  <TrendingUp className="w-4 h-4 text-neongreen" />
                </>
              ) : (
                <>
                  <div className="w-2 h-2 bg-gray-500 rounded-full" />
                  <span className="font-medium text-gray-400">MARKET CLOSED</span>
                  <TrendingDown className="w-4 h-4 text-gray-400" />
                </>
              )}
            </div>
            
            <div className="hidden md:flex items-center space-x-2 text-sm text-gray-400">
              <Clock className="w-4 h-4" />
              <span>Nepal Time: {new Date().toLocaleTimeString('en-US', { 
                timeZone: 'Asia/Kathmandu',
                hour: '2-digit',
                minute: '2-digit'
              })}</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-sm text-gray-400">
              Last updated: {lastUpdated}
            </div>
            <button
              onClick={handleRefresh}
              disabled={isLoading}
              className="flex items-center space-x-2 px-3 py-1 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors disabled:opacity-50"
            >
              <RefreshCw className={w-4 h-4 } />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
