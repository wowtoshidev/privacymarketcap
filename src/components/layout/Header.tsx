'use client'

import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-background-secondary border-b border-background-tertiary">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-accent-green rounded-full flex items-center justify-center">
              <span className="text-background-primary font-bold text-xl">◈</span>
            </div>
            <span className="text-xl font-bold text-text-primary">
              privacymarketcap.com
            </span>
          </Link>

          {/* Navigation */}
          <div className="flex items-center space-x-6">
            <Link
              href="/"
              className="text-text-primary hover:text-accent-green transition-colors"
            >
              Home
            </Link>
            <Link
              href="/news"
              className="text-text-primary hover:text-accent-green transition-colors"
            >
              News
            </Link>
            <Link
              href="/listing"
              className="text-accent-green hover:underline transition-colors font-medium"
            >
              List Your Coin
            </Link>
            <span className="text-text-tertiary cursor-not-allowed">NFTs</span>
            <span className="text-text-tertiary cursor-not-allowed">Portfolio</span>
            <span className="text-text-tertiary cursor-not-allowed">Watchlist</span>
          </div>
        </div>
      </nav>
    </header>
  )
}
