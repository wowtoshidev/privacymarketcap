import { NextRequest, NextResponse } from 'next/server'
import { dataFetcher } from '@/lib/data/fetcher'
import { supabaseServer } from '@/lib/supabase/server'

/**
 * Update Prices API Route
 * Called by Vercel Cron every 5 minutes
 * Fetches latest prices and saves to database
 */
export async function GET(request: NextRequest) {
  const startTime = Date.now()

  try {
    // Verify this is a legitimate cron request
    const authHeader = request.headers.get('authorization')
    const cronSecret = process.env.CRON_SECRET

    if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
      // Also check if it's from Vercel Cron
      const vercelCronHeader = request.headers.get('x-vercel-signature')
      if (!vercelCronHeader) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
      }
    }

    console.log('Starting price update job...')

    // Create update log entry
    const { data: logEntry } = await supabaseServer
      .from('update_logs')
      .insert({
        update_type: 'scheduled',
        status: 'running',
        started_at: new Date().toISOString(),
      })
      .select()
      .single()

    // Fetch current prices for all coins
    const fetchResults = await dataFetcher.fetchAllCurrentPrices()

    // Save results to database
    await dataFetcher.saveToSupabase(fetchResults)

    // Count successful updates
    const successCount = fetchResults.filter((r) => r.success).length
    const failCount = fetchResults.filter((r) => !r.success).length

    // Determine overall status
    const status = failCount === 0 ? 'success' : successCount > 0 ? 'partial' : 'failed'

    // Collect error messages
    const errors = fetchResults.filter((r) => !r.success).map((r) => `${r.coin}: ${r.error}`)
    const errorMessage = errors.length > 0 ? errors.join('; ') : undefined

    // Update log entry
    if (logEntry) {
      await supabaseServer
        .from('update_logs')
        .update({
          status,
          coins_updated: successCount,
          error_message: errorMessage,
          duration_ms: Date.now() - startTime,
          completed_at: new Date().toISOString(),
        })
        .eq('id', logEntry.id)
    }

    console.log(`Price update completed: ${successCount} successful, ${failCount} failed`)

    return NextResponse.json({
      success: true,
      status,
      coins_updated: successCount,
      failed_coins: failCount,
      duration_ms: Date.now() - startTime,
      results: fetchResults,
    })
  } catch (error: any) {
    console.error('Error in price update job:', error)

    // Try to log the error
    try {
      await supabaseServer.from('update_logs').insert({
        update_type: 'scheduled',
        status: 'failed',
        coins_updated: 0,
        error_message: error.message,
        duration_ms: Date.now() - startTime,
        started_at: new Date().toISOString(),
        completed_at: new Date().toISOString(),
      })
    } catch (logError) {
      console.error('Error logging update failure:', logError)
    }

    return NextResponse.json(
      {
        success: false,
        error: error.message,
        duration_ms: Date.now() - startTime,
      },
      { status: 500 }
    )
  }
}

// Allow this route to run for up to 60 seconds (Vercel Pro limit)
export const maxDuration = 60
