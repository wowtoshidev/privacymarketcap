import { NextRequest, NextResponse } from 'next/server'
import { supabaseServer } from '@/lib/supabase/server'

/**
 * Get historical price data for a specific coin
 * Used by the price chart
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const slug = params.slug
    const searchParams = request.nextUrl.searchParams
    const timeframe = searchParams.get('timeframe') || '7d'

    // Call the get_price_history function
    const { data, error } = await supabaseServer.rpc('get_price_history', {
      coin_slug: slug,
      timeframe: timeframe,
    })

    if (error) {
      console.error('Error fetching price history:', error)
      throw error
    }

    return NextResponse.json({
      success: true,
      data: data || [],
    })
  } catch (error: any) {
    console.error('Error in history endpoint:', error)
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    )
  }
}
