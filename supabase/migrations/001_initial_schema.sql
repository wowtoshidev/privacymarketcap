-- PrivacyMarketCap Database Schema
-- Migration: 001_initial_schema

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- Table: coins
-- Stores metadata about each cryptocurrency
-- =====================================================
CREATE TABLE IF NOT EXISTS coins (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,              -- 'monero', 'wownero'
  symbol TEXT NOT NULL,                   -- 'XMR', 'WOW'
  name TEXT NOT NULL,                     -- 'Monero', 'Wownero'
  rank INTEGER NOT NULL,
  is_featured BOOLEAN DEFAULT FALSE,
  icon_url TEXT,
  description TEXT,
  website_url TEXT,
  explorer_url TEXT,
  blockchain_rpc_url TEXT,                -- For circulating supply queries
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for coins table
CREATE INDEX IF NOT EXISTS idx_coins_slug ON coins(slug);
CREATE INDEX IF NOT EXISTS idx_coins_rank ON coins(rank);
CREATE INDEX IF NOT EXISTS idx_coins_featured ON coins(is_featured) WHERE is_featured = TRUE;

-- =====================================================
-- Table: price_snapshots
-- Stores current price data snapshots (every 5 minutes)
-- =====================================================
CREATE TABLE IF NOT EXISTS price_snapshots (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  coin_id UUID REFERENCES coins(id) ON DELETE CASCADE,
  price_usd DECIMAL(20, 10) NOT NULL,
  market_cap_usd DECIMAL(20, 2),
  volume_24h_usd DECIMAL(20, 2),
  circulating_supply DECIMAL(20, 2),
  price_change_24h DECIMAL(10, 4),        -- Percentage
  price_change_7d DECIMAL(10, 4),         -- Percentage
  data_source TEXT NOT NULL,               -- 'kucoin', 'nonlogs', 'livecoinwatch'
  snapshot_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for efficient querying
CREATE INDEX IF NOT EXISTS idx_price_snapshots_coin_id ON price_snapshots(coin_id);
CREATE INDEX IF NOT EXISTS idx_price_snapshots_snapshot_at ON price_snapshots(snapshot_at DESC);
CREATE INDEX IF NOT EXISTS idx_price_snapshots_coin_snapshot
  ON price_snapshots(coin_id, snapshot_at DESC);

-- Composite index for latest price queries
CREATE INDEX IF NOT EXISTS idx_latest_snapshot
  ON price_snapshots(coin_id, snapshot_at DESC, price_usd);

-- =====================================================
-- Table: historical_prices
-- Stores aggregated historical price data for charts
-- =====================================================
CREATE TABLE IF NOT EXISTS historical_prices (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  coin_id UUID REFERENCES coins(id) ON DELETE CASCADE,
  price_usd DECIMAL(20, 10) NOT NULL,
  volume_24h_usd DECIMAL(20, 2),
  market_cap_usd DECIMAL(20, 2),
  timestamp TIMESTAMPTZ NOT NULL,
  interval_type TEXT NOT NULL,             -- 'hourly', 'daily'
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(coin_id, timestamp, interval_type)
);

-- Indexes for chart queries
CREATE INDEX IF NOT EXISTS idx_historical_prices_coin_id ON historical_prices(coin_id);
CREATE INDEX IF NOT EXISTS idx_historical_prices_timestamp ON historical_prices(timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_historical_prices_coin_timestamp
  ON historical_prices(coin_id, timestamp DESC, interval_type);

-- =====================================================
-- Table: update_logs
-- Tracks cron job executions for monitoring
-- =====================================================
CREATE TABLE IF NOT EXISTS update_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  update_type TEXT NOT NULL,               -- 'scheduled', 'manual', 'backfill'
  status TEXT NOT NULL,                    -- 'success', 'partial', 'failed'
  coins_updated INTEGER DEFAULT 0,
  error_message TEXT,
  duration_ms INTEGER,
  started_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

-- Index for monitoring
CREATE INDEX IF NOT EXISTS idx_update_logs_started_at ON update_logs(started_at DESC);

-- =====================================================
-- Row Level Security (RLS) Policies
-- =====================================================

-- Enable RLS on all tables
ALTER TABLE coins ENABLE ROW LEVEL SECURITY;
ALTER TABLE price_snapshots ENABLE ROW LEVEL SECURITY;
ALTER TABLE historical_prices ENABLE ROW LEVEL SECURITY;
ALTER TABLE update_logs ENABLE ROW LEVEL SECURITY;

-- Public read access (no auth needed for viewing)
CREATE POLICY "Allow public read on coins"
  ON coins FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow public read on price_snapshots"
  ON price_snapshots FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow public read on historical_prices"
  ON historical_prices FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow public read on update_logs"
  ON update_logs FOR SELECT
  TO anon, authenticated
  USING (true);

-- Service role can do everything (API routes use service key)
-- No additional policies needed - service role bypasses RLS

-- =====================================================
-- Helper Functions
-- =====================================================

-- Function to get latest price for a coin
CREATE OR REPLACE FUNCTION get_latest_price(coin_slug TEXT)
RETURNS TABLE (
  price_usd DECIMAL,
  market_cap_usd DECIMAL,
  volume_24h_usd DECIMAL,
  circulating_supply DECIMAL,
  price_change_24h DECIMAL,
  price_change_7d DECIMAL,
  snapshot_at TIMESTAMPTZ
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    ps.price_usd,
    ps.market_cap_usd,
    ps.volume_24h_usd,
    ps.circulating_supply,
    ps.price_change_24h,
    ps.price_change_7d,
    ps.snapshot_at
  FROM price_snapshots ps
  JOIN coins c ON c.id = ps.coin_id
  WHERE c.slug = coin_slug
  ORDER BY ps.snapshot_at DESC
  LIMIT 1;
END;
$$ LANGUAGE plpgsql;

-- Function to get 7-day sparkline data
CREATE OR REPLACE FUNCTION get_sparkline_data(coin_slug TEXT, days INTEGER DEFAULT 7)
RETURNS TABLE (
  "timestamp" TIMESTAMPTZ,
  price_usd DECIMAL
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    hp."timestamp",
    hp.price_usd
  FROM historical_prices hp
  JOIN coins c ON c.id = hp.coin_id
  WHERE c.slug = coin_slug
    AND hp.interval_type = 'hourly'
    AND hp."timestamp" >= NOW() - (days || ' days')::INTERVAL
  ORDER BY hp."timestamp" ASC;
END;
$$ LANGUAGE plpgsql;

-- Function to get price history for charts
CREATE OR REPLACE FUNCTION get_price_history(
  coin_slug TEXT,
  timeframe TEXT DEFAULT '7d'
)
RETURNS TABLE (
  "timestamp" TIMESTAMPTZ,
  price_usd DECIMAL,
  volume_24h_usd DECIMAL,
  market_cap_usd DECIMAL
) AS $$
DECLARE
  days_back INTEGER;
  interval_filter TEXT;
BEGIN
  -- Determine days and interval based on timeframe
  CASE timeframe
    WHEN '1d' THEN
      days_back := 1;
      interval_filter := 'hourly';
    WHEN '7d' THEN
      days_back := 7;
      interval_filter := 'hourly';
    WHEN '1m' THEN
      days_back := 30;
      interval_filter := 'hourly';
    WHEN '3m' THEN
      days_back := 90;
      interval_filter := 'daily';
    WHEN '1y' THEN
      days_back := 365;
      interval_filter := 'daily';
    ELSE -- 'all'
      days_back := 3650; -- 10 years
      interval_filter := 'daily';
  END CASE;

  RETURN QUERY
  SELECT
    hp."timestamp",
    hp.price_usd,
    hp.volume_24h_usd,
    hp.market_cap_usd
  FROM historical_prices hp
  JOIN coins c ON c.id = hp.coin_id
  WHERE c.slug = coin_slug
    AND hp.interval_type = interval_filter
    AND hp."timestamp" >= NOW() - (days_back || ' days')::INTERVAL
  ORDER BY hp."timestamp" ASC;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- Seed Data - Initial Coins
-- =====================================================

INSERT INTO coins (slug, symbol, name, rank, is_featured, website_url, explorer_url, blockchain_rpc_url, description) VALUES
(
  'monero',
  'XMR',
  'Monero',
  1,
  true,
  'https://www.getmonero.org',
  'https://localmonero.co/blocks',
  'http://node.moneroworld.com:18089/json_rpc',
  'Monero is a decentralized cryptocurrency that emphasizes privacy and anonymity through ring signatures and stealth addresses.'
),
(
  'wownero',
  'WOW',
  'Wownero',
  2,
  false,
  'https://wownero.org',
  'https://explorer.wownero.com',
  '',
  'Wownero is a privacy-centric memecoin that is a fork of Monero with its own unique features and community.'
)
ON CONFLICT (slug) DO NOTHING;

-- =====================================================
-- Triggers for updated_at timestamp
-- =====================================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_coins_updated_at
  BEFORE UPDATE ON coins
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- End of Migration
-- =====================================================
