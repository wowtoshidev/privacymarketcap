// API endpoints
export const API_ENDPOINTS = {
  KUCOIN_BASE: 'https://api.kucoin.com',
  KUCOIN_TICKER: '/api/v1/market/orderbook/level1',
  KUCOIN_STATS: '/api/v1/market/stats',
  KUCOIN_CANDLES: '/api/v1/market/candles',
  NONLOGS_BASE: 'https://api.nonlogs.io',
  LIVECOINWATCH_BASE: 'https://www.livecoinwatch.com',
}

// Blockchain RPC nodes
export const RPC_NODES = {
  MONERO: [
    'http://node.moneroworld.com:18089/json_rpc',
    'http://nodes.hashvault.pro:18081/json_rpc',
  ],
  WOWNERO: [
    // Add Wownero public nodes here
  ],
}

// Update intervals
export const UPDATE_INTERVALS = {
  PRICE_UPDATE_MINUTES: 5,
  SUPPLY_CACHE_HOURS: 1,
  HISTORICAL_BACKFILL_HOURS: 24,
}

// Chart timeframes
export const TIMEFRAMES = {
  '1D': { days: 1, interval: 'hourly' as const },
  '7D': { days: 7, interval: 'hourly' as const },
  '1M': { days: 30, interval: 'hourly' as const },
  '3M': { days: 90, interval: 'daily' as const },
  '1Y': { days: 365, interval: 'daily' as const },
  'ALL': { days: 3650, interval: 'daily' as const },
}

// Coin metadata
export const COIN_INFO = {
  monero: {
    slug: 'monero',
    symbol: 'XMR',
    name: 'Monero',
    kucoinSymbol: 'XMR-USDT',
  },
  wownero: {
    slug: 'wownero',
    symbol: 'WOW',
    name: 'Wownero',
  },
}

// Monero emission parameters (for calculating circulating supply)
export const MONERO_EMISSION = {
  ATOMIC_UNITS: 1e12,
  BASE_REWARD: 20, // Initial base reward
  TAIL_EMISSION: 0.6, // XMR per minute after main emission
  BLOCKS_PER_MINUTE: 0.5, // 2-minute blocks
}
