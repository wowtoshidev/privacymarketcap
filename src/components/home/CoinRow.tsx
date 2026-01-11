'use client'

import Link from 'next/link'
import Image from 'next/image'
import {
  formatPrice,
  formatPercentage,
  formatUSD,
  formatNumber,
  getPercentageColor,
} from '@/lib/utils/format'
import MiniChart from './MiniChart'
import type { CoinWithPrice } from '@/types/coin'

interface CoinRowProps {
  coin: CoinWithPrice
}

export default function CoinRow({ coin }: CoinRowProps) {
  return (
    <tr className="border-t border-background-tertiary hover:bg-background-tertiary/50 transition-colors">
      <td className="px-4 py-4 text-text-secondary font-medium">{coin.rank}</td>

      <td className="px-4 py-4">
        <Link
          href={`/coin/${coin.slug}`}
          className="flex items-center space-x-3 hover:text-accent-green transition-colors"
        >
          {coin.icon_url ? (
            <Image
              src={coin.icon_url}
              alt={`${coin.name} logo`}
              width={32}
              height={32}
              className="rounded-full"
            />
          ) : (
            <div className="w-8 h-8 bg-accent-green rounded-full flex items-center justify-center text-sm">
              {coin.symbol[0]}
            </div>
          )}
          <div>
            <div className="font-semibold text-text-primary">{coin.name}</div>
            <div className="text-xs text-text-secondary">{coin.symbol}</div>
          </div>
        </Link>
      </td>

      <td className="px-4 py-4 text-right font-mono font-semibold text-text-primary">
        {formatPrice(coin.price_usd)}
      </td>

      <td className="px-4 py-4 text-right">
        <span className={`font-semibold ${getPercentageColor(coin.price_change_24h)}`}>
          {formatPercentage(coin.price_change_24h)}
        </span>
      </td>

      <td className="px-4 py-4 text-right">
        <span className={`font-semibold ${getPercentageColor(coin.price_change_7d)}`}>
          {formatPercentage(coin.price_change_7d)}
        </span>
      </td>

      <td className="px-4 py-4 text-right font-mono text-text-primary">
        {formatUSD(coin.market_cap_usd)}
      </td>

      <td className="px-4 py-4 text-right font-mono text-text-primary">
        {formatUSD(coin.volume_24h_usd)}
      </td>

      <td className="px-4 py-4 text-right text-text-secondary">
        {formatNumber(coin.circulating_supply, 0)} {coin.symbol}
      </td>

      <td className="px-4 py-4">
        <div className="flex justify-center">
          <MiniChart data={coin.sparkline_data || []} />
        </div>
      </td>
    </tr>
  )
}
