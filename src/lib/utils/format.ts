/**
 * Format a number as USD currency
 */
export function formatUSD(value: number | undefined | null, decimals: number = 2): string {
  if (value === undefined || value === null) return 'N/A'

  if (value >= 1_000_000_000) {
    return `$${(value / 1_000_000_000).toFixed(2)}B`
  } else if (value >= 1_000_000) {
    return `$${(value / 1_000_000).toFixed(2)}M`
  } else if (value >= 1_000) {
    return `$${(value / 1_000).toFixed(2)}K`
  } else {
    return `$${value.toFixed(decimals)}`
  }
}

/**
 * Format a price with appropriate decimal places
 */
export function formatPrice(value: number | undefined | null): string {
  if (value === undefined || value === null) return 'N/A'

  if (value >= 1) {
    return `$${value.toFixed(2)}`
  } else if (value >= 0.01) {
    return `$${value.toFixed(4)}`
  } else {
    return `$${value.toFixed(8)}`
  }
}

/**
 * Format percentage change with sign and color
 */
export function formatPercentage(value: number | undefined | null): string {
  if (value === undefined || value === null) return 'N/A'

  const sign = value >= 0 ? '+' : ''
  return `${sign}${value.toFixed(2)}%`
}

/**
 * Get color class for percentage change
 */
export function getPercentageColor(value: number | undefined | null): string {
  if (value === undefined || value === null) return 'text-text-secondary'
  return value >= 0 ? 'text-success' : 'text-error'
}

/**
 * Format large numbers (supply, volume, etc.)
 */
export function formatNumber(value: number | undefined | null, decimals: number = 0): string {
  if (value === undefined || value === null) return 'N/A'

  if (value >= 1_000_000_000) {
    return `${(value / 1_000_000_000).toFixed(decimals)}B`
  } else if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(decimals)}M`
  } else if (value >= 1_000) {
    return `${(value / 1_000).toFixed(decimals)}K`
  } else {
    return value.toFixed(decimals)
  }
}

/**
 * Format timestamp for display
 */
export function formatTimestamp(timestamp: string | Date): string {
  const date = new Date(timestamp)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)

  if (diffMins < 1) return 'Just now'
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays < 7) return `${diffDays}d ago`

  return date.toLocaleDateString()
}
