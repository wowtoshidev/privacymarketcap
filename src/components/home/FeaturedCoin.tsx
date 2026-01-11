'use client'

import Link from 'next/link'
import Image from 'next/image'
import { formatPrice, formatPercentage, getPercentageColor } from '@/lib/utils/format'
import type { CoinWithPrice } from '@/types/coin'

interface FeaturedCoinProps {
  coin: CoinWithPrice
}

export default function FeaturedCoin({ coin }: FeaturedCoinProps) {
  const priceChangeColor = getPercentageColor(coin.price_change_24h)
  const priceChangeText = formatPercentage(coin.price_change_24h)
  const isPositive = (coin.price_change_24h ?? 0) >= 0

  return (
    <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-background-secondary to-background-tertiary border border-accent-green/20 p-8 mb-8">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 opacity-5">
        {coin.icon_url && (
          <Image
            src={coin.icon_url}
            alt={`${coin.name} background`}
            width={256}
            height={256}
            className="object-contain"
          />
        )}
      </div>

      <div className="relative z-10">
        <div className="flex items-start justify-between">
          {/* Left side - Coin info */}
          <div className="flex items-center space-x-4">
            {coin.icon_url ? (
              <Image
                src={coin.icon_url}
                alt={`${coin.name} logo`}
                width={64}
                height={64}
                className="rounded-full"
              />
            ) : (
              <div className="w-16 h-16 bg-accent-green rounded-full flex items-center justify-center text-3xl">
                {coin.symbol[0]}
              </div>
            )}
            <div>
              <div className="flex items-center space-x-3">
                <h2 className="text-3xl font-bold text-text-primary">{coin.name}</h2>
                <span className="px-3 py-1 bg-accent-greenGlow text-accent-green text-sm font-medium rounded-full">
                  #{coin.rank}
                </span>
              </div>
              <p className="text-text-secondary mt-1">{coin.symbol}</p>
            </div>
          </div>

          {/* Right side - Price */}
          <div className="text-right">
            <div className="text-4xl font-bold text-text-primary">
              {formatPrice(coin.price_usd)}
            </div>
            <div className={`flex items-center justify-end space-x-2 mt-2 ${priceChangeColor}`}>
              <span className="text-2xl">{isPositive ? '↑' : '↓'}</span>
              <span className="text-xl font-semibold">{priceChangeText}</span>
              <span className="text-text-secondary text-sm">24h</span>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-text-secondary mt-6 mb-6 max-w-3xl">
          {coin.description ||
            'A privacy-focused cryptocurrency that emphasizes anonymity and decentralization.'}
        </p>

        {/* Action button */}
        <Link
          href={`/coin/${coin.slug}`}
          className="inline-flex items-center px-6 py-3 bg-accent-green text-background-primary font-semibold rounded-lg hover:bg-accent-greenDark transition-colors"
        >
          View Details
          <svg
            className="ml-2 w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </Link>
      </div>
    </div>
  )
}
