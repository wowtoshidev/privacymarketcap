import axios from 'axios'
import { API_ENDPOINTS, COIN_INFO } from '../utils/constants'
import type { KuCoinTickerResponse, KuCoinStatsResponse, KuCoinCandlesResponse, CoinData } from '@/types/api'

/**
 * KuCoin API Client for Monero (XMR) data
 */
export class KuCoinClient {
  private baseUrl: string
  private symbol: string

  constructor(symbol: string = COIN_INFO.monero.kucoinSymbol) {
    this.baseUrl = API_ENDPOINTS.KUCOIN_BASE
    this.symbol = symbol
  }

  /**
   * Fetch current price and basic stats
   */
  async getCurrentPrice(): Promise<number> {
    try {
      const response = await axios.get<KuCoinTickerResponse>(
        `${this.baseUrl}${API_ENDPOINTS.KUCOIN_TICKER}`,
        {
          params: { symbol: this.symbol },
          timeout: 10000,
        }
      )

      if (response.data.code !== '200000') {
        throw new Error(`KuCoin API error: ${response.data.code}`)
      }

      return parseFloat(response.data.data.last)
    } catch (error) {
      console.error('Error fetching KuCoin price:', error)
      throw error
    }
  }

  /**
   * Fetch 24h stats including volume and price changes
   */
  async get24hStats(): Promise<CoinData> {
    try {
      const response = await axios.get<KuCoinStatsResponse>(
        `${this.baseUrl}${API_ENDPOINTS.KUCOIN_STATS}`,
        {
          params: { symbol: this.symbol },
          timeout: 10000,
        }
      )

      if (response.data.code !== '200000') {
        throw new Error(`KuCoin API error: ${response.data.code}`)
      }

      const data = response.data.data

      return {
        price_usd: parseFloat(data.last),
        volume_24h_usd: parseFloat(data.volValue), // Volume in USDT
        price_change_24h: parseFloat(data.changeRate) * 100, // Convert to percentage
        source: 'kucoin',
      }
    } catch (error) {
      console.error('Error fetching KuCoin 24h stats:', error)
      throw error
    }
  }

  /**
   * Fetch historical candle data
   * @param type - Candle interval: '1min', '3min', '5min', '15min', '30min', '1hour', '2hour', '4hour', '6hour', '8hour', '12hour', '1day', '1week'
   * @param startAt - Start time (Unix timestamp in seconds)
   * @param endAt - End time (Unix timestamp in seconds)
   */
  async getCandles(
    type: string = '1hour',
    startAt?: number,
    endAt?: number
  ): Promise<Array<{ time: number; open: number; close: number; high: number; low: number; volume: number }>> {
    try {
      const params: any = {
        symbol: this.symbol,
        type,
      }

      if (startAt) params.startAt = startAt
      if (endAt) params.endAt = endAt

      const response = await axios.get<KuCoinCandlesResponse>(
        `${this.baseUrl}${API_ENDPOINTS.KUCOIN_CANDLES}`,
        {
          params,
          timeout: 15000,
        }
      )

      if (response.data.code !== '200000') {
        throw new Error(`KuCoin API error: ${response.data.code}`)
      }

      // Parse candle data: [time, open, close, high, low, volume, amount]
      return response.data.data.map((candle) => ({
        time: parseInt(candle[0]),
        open: parseFloat(candle[1]),
        close: parseFloat(candle[2]),
        high: parseFloat(candle[3]),
        low: parseFloat(candle[4]),
        volume: parseFloat(candle[5]),
      }))
    } catch (error) {
      console.error('Error fetching KuCoin candles:', error)
      throw error
    }
  }

  /**
   * Get comprehensive Monero data
   */
  async getMoneroData(): Promise<CoinData> {
    return await this.get24hStats()
  }
}

// Export default instance for Monero
export const kucoinClient = new KuCoinClient()
