import { kucoinClient } from '../api/kucoin'
import { nonlogsClient } from '../api/nonlogs'
import { blockchainClient } from '../api/blockchain'
import { supabaseServer } from '../supabase/server'
import type { CoinData, FetchResult } from '@/types/api'
import type { Coin, PriceSnapshot } from '@/types/coin'

/**
 * Data Fetcher Orchestrator
 * Coordinates all API clients and handles data persistence
 */
export class DataFetcher {
  /**
   * Fetch current price data for all coins
   */
  async fetchAllCurrentPrices(): Promise<FetchResult[]> {
    const results: FetchResult[] = []

    // Fetch Monero data
    try {
      const moneroData = await this.fetchMoneroData()
      results.push({
        success: true,
        coin: 'monero',
        data: moneroData,
      })
    } catch (error: any) {
      console.error('Error fetching Monero data:', error)
      results.push({
        success: false,
        coin: 'monero',
        error: error.message,
      })
    }

    // Fetch Wownero data
    try {
      const wowneroData = await this.fetchWowneroData()
      results.push({
        success: true,
        coin: 'wownero',
        data: wowneroData,
      })
    } catch (error: any) {
      console.error('Error fetching Wownero data:', error)
      results.push({
        success: false,
        coin: 'wownero',
        error: error.message,
      })
    }

    return results
  }

  /**
   * Fetch comprehensive Monero data
   */
  private async fetchMoneroData(): Promise<CoinData> {
    // Fetch price and stats from KuCoin
    const priceData = await kucoinClient.get24hStats()

    // Fetch circulating supply from blockchain
    const circulatingSupply = await blockchainClient.getCirculatingSupply('monero')

    // Calculate market cap
    const marketCap = priceData.price_usd * circulatingSupply

    return {
      ...priceData,
      circulating_supply: circulatingSupply,
      market_cap_usd: marketCap,
    }
  }

  /**
   * Fetch comprehensive Wownero data
   */
  private async fetchWowneroData(): Promise<CoinData> {
    // Fetch price from Nonlogs
    const priceData = await nonlogsClient.getWowneroData()

    // Fetch circulating supply from blockchain
    const circulatingSupply = await blockchainClient.getCirculatingSupply('wownero')

    // Calculate market cap if not provided
    const marketCap = priceData.market_cap_usd || priceData.price_usd * circulatingSupply

    return {
      ...priceData,
      circulating_supply: circulatingSupply,
      market_cap_usd: marketCap,
    }
  }

  /**
   * Calculate price changes from previous snapshots
   */
  async calculatePriceChanges(coinId: string): Promise<{ change24h?: number; change7d?: number }> {
    try {
      const now = new Date()
      const twentyFourHoursAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000)
      const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)

      // Get current price
      const { data: current } = await supabaseServer
        .from('price_snapshots')
        .select('price_usd')
        .eq('coin_id', coinId)
        .order('snapshot_at', { ascending: false })
        .limit(1)
        .single()

      if (!current) {
        return {}
      }

      const currentPrice = parseFloat(current.price_usd)

      // Get price from 24h ago
      const { data: price24h } = await supabaseServer
        .from('price_snapshots')
        .select('price_usd')
        .eq('coin_id', coinId)
        .lte('snapshot_at', twentyFourHoursAgo.toISOString())
        .order('snapshot_at', { ascending: false })
        .limit(1)
        .maybeSingle()

      // Get price from 7d ago
      const { data: price7d } = await supabaseServer
        .from('price_snapshots')
        .select('price_usd')
        .eq('coin_id', coinId)
        .lte('snapshot_at', sevenDaysAgo.toISOString())
        .order('snapshot_at', { ascending: false })
        .limit(1)
        .maybeSingle()

      const changes: { change24h?: number; change7d?: number } = {}

      if (price24h) {
        const oldPrice = parseFloat(price24h.price_usd)
        changes.change24h = ((currentPrice - oldPrice) / oldPrice) * 100
      }

      if (price7d) {
        const oldPrice = parseFloat(price7d.price_usd)
        changes.change7d = ((currentPrice - oldPrice) / oldPrice) * 100
      }

      return changes
    } catch (error) {
      console.error('Error calculating price changes:', error)
      return {}
    }
  }

  /**
   * Save fetched data to Supabase
   */
  async saveToSupabase(fetchResults: FetchResult[]): Promise<void> {
    for (const result of fetchResults) {
      if (!result.success || !result.data) {
        continue
      }

      try {
        // Get coin ID from slug
        const { data: coin } = await supabaseServer
          .from('coins')
          .select('id')
          .eq('slug', result.coin)
          .single()

        if (!coin) {
          console.error(`Coin not found: ${result.coin}`)
          continue
        }

        // Calculate price changes
        const changes = await this.calculatePriceChanges(coin.id)

        // Insert price snapshot
        const { error: snapshotError } = await supabaseServer
          .from('price_snapshots')
          .insert({
            coin_id: coin.id,
            price_usd: result.data.price_usd,
            market_cap_usd: result.data.market_cap_usd,
            volume_24h_usd: result.data.volume_24h_usd,
            circulating_supply: result.data.circulating_supply,
            price_change_24h: changes.change24h || result.data.price_change_24h,
            price_change_7d: changes.change7d || result.data.price_change_7d,
            data_source: result.data.source,
            snapshot_at: new Date().toISOString(),
          })

        if (snapshotError) {
          console.error(`Error saving snapshot for ${result.coin}:`, snapshotError)
          continue
        }

        // Check if we should create an hourly historical price entry
        await this.maybeCreateHistoricalEntry(coin.id, result.data)

        console.log(`Successfully saved data for ${result.coin}`)
      } catch (error) {
        console.error(`Error processing ${result.coin}:`, error)
      }
    }
  }

  /**
   * Create historical price entry if we're at an hourly boundary
   */
  private async maybeCreateHistoricalEntry(coinId: string, data: CoinData): Promise<void> {
    const now = new Date()
    const minutes = now.getMinutes()

    // Only create hourly entry if we're within 5 minutes of the hour
    if (minutes <= 5) {
      const hourStart = new Date(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours(), 0, 0)

      // Check if we already have an entry for this hour
      const { data: existing } = await supabaseServer
        .from('historical_prices')
        .select('id')
        .eq('coin_id', coinId)
        .eq('timestamp', hourStart.toISOString())
        .eq('interval_type', 'hourly')
        .maybeSingle()

      if (!existing) {
        await supabaseServer.from('historical_prices').insert({
          coin_id: coinId,
          price_usd: data.price_usd,
          volume_24h_usd: data.volume_24h_usd,
          market_cap_usd: data.market_cap_usd,
          timestamp: hourStart.toISOString(),
          interval_type: 'hourly',
        })

        console.log(`Created hourly historical entry for coin ${coinId}`)
      }
    }
  }

  /**
   * Fetch historical data for charts
   */
  async fetchHistoricalData(
    coinSlug: string,
    timeframe: '1d' | '7d' | '1m' | '3m' | '1y' | 'all' = '7d'
  ): Promise<Array<{ timestamp: string; price_usd: number; volume_24h_usd?: number }>> {
    try {
      const { data, error } = await supabaseServer.rpc('get_price_history', {
        coin_slug: coinSlug,
        timeframe: timeframe,
      })

      if (error) {
        console.error('Error fetching historical data:', error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('Error fetching historical data:', error)
      return []
    }
  }
}

// Export default instance
export const dataFetcher = new DataFetcher()
