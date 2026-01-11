import { NextResponse } from 'next/server'
import { supabaseServer } from '@/lib/supabase/server'

/**
 * Get all coins with their latest price data
 * Public endpoint for homepage
 */
export async function GET() {
  try {
    // Fetch all coins
    const { data: coins, error: coinsError } = await supabaseServer
      .from('coins')
      .select('id, slug, symbol, name, rank, is_featured, icon_url, description, website_url, explorer_url, blockchain_rpc_url, created_at, updated_at')
      .order('rank', { ascending: true })

    console.log('DEBUG: Raw coins from Supabase:', JSON.stringify(coins, null, 2))

    if (coinsError) {
      throw coinsError
    }

    // For each coin, get latest price snapshot
    const coinsWithPrices = await Promise.all(
      (coins || []).map(async (coin) => {
        const { data: snapshot } = await supabaseServer
          .from('price_snapshots')
          .select('*')
          .eq('coin_id', coin.id)
          .order('snapshot_at', { ascending: false })
          .limit(1)
          .maybeSingle()

        // Get sparkline data (last 7 days)
        const { data: sparklineData } = await supabaseServer.rpc('get_sparkline_data', {
          coin_slug: coin.slug,
          days: 7,
        })

        return {
          ...coin,
          price_usd: snapshot?.price_usd,
          market_cap_usd: snapshot?.market_cap_usd,
          volume_24h_usd: snapshot?.volume_24h_usd,
          circulating_supply: snapshot?.circulating_supply,
          price_change_24h: snapshot?.price_change_24h,
          price_change_7d: snapshot?.price_change_7d,
          snapshot_at: snapshot?.snapshot_at,
          sparkline_data: sparklineData || [],
        }
      })
    )

    return NextResponse.json({
      success: true,
      coins: coinsWithPrices,
    })
  } catch (error: any) {
    console.error('Error fetching coins:', error)
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    )
  }
}
