# PrivacyMarketCap.com

A privacy-focused cryptocurrency market tracker built with Next.js, TypeScript, and Supabase.

## Features

- 📊 Real-time price tracking for privacy coins (Monero, Wownero)
- 📈 Interactive TradingView-style charts with log/linear scale
- 📰 Privacy coin news and updates
- 💰 Coin listing page for new projects
- 🎨 Dark theme with green accent design
- ⚡ 5-minute price updates via Vercel Cron Jobs
- 📱 Responsive design for all devices

## Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Charts**: Lightweight-Charts, Recharts
- **Deployment**: Vercel
- **Data Sources**: KuCoin API, Nonlogs.io API, LiveCoinWatch API

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Supabase account
- LiveCoinWatch API key (optional, for historical data)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/privacymarketcap.git
cd privacymarketcap
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` with your Supabase credentials and API keys.

4. Run database migrations:
- Go to your Supabase SQL Editor
- Run the migration file: `supabase/migrations/001_initial_schema.sql`

5. Start the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000)

## Deployment to Vercel

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

The cron jobs will automatically run in production to update prices every 5 minutes.

## Environment Variables

See `.env.example` for all required environment variables.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request.

## License

MIT License

## Support

For coin listing requests, email: listing@privacymarketcap.com

Donations:
- **Monero (XMR)**: 86Hd6toaQ3L8p9W5TVXrE6mBfRj1F7sJDKKA2T7k1TbQYJpH4Zv3w4FcVrTQBGuZBBhLK8Pqa7xHEfTFE3MnS3mN2QUgPZb
- **Wownero (WOW)**: Wo3MWeKwtA918DU4c69hVSNgejdWFCRCuWjShRY66mJJkKYsXvK4GaT3qqZ3K4FbHNPpMmWJF7j3gj3b8vPhP6KH1WuFgZE
