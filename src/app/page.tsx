'use client'

import { useEffect, useState } from 'react'
import FeaturedCoin from '@/components/home/FeaturedCoin'
import CoinTable from '@/components/home/CoinTable'
import NewsSection from '@/components/home/NewsSection'
import type { CoinWithPrice } from '@/types/coin'

export default function Home() {
  const [coins, setCoins] = useState<CoinWithPrice[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchCoins() {
      try {
        const response = await fetch('/api/coins')
        const data = await response.json()

        if (data.success) {
          setCoins(data.coins)
        } else {
          setError(data.error || 'Failed to fetch coins')
        }
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchCoins()

    // Refresh data every 5 minutes
    const interval = setInterval(fetchCoins, 5 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  const featuredCoin = coins.find((coin) => coin.is_featured)

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center text-text-secondary py-12">
          <div className="animate-pulse">
            <div className="h-8 bg-background-secondary rounded w-64 mx-auto mb-4"></div>
            <div className="h-4 bg-background-secondary rounded w-48 mx-auto"></div>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center text-error py-12">
          <p className="text-xl font-bold mb-2">Error loading data</p>
          <p className="text-text-secondary">{error}</p>
          <p className="text-sm text-text-tertiary mt-4">
            Make sure you&apos;ve set up Supabase and run the database migrations.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Featured Coin Section */}
      {featuredCoin && <FeaturedCoin coin={featuredCoin} />}

      {/* Main Coin Table */}
      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-6">Privacy Coins</h2>
        <CoinTable coins={coins} />
      </div>

      {/* News Section */}
      <NewsSection />
    </div>
  )
}
