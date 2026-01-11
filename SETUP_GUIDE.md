# PrivacyMarketCap.com - Complete Setup Guide

This guide will walk you through setting up your privacy coin market tracker from scratch.

## 📋 Prerequisites Checklist

- [x] Node.js installed (v20.19.6) ✓
- [ ] Supabase account (free)
- [ ] Vercel account (free, for deployment)
- [ ] Your coin logo assets ready

## 🚀 Quick Start (5 Steps)

### Step 1: Set Up Supabase Database

1. **Create Supabase Project**
   - Go to [supabase.com](https://supabase.com)
   - Click "New Project"
   - Choose organization (or create one)
   - Set project name: `privacymarketcap`
   - Set database password (save this!)
   - Choose region closest to you
   - Click "Create new project"
   - Wait 2-3 minutes for database provisioning

2. **Run Database Migration**
   - In Supabase dashboard, go to **SQL Editor** (left sidebar)
   - Click **New Query**
   - Open the file: `/root/Documents/privacy/supabase/migrations/001_initial_schema.sql`
   - Copy ALL the SQL content
   - Paste into Supabase SQL Editor
   - Click **Run** (or press Ctrl/Cmd + Enter)
   - You should see "Success. No rows returned"

3. **Verify Tables Created**
   - Go to **Table Editor** (left sidebar)
   - You should see 4 tables:
     - `coins` (should have 2 rows: Monero and Wownero)
     - `price_snapshots` (empty for now)
     - `historical_prices` (empty for now)
     - `update_logs` (empty for now)

4. **Get API Keys**
   - Go to **Settings** → **API** (left sidebar)
   - You'll see:
     - **Project URL**: Copy this (starts with https://xxxxx.supabase.co)
     - **anon public**: Copy this key
     - **service_role**: Copy this key (⚠️ **KEEP SECRET - Never commit to git!**)

### Step 2: Configure Environment Variables

1. **Create `.env.local` file** in the project root:

```bash
cd /root/Documents/privacy
cp .env.local.example .env.local
```

2. **Edit `.env.local`** with your values:

```env
# Supabase (paste your values from Step 1.4)
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...your-anon-key...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...your-service-role-key...

# Cron Security (generate a random secret)
CRON_SECRET=run_this_command_to_generate: openssl rand -base64 32

# Blockchain RPC (optional - uses public nodes by default)
MONERO_RPC_URL=http://node.moneroworld.com:18089/json_rpc

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

3. **Generate CRON_SECRET**:

```bash
openssl rand -base64 32
```

Copy the output and paste it as your `CRON_SECRET` value.

### Step 3: Start Development Server

```bash
# Make sure you're in the project directory
cd /root/Documents/privacy

# Start the Next.js dev server
npm run dev
```

You should see:
```
  ▲ Next.js 14.0.4
  - Local:        http://localhost:3000
  - Ready in 2.1s
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

**Expected:** You'll see the homepage but with an error message saying no data is available (because we haven't fetched prices yet).

### Step 4: Fetch Initial Price Data

Open a **new terminal** (keep the dev server running) and run:

```bash
cd /root/Documents/privacy

# Manually trigger the price update
curl -X GET http://localhost:3000/api/update-prices \
  -H "Authorization: Bearer YOUR_CRON_SECRET_HERE"
```

Replace `YOUR_CRON_SECRET_HERE` with the actual secret from your `.env.local` file.

**Expected response:**
```json
{
  "success": true,
  "status": "success",
  "coins_updated": 2,
  "failed_coins": 0,
  "duration_ms": 3456,
  "results": [...]
}
```

### Step 5: View Your Live Site

1. **Refresh the homepage** ([http://localhost:3000](http://localhost:3000))

You should now see:
- ✅ Featured coin card (Monero) with current price
- ✅ Table with both Monero and Wownero
- ✅ Prices, market cap, volume, circulating supply
- ✅ 24h and 7d price changes
- ✅ Mini sparkline charts (will populate after more data is collected)

2. **Click on a coin** to see the detail page with:
- Large price chart with timeframe selector
- Detailed statistics
- Links to website and block explorer

## 🔍 Troubleshooting

### Issue: "Missing Supabase environment variables"

**Solution:** Make sure your `.env.local` file exists and has the correct values:

```bash
# Check if file exists
ls -la .env.local

# View contents (be careful not to share these!)
cat .env.local
```

### Issue: Price update returns "Unauthorized"

**Solution:** Check that your `Authorization` header matches the `CRON_SECRET` in `.env.local`:

```bash
# Extract CRON_SECRET from .env.local
grep CRON_SECRET .env.local

# Then use it in curl command
curl -X GET http://localhost:3000/api/update-prices \
  -H "Authorization: Bearer paste_secret_here"
```

### Issue: No prices showing after update

**Solution:** Check the update logs in Supabase:

1. Go to Supabase **SQL Editor**
2. Run this query:

```sql
SELECT * FROM update_logs ORDER BY started_at DESC LIMIT 5;
```

Look for error messages in the `error_message` column.

### Issue: Sparkline charts not showing

**Solution:** Sparklines need historical data. After the first price update:

1. Wait 5 minutes and run the update command again
2. Repeat a few times to build up hourly data
3. OR manually insert test data:

```sql
-- Run in Supabase SQL Editor
INSERT INTO historical_prices (coin_id, price_usd, timestamp, interval_type)
SELECT
  id,
  (SELECT price_usd FROM price_snapshots WHERE coin_id = coins.id ORDER BY snapshot_at DESC LIMIT 1),
  NOW() - (n || ' hours')::INTERVAL,
  'hourly'
FROM coins
CROSS JOIN generate_series(0, 168) AS n;  -- 7 days of data
```

## 📊 Verify Everything Works

### Check Database

Run these queries in Supabase SQL Editor to verify data:

```sql
-- 1. Check coins table
SELECT * FROM coins;
-- Expected: 2 rows (Monero, Wownero)

-- 2. Check latest price snapshots
SELECT c.name, ps.price_usd, ps.market_cap_usd, ps.snapshot_at
FROM price_snapshots ps
JOIN coins c ON c.id = ps.coin_id
ORDER BY ps.snapshot_at DESC
LIMIT 5;
-- Expected: Recent price data

-- 3. Check update logs
SELECT status, coins_updated, error_message, started_at
FROM update_logs
ORDER BY started_at DESC
LIMIT 5;
-- Expected: Recent successful updates
```

### Test All API Endpoints

```bash
# 1. Health check
curl http://localhost:3000/api/health

# 2. Get all coins with prices
curl http://localhost:3000/api/coins

# 3. Get price history for Monero
curl "http://localhost:3000/api/coins/monero/history?timeframe=7d"

# 4. Trigger price update (requires auth)
curl -X GET http://localhost:3000/api/update-prices \
  -H "Authorization: Bearer YOUR_CRON_SECRET"
```

## 🎨 Customize Your Site

### Add Your Coin Logos

1. Place SVG or PNG files in `public/coins/`:
   - `public/coins/monero.svg`
   - `public/coins/wownero.svg`

2. Update the database:

```sql
UPDATE coins SET icon_url = '/coins/monero.svg' WHERE slug = 'monero';
UPDATE coins SET icon_url = '/coins/wownero.svg' WHERE slug = 'wownero';
```

3. Update `CoinRow.tsx` and `FeaturedCoin.tsx` to use `<Image>` instead of the ◈ symbol.

### Customize Colors

Edit `tailwind.config.ts` to change the color scheme:

```typescript
colors: {
  accent: {
    green: '#your-color-here',
    greenDark: '#your-dark-color',
  },
}
```

## 🚀 Deploy to Vercel

### 1. Push to GitHub

```bash
cd /root/Documents/privacy
git init
git add .
git commit -m "Initial commit: PrivacyMarketCap"
gh repo create privacymarketcap --public --source=. --push
```

### 2. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **Import Project**
3. Import your GitHub repository
4. **Add Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `CRON_SECRET`
5. Click **Deploy**

### 3. Verify Cron Jobs

After deployment:
1. Wait 5 minutes
2. Check Supabase `update_logs` table
3. You should see automatic updates every 5 minutes

## 📈 Next Steps

- [ ] Add more privacy coins (Zcash, DASH, etc.)
- [ ] Set up custom domain
- [ ] Add user authentication for watchlists
- [ ] Implement price alerts
- [ ] Add historical data backfill script
- [ ] Set up monitoring/alerting for failed updates

## 💡 Tips

1. **Rate Limiting**: KuCoin allows 200 requests per 10 seconds. With 2 coins and 3 API calls each, you're well within limits.

2. **Supply Cache**: Circulating supply is cached for 1 hour since it changes slowly. This reduces blockchain RPC calls.

3. **Database Growth**: Set up a retention policy to archive old snapshots after 30 days to keep the database lean.

4. **Monitoring**: Check the `update_logs` table regularly for failures.

## 🆘 Need Help?

- Check the main [README.md](/root/Documents/privacy/README.md)
- Review the plan at [/root/.claude/plans/gentle-sleeping-lighthouse.md](/root/.claude/plans/gentle-sleeping-lighthouse.md)
- Check Supabase logs in the dashboard
- Verify environment variables are set correctly

---

**Estimated setup time**: 15-20 minutes

**Happy tracking! 🚀**
