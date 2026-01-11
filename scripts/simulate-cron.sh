#!/bin/bash
# Simulates the Vercel cron job locally
# Runs update-prices every 5 minutes to populate chart data

CRON_SECRET="6jK8vH2mN9pL4xR7wQ3tY5uZ1aB0cD6eF8gH9iJ2kL3mN"
API_URL="http://localhost:3000/api/update-prices"

echo "Starting local cron simulation..."
echo "Will update prices every 5 minutes"
echo "Press Ctrl+C to stop"
echo ""

while true; do
  TIMESTAMP=$(date '+%Y-%m-%d %H:%M:%S')
  echo "[$TIMESTAMP] Fetching prices..."

  RESPONSE=$(curl -s "$API_URL" -H "authorization: Bearer $CRON_SECRET")

  SUCCESS=$(echo "$RESPONSE" | jq -r '.success // "error"')
  COINS_UPDATED=$(echo "$RESPONSE" | jq -r '.coins_updated // 0')

  if [ "$SUCCESS" = "true" ]; then
    echo "  ✓ Updated $COINS_UPDATED coins"
  else
    echo "  ✗ Error: $RESPONSE"
  fi

  echo "  Waiting 5 minutes..."
  sleep 300  # 5 minutes
done
