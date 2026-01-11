import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: {
          primary: '#0a0e12',
          secondary: '#131a22',
          tertiary: '#1a2332',
        },
        accent: {
          green: '#00ff88',
          greenDark: '#00cc6a',
          greenGlow: 'rgba(0, 255, 136, 0.1)',
        },
        text: {
          primary: '#ffffff',
          secondary: '#8c9aa4',
          tertiary: '#5a6d7c',
        },
        success: '#00ff88',
        error: '#ff4466',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}

export default config
