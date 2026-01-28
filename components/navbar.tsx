'use client'

import { useState } from 'react'
import Link from 'next/link'
import { 
  BarChart3, 
  MessageSquare, 
  Bell, 
  Search,
  Menu,
  X,
  Home,
  TrendingUp,
  Newspaper,
  Bot
} from 'lucide-react'

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { name: 'Dashboard', href: '/', icon: <Home className="w-4 h-4" /> },
    { name: 'Stocks', href: '/stocks', icon: <BarChart3 className="w-4 h-4" /> },
    { name: 'AI Recommendations', href: '/ai-recommendations', icon: <TrendingUp className="w-4 h-4" /> },
    { name: 'News', href: '/news', icon: <Newspaper className="w-4 h-4" /> },
    { name: 'Chatbot', href: '/chatbot', icon: <Bot className="w-4 h-4" /> },
  ]

  return (
    <nav className="border-b border-gray-800 bg-black/50 backdrop-blur-xl sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-neongreen to-neonblue rounded-lg flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-neongreen to-neonblue bg-clip-text text-transparent">
              NEPSE AI
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-gray-800/50 transition-colors group"
              >
                <span className="text-neongreen group-hover:scale-110 transition-transform">
                  {item.icon}
                </span>
                <span className="font-medium">{item.name}</span>
              </Link>
            ))}
          </div>

          {/* Search and Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search stocks..."
                className="pl-10 pr-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-neongreen w-64"
              />
            </div>
            <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
              <Bell className="w-5 h-5" />
            </button>
            <button className="px-4 py-2 bg-gradient-to-r from-neongreen to-neonblue rounded-lg font-medium hover:opacity-90 transition-opacity">
              Sign In
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 hover:bg-gray-800 rounded-lg"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-800 py-4">
            <div className="space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-gray-800 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.icon}
                  <span>{item.name}</span>
                </Link>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-800">
              <input
                type="text"
                placeholder="Search stocks..."
                className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-neongreen"
              />
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
