'use client'

interface TimeframeSelectorProps {
  selected: string
  onSelect: (timeframe: any) => void
}

const timeframes = [
  { value: '1d', label: '1D' },
  { value: '7d', label: '7D' },
  { value: '1m', label: '1M' },
  { value: '3m', label: '3M' },
  { value: '1y', label: '1Y' },
  { value: 'all', label: 'ALL' },
]

export default function TimeframeSelector({ selected, onSelect }: TimeframeSelectorProps) {
  return (
    <div className="flex items-center space-x-2 bg-background-tertiary rounded-lg p-1">
      {timeframes.map((tf) => (
        <button
          key={tf.value}
          onClick={() => onSelect(tf.value)}
          className={`px-4 py-2 rounded-md text-sm font-semibold transition-colors ${
            selected === tf.value
              ? 'bg-accent-green text-background-primary'
              : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          {tf.label}
        </button>
      ))}
    </div>
  )
}
