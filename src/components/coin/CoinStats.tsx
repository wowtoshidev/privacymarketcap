'use client'

import { formatUSD, formatNumber, formatTimestamp } from '@/lib/utils/format'
import type { CoinWithPrice } from '@/types/coin'

interface CoinStatsProps {
  coin: CoinWithPrice
}

export default function CoinStats({ coin }: CoinStatsProps) {
  const stats = [
    {
      label: 'Market Cap',
      value: formatUSD(coin.market_cap_usd),
      description: 'Total market value',
    },
    {
      label: 'Volume (24h)',
      value: formatUSD(coin.volume_24h_usd),
      description: 'Trading volume in last 24 hours',
    },
    {
      label: 'Circulating Supply',
      value: `${formatNumber(coin.circulating_supply, 0)} ${coin.symbol}`,
      description: 'Current circulating supply',
    },
    {
      label: 'Last Updated',
      value: coin.snapshot_at ? formatTimestamp(coin.snapshot_at) : 'N/A',
      description: 'Latest price update time',
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Statistics Grid */}
      <div className="bg-background-secondary rounded-xl border border-background-tertiary p-6">
        <h2 className="text-xl font-bold text-text-primary mb-4">Statistics</h2>
        <div className="space-y-4">
          {stats.map((stat, index) => (
            <div key={index} className="flex justify-between items-start py-3 border-b border-background-tertiary last:border-0">
              <div>
                <div className="text-text-secondary text-sm">{stat.label}</div>
                <div className="text-xs text-text-tertiary mt-1">{stat.description}</div>
              </div>
              <div className="text-text-primary font-semibold font-mono text-right">
                {stat.value}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* About / Links */}
      <div className="bg-background-secondary rounded-xl border border-background-tertiary p-6">
        <h2 className="text-xl font-bold text-text-primary mb-4">About {coin.name}</h2>

        <p className="text-text-secondary mb-6 leading-relaxed">
          {coin.description ||
            `${coin.name} is a privacy-focused cryptocurrency that emphasizes anonymity and decentralization.`}
        </p>

        <div className="space-y-3">
          {coin.website_url && (
            <a
              href={coin.website_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 bg-background-tertiary rounded-lg hover:bg-background-tertiary/70 transition-colors group"
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-accent-greenGlow rounded-full flex items-center justify-center">
                  <svg
                    className="w-4 h-4 text-accent-green"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                    />
                  </svg>
                </div>
                <div>
                  <div className="text-text-primary font-medium">Official Website</div>
                  <div className="text-xs text-text-tertiary">
                    {coin.website_url.replace('https://', '').replace('http://', '')}
                  </div>
                </div>
              </div>
              <svg
                className="w-5 h-5 text-text-tertiary group-hover:text-accent-green transition-colors"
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

          {coin.explorer_url && (
            <a
              href={coin.explorer_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 bg-background-tertiary rounded-lg hover:bg-background-tertiary/70 transition-colors group"
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-accent-greenGlow rounded-full flex items-center justify-center">
                  <svg
                    className="w-4 h-4 text-accent-green"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
                <div>
                  <div className="text-text-primary font-medium">Block Explorer</div>
                  <div className="text-xs text-text-tertiary">View blockchain transactions</div>
                </div>
              </div>
              <svg
                className="w-5 h-5 text-text-tertiary group-hover:text-accent-green transition-colors"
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
    </div>
  )
}
