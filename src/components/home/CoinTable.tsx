'use client'

import { useState } from 'react'
import CoinRow from './CoinRow'
import type { CoinWithPrice } from '@/types/coin'

interface CoinTableProps {
  coins: CoinWithPrice[]
}

type SortField = 'rank' | 'name' | 'price' | 'change24h' | 'change7d' | 'marketCap' | 'volume'
type SortDirection = 'asc' | 'desc'

export default function CoinTable({ coins }: CoinTableProps) {
  const [sortField, setSortField] = useState<SortField>('rank')
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc')

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      // Toggle direction if clicking same field
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      // Default to ascending for new field
      setSortField(field)
      setSortDirection('asc')
    }
  }

  const sortedCoins = [...coins].sort((a, b) => {
    let aVal: number = 0
    let bVal: number = 0

    switch (sortField) {
      case 'rank':
        aVal = a.rank
        bVal = b.rank
        break
      case 'name':
        return sortDirection === 'asc'
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name)
      case 'price':
        aVal = a.price_usd ?? 0
        bVal = b.price_usd ?? 0
        break
      case 'change24h':
        aVal = a.price_change_24h ?? 0
        bVal = b.price_change_24h ?? 0
        break
      case 'change7d':
        aVal = a.price_change_7d ?? 0
        bVal = b.price_change_7d ?? 0
        break
      case 'marketCap':
        aVal = a.market_cap_usd ?? 0
        bVal = b.market_cap_usd ?? 0
        break
      case 'volume':
        aVal = a.volume_24h_usd ?? 0
        bVal = b.volume_24h_usd ?? 0
        break
    }

    return sortDirection === 'asc' ? aVal - bVal : bVal - aVal
  })

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null

    return (
      <span className="ml-1 text-accent-green">
        {sortDirection === 'asc' ? '↑' : '↓'}
      </span>
    )
  }

  return (
    <div className="bg-background-secondary rounded-xl border border-background-tertiary overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-background-tertiary">
            <tr className="text-text-secondary text-sm">
              <th
                className="px-4 py-3 text-left font-semibold cursor-pointer hover:text-text-primary transition-colors"
                onClick={() => handleSort('rank')}
              >
                #<SortIcon field="rank" />
              </th>
              <th
                className="px-4 py-3 text-left font-semibold cursor-pointer hover:text-text-primary transition-colors"
                onClick={() => handleSort('name')}
              >
                Name
                <SortIcon field="name" />
              </th>
              <th
                className="px-4 py-3 text-right font-semibold cursor-pointer hover:text-text-primary transition-colors"
                onClick={() => handleSort('price')}
              >
                Price
                <SortIcon field="price" />
              </th>
              <th
                className="px-4 py-3 text-right font-semibold cursor-pointer hover:text-text-primary transition-colors"
                onClick={() => handleSort('change24h')}
              >
                24h %<SortIcon field="change24h" />
              </th>
              <th
                className="px-4 py-3 text-right font-semibold cursor-pointer hover:text-text-primary transition-colors"
                onClick={() => handleSort('change7d')}
              >
                7d %<SortIcon field="change7d" />
              </th>
              <th
                className="px-4 py-3 text-right font-semibold cursor-pointer hover:text-text-primary transition-colors"
                onClick={() => handleSort('marketCap')}
              >
                Market Cap
                <SortIcon field="marketCap" />
              </th>
              <th
                className="px-4 py-3 text-right font-semibold cursor-pointer hover:text-text-primary transition-colors"
                onClick={() => handleSort('volume')}
              >
                Volume (24h)
                <SortIcon field="volume" />
              </th>
              <th className="px-4 py-3 text-right font-semibold">
                Circulating Supply
              </th>
              <th className="px-4 py-3 text-center font-semibold">Last 7 Days</th>
            </tr>
          </thead>
          <tbody>
            {sortedCoins.map((coin) => (
              <CoinRow key={coin.id} coin={coin} />
            ))}
          </tbody>
        </table>
      </div>

      {coins.length === 0 && (
        <div className="text-center py-12 text-text-secondary">
          <p>No coins available</p>
          <p className="text-sm text-text-tertiary mt-2">
            Run the price update endpoint to populate data
          </p>
        </div>
      )}
    </div>
  )
}
