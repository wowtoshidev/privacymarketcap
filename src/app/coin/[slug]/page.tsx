'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import CoinHeader from '@/components/coin/CoinHeader'
import PriceChart from '@/components/coin/PriceChart'
import CoinStats from '@/components/coin/CoinStats'
import type { CoinWithPrice } from '@/types/coin'

export default function CoinPage() {
  const params = useParams()
  const slug = params?.slug as string

  const [coin, setCoin] = useState<CoinWithPrice | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchCoin() {
      try {
        const response = await fetch('/api/coins')
        const data = await response.json()

        if (data.success) {
          const foundCoin = data.coins.find((c: CoinWithPrice) => c.slug === slug)
          if (foundCoin) {
            setCoin(foundCoin)
          } else {
            setError('Coin not found')
          }
        } else {
          setError(data.error || 'Failed to fetch coin data')
        }
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchCoin()
  }, [slug])

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-6">
          <div className="h-32 bg-background-secondary rounded-xl"></div>
          <div className="h-96 bg-background-secondary rounded-xl"></div>
          <div className="h-48 bg-background-secondary rounded-xl"></div>
        </div>
      </div>
    )
  }

  if (error || !coin) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center text-error py-12">
          <p className="text-xl font-bold mb-2">{error || 'Coin not found'}</p>
          <Link href="/" className="text-accent-green hover:underline">
            ← Back to homepage
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back button */}
      <Link
        href="/"
        className="inline-flex items-center text-text-secondary hover:text-accent-green transition-colors mb-6"
      >
        <svg
          className="w-4 h-4 mr-2"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
        Back to all coins
      </Link>

      {/* Coin Header */}
      <CoinHeader coin={coin} />

      {/* Price Chart */}
      <div className="mt-8">
        <PriceChart coinSlug={coin.slug} />
      </div>

      {/* Statistics */}
      <div className="mt-8">
        <CoinStats coin={coin} />
      </div>
    </div>
  )
}
