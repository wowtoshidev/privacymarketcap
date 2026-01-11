#!/usr/bin/env node
/**
 * Backfill historical price data from LiveCoinWatch API
 * Fetches historical data for Monero and Wownero and stores in Supabase
 */

require('dotenv').config({ path: '.env.local' })
const { createClient } = require('@supabase/supabase-js')
const axios = require('axios')

const LIVECOINWATCH_API_KEY = 'b2401721-a71b-43ad-80ff-90d55c6ccd49'
const LIVECOINWATCH_BASE_URL = 'https://api.livecoinwatch.com'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
  db: {
    schema: 'public',
  },
})

// LiveCoinWatch coin codes
const COIN_MAPPING = {
  monero: 'XMR',
  wownero: 'WOW',
}

/**
 * Fetch historical data from LiveCoinWatch
 */
async function fetchHistoricalData(coinCode, startTimestamp, endTimestamp) {
  try {
    console.log(`Fetching historical data for ${coinCode}...`)

    const response = await axios.post(
      `${LIVECOINWATCH_BASE_URL}/coins/single/history`,
      {
        currency: 'USD',
        code: coinCode,
        start: startTimestamp,
        end: endTimestamp,
        meta: true,
      },
      {
        headers: {
          'content-type': 'application/json',
          'x-api-key': LIVECOINWATCH_API_KEY,
        },
      }
    )

    return response.data
  } catch (error) {
    console.error(`Error fetching data for ${coinCode}:`, error.response?.data || error.message)
    throw error
  }
}

/**
 * Get coin ID from database
 */
async function getCoinId(slug) {
  const { data, error } = await supabase
    .from('coins')
    .select('id')
    .eq('slug', slug)
    .single()

  if (error) throw error
  return data.id
}

/**
 * Insert historical prices into Supabase
 */
async function insertHistoricalPrices(coinId, historicalData, intervalType) {
  const records = historicalData.history.map((point) => ({
    coin_id: coinId,
    price_usd: point.rate,
    volume_24h_usd: point.volume || 0,
    market_cap_usd: point.cap || 0,
    timestamp: new Date(point.date).toISOString(),
    interval_type: intervalType,
  }))

  console.log(`Inserting ${records.length} ${intervalType} records...`)

  // Insert in batches of 1000 to avoid payload size limits
  const batchSize = 1000
  for (let i = 0; i < records.length; i += batchSize) {
    const batch = records.slice(i, i + batchSize)

    const { error } = await supabase
      .from('historical_prices')
      .upsert(batch, {
        onConflict: 'coin_id,timestamp,interval_type',
        ignoreDuplicates: false,
      })

    if (error) {
      console.error(`Error inserting batch ${i / batchSize + 1}:`, error)
      throw error
    }

    console.log(`  Inserted batch ${i / batchSize + 1}/${Math.ceil(records.length / batchSize)}`)
  }

  console.log(`✓ Inserted ${records.length} records`)
}

/**
 * Main backfill function
 */
async function backfill() {
  console.log('Starting historical data backfill...\n')

  const now = Date.now()

  // Define time ranges for different granularities
  // Fetch hourly data for recent period, daily data going back to coin inception
  const timeRanges = [
    {
      name: 'Last 30 days (hourly)',
      start: now - 30 * 24 * 60 * 60 * 1000, // 30 days ago
      end: now,
      intervalType: 'hourly',
    },
    {
      name: '1-3 months ago (daily)',
      start: now - 90 * 24 * 60 * 60 * 1000, // 90 days ago
      end: now - 30 * 24 * 60 * 60 * 1000, // 30 days ago
      intervalType: 'daily',
    },
    {
      name: '3-12 months ago (daily)',
      start: now - 365 * 24 * 60 * 60 * 1000, // 1 year ago
      end: now - 90 * 24 * 60 * 60 * 1000, // 90 days ago
      intervalType: 'daily',
    },
    {
      name: '1-2 years ago (daily)',
      start: now - 2 * 365 * 24 * 60 * 60 * 1000, // 2 years ago
      end: now - 365 * 24 * 60 * 60 * 1000, // 1 year ago
      intervalType: 'daily',
    },
    {
      name: '2-3 years ago (daily)',
      start: now - 3 * 365 * 24 * 60 * 60 * 1000, // 3 years ago
      end: now - 2 * 365 * 24 * 60 * 60 * 1000, // 2 years ago
      intervalType: 'daily',
    },
    {
      name: '3-5 years ago (daily)',
      start: now - 5 * 365 * 24 * 60 * 60 * 1000, // 5 years ago
      end: now - 3 * 365 * 24 * 60 * 60 * 1000, // 3 years ago
      intervalType: 'daily',
    },
    {
      name: '5-10 years ago (daily)',
      start: now - 10 * 365 * 24 * 60 * 60 * 1000, // 10 years ago (covers Monero inception 2014)
      end: now - 5 * 365 * 24 * 60 * 60 * 1000, // 5 years ago
      intervalType: 'daily',
    },
  ]

  for (const [slug, code] of Object.entries(COIN_MAPPING)) {
    console.log(`\n${'='.repeat(60)}`)
    console.log(`Processing ${slug.toUpperCase()} (${code})`)
    console.log('='.repeat(60))

    try {
      // Get coin ID from database
      const coinId = await getCoinId(slug)
      console.log(`Coin ID: ${coinId}`)

      // Fetch and insert data for each time range
      for (const range of timeRanges) {
        console.log(`\n--- ${range.name} ---`)

        try {
          const data = await fetchHistoricalData(code, range.start, range.end)

          if (data && data.history && data.history.length > 0) {
            console.log(`Fetched ${data.history.length} data points`)
            await insertHistoricalPrices(coinId, data, range.intervalType)
          } else {
            console.log('No data returned')
          }

          // Rate limiting - wait 1 second between requests
          await new Promise((resolve) => setTimeout(resolve, 1000))
        } catch (error) {
          console.error(`Failed to fetch ${range.name}:`, error.message)
          // Continue with next range
        }
      }

      console.log(`\n✓ Completed ${slug}`)
    } catch (error) {
      console.error(`\n✗ Failed to process ${slug}:`, error.message)
    }
  }

  console.log('\n' + '='.repeat(60))
  console.log('Backfill completed!')
  console.log('='.repeat(60))

  // Summary
  const { data: summary } = await supabase
    .from('historical_prices')
    .select('coin_id, interval_type')

  if (summary) {
    console.log('\nSummary:')
    const counts = summary.reduce((acc, row) => {
      const key = `${row.coin_id}-${row.interval_type}`
      acc[key] = (acc[key] || 0) + 1
      return acc
    }, {})

    for (const [coinSlug, code] of Object.entries(COIN_MAPPING)) {
      const coinId = await getCoinId(coinSlug)
      const hourly = counts[`${coinId}-hourly`] || 0
      const daily = counts[`${coinId}-daily`] || 0
      console.log(`  ${coinSlug}: ${hourly} hourly, ${daily} daily records`)
    }
  }
}

// Run the backfill
backfill()
  .then(() => {
    console.log('\nDone!')
    process.exit(0)
  })
  .catch((error) => {
    console.error('\nFatal error:', error)
    process.exit(1)
  })
