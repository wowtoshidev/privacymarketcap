'use client'

import { useMemo } from 'react'
import { AreaChart, Area, ResponsiveContainer } from 'recharts'

interface MiniChartProps {
  data: Array<{ timestamp: string; price_usd: number }>
}

export default function MiniChart({ data }: MiniChartProps) {
  const chartData = useMemo(() => {
    if (!data || data.length === 0) return []

    return data.map((point) => ({
      price: parseFloat(point.price_usd.toString()),
    }))
  }, [data])

  const isPositive = useMemo(() => {
    if (chartData.length < 2) return true
    const first = chartData[0].price
    const last = chartData[chartData.length - 1].price
    return last >= first
  }, [chartData])

  if (chartData.length === 0) {
    return (
      <div className="w-[100px] h-[40px] flex items-center justify-center text-text-tertiary text-xs">
        No data
      </div>
    )
  }

  const color = isPositive ? '#00ff88' : '#ff4466'

  return (
    <div className="w-[100px] h-[40px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id={`gradient-${isPositive ? 'up' : 'down'}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.3} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="price"
            stroke={color}
            strokeWidth={1.5}
            fill={`url(#gradient-${isPositive ? 'up' : 'down'})`}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
