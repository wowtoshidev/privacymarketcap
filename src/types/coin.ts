export interface Coin {
  id: string
  slug: string
  symbol: string
  name: string
  rank: number
  is_featured: boolean
  icon_url?: string
  description?: string
  website_url?: string
  explorer_url?: string
  blockchain_rpc_url?: string
  created_at: string
  updated_at: string
}

export interface PriceSnapshot {
  id: string
  coin_id: string
  price_usd: number
  market_cap_usd?: number
  volume_24h_usd?: number
  circulating_supply?: number
  price_change_24h?: number
  price_change_7d?: number
  data_source: string
  snapshot_at: string
  created_at: string
}

export interface HistoricalPrice {
  id: string
  coin_id: string
  price_usd: number
  volume_24h_usd?: number
  market_cap_usd?: number
  timestamp: string
  interval_type: 'hourly' | 'daily'
  created_at: string
}

export interface UpdateLog {
  id: string
  update_type: 'scheduled' | 'manual' | 'backfill'
  status: 'success' | 'partial' | 'failed'
  coins_updated: number
  error_message?: string
  duration_ms?: number
  started_at: string
  completed_at?: string
}

// Combined type for displaying coin with latest price
export interface CoinWithPrice extends Coin {
  price_usd?: number
  market_cap_usd?: number
  volume_24h_usd?: number
  circulating_supply?: number
  price_change_24h?: number
  price_change_7d?: number
  snapshot_at?: string
  sparkline_data?: Array<{ timestamp: string; price_usd: number }>
}

// Type for chart data points
export interface ChartDataPoint {
  time: number // Unix timestamp
  value: number // Price in USD
}

export interface SparklineDataPoint {
  timestamp: string
  price: number
}
