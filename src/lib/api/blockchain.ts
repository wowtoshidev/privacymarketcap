import axios from 'axios'
import { RPC_NODES, MONERO_EMISSION } from '../utils/constants'
import type { MoneroRPCResponse } from '@/types/api'

/**
 * In-memory cache for circulating supply (updates slowly)
 */
interface SupplyCache {
  value: number
  timestamp: number
  coin: string
}

const supplyCache: Map<string, SupplyCache> = new Map()
const CACHE_DURATION_MS = 60 * 60 * 1000 // 1 hour

/**
 * Blockchain RPC Client for querying circulating supply
 */
export class BlockchainRPCClient {
  /**
   * Get Monero circulating supply from blockchain
   */
  async getMoneroCirculatingSupply(): Promise<number> {
    // Check cache first
    const cached = supplyCache.get('monero')
    if (cached && Date.now() - cached.timestamp < CACHE_DURATION_MS) {
      console.log('Using cached Monero supply:', cached.value)
      return cached.value
    }

    // Try each RPC node until one succeeds
    for (const nodeUrl of RPC_NODES.MONERO) {
      try {
        const response = await axios.post<MoneroRPCResponse>(
          nodeUrl,
          {
            jsonrpc: '2.0',
            id: '0',
            method: 'get_info',
          },
          {
            timeout: 15000,
            headers: {
              'Content-Type': 'application/json',
            },
          }
        )

        if (response.data.result && response.data.result.height) {
          const height = response.data.result.height

          // Calculate circulating supply based on block height
          // Monero has a decreasing emission curve
          const supply = this.calculateMoneroSupply(height)

          // Cache the result
          supplyCache.set('monero', {
            value: supply,
            timestamp: Date.now(),
            coin: 'monero',
          })

          console.log(`Monero supply calculated: ${supply} XMR at height ${height}`)
          return supply
        }
      } catch (error: any) {
        console.error(`Error fetching from Monero node ${nodeUrl}:`, error.message)
        continue
      }
    }

    // If all nodes fail, try to use cached value even if expired
    if (cached) {
      console.warn('All Monero RPC nodes failed, using stale cache')
      return cached.value
    }

    // Fallback to approximate estimate
    console.warn('All Monero RPC nodes failed, using approximate estimate')
    return 18_400_000 // Approximate current supply (as of 2024)
  }

  /**
   * Calculate Monero circulating supply from block height
   * Monero has a complex emission curve, this is a simplified calculation
   */
  private calculateMoneroSupply(height: number): number {
    // Main emission ends around block 2,400,000
    const MAIN_EMISSION_END = 2_400_000

    if (height <= MAIN_EMISSION_END) {
      // Simplified calculation for main emission
      // Total supply approaches ~18.4M XMR
      const progress = height / MAIN_EMISSION_END
      const baseSupply = 18_400_000 * progress
      return baseSupply
    } else {
      // Tail emission: 0.6 XMR per 2-minute block
      const blocksAfterMain = height - MAIN_EMISSION_END
      const tailEmission = blocksAfterMain * 0.6
      return 18_400_000 + tailEmission
    }
  }

  /**
   * Get Wownero circulating supply
   * Wownero has a similar emission to Monero but different parameters
   */
  async getWowneroCirculatingSupply(): Promise<number> {
    // Check cache first
    const cached = supplyCache.get('wownero')
    if (cached && Date.now() - cached.timestamp < CACHE_DURATION_MS) {
      console.log('Using cached Wownero supply:', cached.value)
      return cached.value
    }

    // Try explorer API first (easier than RPC)
    try {
      const response = await axios.get('https://explorer.wownero.com/api/emission', {
        timeout: 10000,
      })

      if (response.data && response.data.emission) {
        const supply = parseFloat(response.data.emission) / 1e11 // Convert from atomic units
        supplyCache.set('wownero', {
          value: supply,
          timestamp: Date.now(),
          coin: 'wownero',
        })
        return supply
      }
    } catch (error: any) {
      console.error('Error fetching Wownero supply from explorer:', error.message)
    }

    // Fallback: Try to scrape from explorer website
    try {
      const response = await axios.get('https://explorer.wownero.com', {
        timeout: 10000,
      })

      // Look for emission/supply in the page
      const supplyMatch = response.data.match(/(?:Emission|Supply)[:\s]+([0-9,]+(?:\.[0-9]+)?)/i)
      if (supplyMatch) {
        const supply = parseFloat(supplyMatch[1].replace(/,/g, ''))
        supplyCache.set('wownero', {
          value: supply,
          timestamp: Date.now(),
          coin: 'wownero',
        })
        return supply
      }
    } catch (error) {
      console.error('Error scraping Wownero supply:', error)
    }

    // If all methods fail, use cached value or estimate
    if (cached) {
      console.warn('Wownero supply fetch failed, using stale cache')
      return cached.value
    }

    // Fallback estimate (as of 2024)
    console.warn('Wownero supply fetch failed, using estimate')
    return 18_000_000 // Approximate
  }

  /**
   * Get circulating supply for any coin
   */
  async getCirculatingSupply(coinSlug: string): Promise<number> {
    switch (coinSlug.toLowerCase()) {
      case 'monero':
        return await this.getMoneroCirculatingSupply()
      case 'wownero':
        return await this.getWowneroCirculatingSupply()
      default:
        throw new Error(`Unsupported coin: ${coinSlug}`)
    }
  }

  /**
   * Clear supply cache (useful for testing or forcing refresh)
   */
  clearCache(coinSlug?: string) {
    if (coinSlug) {
      supplyCache.delete(coinSlug)
    } else {
      supplyCache.clear()
    }
  }
}

// Export default instance
export const blockchainClient = new BlockchainRPCClient()
