import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

/**
 * Health check endpoint
 * Returns system status and last update time
 */
export async function GET() {
  try {
    // Check database connection
    const { data: coins, error } = await supabase.from('coins').select('count').limit(1)

    if (error) {
      throw error
    }

    // Get latest update log
    const { data: latestUpdate } = await supabase
      .from('update_logs')
      .select('*')
      .order('started_at', { ascending: false })
      .limit(1)
      .maybeSingle()

    // Get latest price snapshot
    const { data: latestSnapshot } = await supabase
      .from('price_snapshots')
      .select('snapshot_at')
      .order('snapshot_at', { ascending: false })
      .limit(1)
      .maybeSingle()

    return NextResponse.json({
      status: 'healthy',
      database: 'connected',
      last_update: latestUpdate?.completed_at || null,
      last_update_status: latestUpdate?.status || null,
      last_snapshot: latestSnapshot?.snapshot_at || null,
      timestamp: new Date().toISOString(),
    })
  } catch (error: any) {
    return NextResponse.json(
      {
        status: 'unhealthy',
        database: 'error',
        error: error.message,
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    )
  }
}
