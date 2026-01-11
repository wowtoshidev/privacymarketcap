import axios from 'axios'
import type { CoinData } from '@/types/api'

/**
 * Nonlogs API Client for Wownero (WOW) data
 * Uses the Nonlogs.io exchange API
 */
export class NonlogsClient {
  private baseUrl: string

  constructor() {
    this.baseUrl = 'https://api.nonlogs.io'
  }

  /**
   * Get BTC-USD price (needed to convert WOW-BTC to WOW-USD)
   */
  private async getBTCPrice(): Promise<number> {
    try {
      // Get BTC price from KuCoin
      const response = await axios.get(
        'https://api.kucoin.com/api/v1/market/orderbook/level1',
        {
          params: { symbol: 'BTC-USDT' },
          timeout: 10000,
        }
      )

      if (response.data.code === '200000') {
        return parseFloat(response.data.data.price)
      }

      throw new Error('Failed to get BTC price from KuCoin')
    } catch (error) {
      console.error('Error fetching BTC price:', error)
      // Fallback to approximate BTC price if API fails
      return 95000 // Approximate current BTC price
    }
  }

  /**
   * Fetch Wownero current price and stats from Nonlogs.io
   */
  async getWowneroData(): Promise<CoinData> {
    try {
      // Fetch market data for WOW-BTC from Nonlogs
      const response = await axios.get(`${this.baseUrl}/api/markets/WOW-BTC`, {
        timeout: 10000,
        headers: {
          'accept': 'application/json',
        },
      })

      const market = response.data.market

      if (!market) {
        throw new Error('WOW-BTC market data not found')
      }

      // Get BTC-USD price
      const btcPrice = await this.getBTCPrice()

      // Convert WOW-BTC to WOW-USD
      const wowBtcPrice = parseFloat(market.last_price || '0')
      const wowUsdPrice = wowBtcPrice * btcPrice

      // Calculate volume in USD
      const baseVolume = parseFloat(market.base_volume || '0') // Volume in WOW
      const volumeUsd = baseVolume * wowUsdPrice

      return {
        price_usd: wowUsdPrice,
        volume_24h_usd: volumeUsd,
        price_change_24h: market.percent_change || undefined,
        source: 'nonlogs',
      }
    } catch (error: any) {
      console.error('Error fetching Nonlogs WOW-BTC data:', error.message)

      // Try getting all markets and extracting WOW-BTC
      try {
        const response = await axios.get(`${this.baseUrl}/api/markets`, {
          timeout: 10000,
          headers: {
            'accept': 'application/json',
          },
        })

        const markets = response.data.markets
        const wowBtcMarket = markets['WOW-BTC']

        if (!wowBtcMarket) {
          throw new Error('WOW-BTC not found in markets list')
        }

        // Get BTC-USD price
        const btcPrice = await this.getBTCPrice()

        // Convert WOW-BTC to WOW-USD
        const wowBtcPrice = parseFloat(wowBtcMarket.last_price || '0')
        const wowUsdPrice = wowBtcPrice * btcPrice

        // Calculate volume in USD
        const baseVolume = parseFloat(wowBtcMarket.base_volume || '0')
        const volumeUsd = baseVolume * wowUsdPrice

        return {
          price_usd: wowUsdPrice,
          volume_24h_usd: volumeUsd,
          price_change_24h: wowBtcMarket.percent_change || undefined,
          source: 'nonlogs',
        }
      } catch (fallbackError: any) {
        console.error('Error fetching from Nonlogs all markets:', fallbackError.message)
        throw new Error('Failed to fetch Wownero data from Nonlogs API')
      }
    }
  }
}

// Export default instance
export const nonlogsClient = new NonlogsClient()
