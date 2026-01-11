'use client'

import { useEffect, useState, useRef } from 'react'
import { createChart, ColorType, IChartApi, ISeriesApi } from 'lightweight-charts'
import TimeframeSelector from './TimeframeSelector'

interface PriceChartProps {
  coinSlug: string
}

type Timeframe = '1d' | '7d' | '1m' | '3m' | '1y' | 'all'

export default function PriceChart({ coinSlug }: PriceChartProps) {
  const [timeframe, setTimeframe] = useState<Timeframe>('7d')
  const [loading, setLoading] = useState(true)
  const [isLogScale, setIsLogScale] = useState(false)
  const chartContainerRef = useRef<HTMLDivElement>(null)
  const chartRef = useRef<IChartApi | null>(null)
  const seriesRef = useRef<ISeriesApi<'Area'> | null>(null)

  useEffect(() => {
    if (!chartContainerRef.current) return

    // Create chart
    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: '#131a22' },
        textColor: '#8c9aa4',
      },
      grid: {
        vertLines: { color: '#1a2332' },
        horzLines: { color: '#1a2332' },
      },
      width: chartContainerRef.current.clientWidth,
      height: 400,
      timeScale: {
        borderColor: '#1a2332',
        timeVisible: true,
        secondsVisible: false,
      },
      rightPriceScale: {
        borderColor: '#1a2332',
        mode: 0, // 0 = Normal, 1 = Logarithmic
      },
    })

    // Create area series
    const series = chart.addAreaSeries({
      lineColor: '#00ff88',
      topColor: 'rgba(0, 255, 136, 0.3)',
      bottomColor: 'rgba(0, 255, 136, 0.05)',
      lineWidth: 2,
    })

    chartRef.current = chart
    seriesRef.current = series

    // Handle window resize
    const handleResize = () => {
      if (chartContainerRef.current && chartRef.current) {
        chartRef.current.applyOptions({
          width: chartContainerRef.current.clientWidth,
        })
      }
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      chart.remove()
    }
  }, [])

  useEffect(() => {
    async function fetchChartData() {
      if (!seriesRef.current) return

      setLoading(true)

      try {
        // Fetch historical data using the get_price_history function
        const response = await fetch(`/api/coins/${coinSlug}/history?timeframe=${timeframe}`)
        const data = await response.json()

        if (data.success && data.data) {
          // Transform data for lightweight-charts
          const chartData = data.data.map((point: any) => ({
            time: Math.floor(new Date(point.timestamp).getTime() / 1000), // Unix timestamp in seconds
            value: parseFloat(point.price_usd),
          }))

          seriesRef.current.setData(chartData)

          // Fit content
          if (chartRef.current) {
            chartRef.current.timeScale().fitContent()
          }
        }
      } catch (error) {
        console.error('Error fetching chart data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchChartData()
  }, [coinSlug, timeframe])

  // Update chart scale when log toggle changes
  useEffect(() => {
    if (chartRef.current) {
      chartRef.current.applyOptions({
        rightPriceScale: {
          mode: isLogScale ? 1 : 0, // 1 = Logarithmic, 0 = Normal
        },
      })
    }
  }, [isLogScale])

  return (
    <div className="bg-background-secondary rounded-xl border border-background-tertiary p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-text-primary">Price Chart</h2>
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setIsLogScale(!isLogScale)}
            className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
              isLogScale
                ? 'bg-accent-green text-background-primary'
                : 'bg-background-tertiary text-text-secondary hover:text-text-primary'
            }`}
          >
            {isLogScale ? 'Log' : 'Linear'}
          </button>
          <TimeframeSelector selected={timeframe} onSelect={setTimeframe} />
        </div>
      </div>

      <div className="relative">
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-background-secondary/80 z-10 rounded">
            <div className="text-text-secondary">Loading chart data...</div>
          </div>
        )}
        <div ref={chartContainerRef} className="rounded overflow-hidden" />
      </div>
    </div>
  )
}
