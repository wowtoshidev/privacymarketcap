'use client'

import Image from 'next/image'
import { formatPrice, formatPercentage, getPercentageColor } from '@/lib/utils/format'
import type { CoinWithPrice } from '@/types/coin'

interface CoinHeaderProps {
  coin: CoinWithPrice
}

export default function CoinHeader({ coin }: CoinHeaderProps) {
  const priceChangeColor = getPercentageColor(coin.price_change_24h)
  const isPositive = (coin.price_change_24h ?? 0) >= 0

  return (
    <div className="bg-background-secondary rounded-xl border border-background-tertiary p-6">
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
              <h1 className="text-3xl font-bold text-text-primary">{coin.name}</h1>
              <span className="px-3 py-1 bg-background-tertiary text-text-secondary text-sm font-medium rounded-full">
                {coin.symbol}
              </span>
              <span className="px-3 py-1 bg-accent-greenGlow text-accent-green text-sm font-medium rounded-full">
                Rank #{coin.rank}
              </span>
            </div>
            {coin.website_url && (
              <a
                href={coin.website_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-accent-green hover:underline mt-2 inline-flex items-center"
              >
                {coin.website_url.replace('https://', '').replace('http://', '')}
                <svg
                  className="w-3 h-3 ml-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </a>
            )}
          </div>
        </div>

        {/* Right side - Price */}
        <div className="text-right">
          <div className="text-5xl font-bold text-text-primary">
            {formatPrice(coin.price_usd)}
          </div>
          <div className={`flex items-center justify-end space-x-2 mt-3 ${priceChangeColor}`}>
            <span className="text-2xl">{isPositive ? '↑' : '↓'}</span>
            <span className="text-xl font-semibold">{formatPercentage(coin.price_change_24h)}</span>
            <span className="text-text-secondary text-sm">(24h)</span>
          </div>
        </div>
      </div>
    </div>
  )
}
