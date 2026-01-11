// KuCoin API types
export interface KuCoinTickerResponse {
  code: string
  data: {
    time: number
    symbol: string
    buy: string
    sell: string
    changeRate: string
    changePrice: string
    high: string
    low: string
    vol: string
    volValue: string
    last: string
    averagePrice: string
    takerFeeRate: string
    makerFeeRate: string
    takerCoefficient: string
    makerCoefficient: string
  }
}

export interface KuCoinStatsResponse {
  code: string
  data: {
    time: number
    symbol: string
    buy: string
    sell: string
    changeRate: string
    changePrice: string
    high: string
    low: string
    vol: string
    volValue: string
    last: string
    averagePrice: string
    takerFeeRate: string
    makerFeeRate: string
    takerCoefficient: string
    makerCoefficient: string
  }
}

export interface KuCoinCandlesResponse {
  code: string
  data: string[][] // [time, open, close, high, low, volume, amount]
}

// Nonlogs API types (estimated structure)
export interface NonlogsResponse {
  price_usd: number
  volume_24h?: number
  market_cap?: number
  price_change_24h?: number
  circulating_supply?: number
}

// Blockchain RPC types
export interface MoneroRPCResponse {
  id: string
  jsonrpc: string
  result: {
    height: number
    difficulty: number
    target_height: number
    tx_count: number
    tx_pool_size: number
    alt_blocks_count: number
    outgoing_connections_count: number
    incoming_connections_count: number
    rpc_connections_count: number
    white_peerlist_size: number
    grey_peerlist_size: number
    mainnet: boolean
    testnet: boolean
    stagenet: boolean
    nettype: string
    top_block_hash: string
    cumulative_difficulty: number
    block_size_limit: number
    block_weight_limit: number
    block_size_median: number
    block_weight_median: number
    start_time: number
    free_space: number
    offline: boolean
    untrusted: boolean
    bootstrap_daemon_address: string
    height_without_bootstrap: number
    was_bootstrap_ever_used: boolean
    database_size: number
    update_available: boolean
    version: string
  }
}

// Fetcher result types
export interface FetchResult {
  success: boolean
  coin: string
  data?: CoinData
  error?: string
}

export interface CoinData {
  price_usd: number
  market_cap_usd?: number
  volume_24h_usd?: number
  circulating_supply?: number
  price_change_24h?: number
  price_change_7d?: number
  source: string
}
