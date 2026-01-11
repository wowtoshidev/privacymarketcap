export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-background-secondary border-t border-background-tertiary mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-accent-green rounded-full flex items-center justify-center">
                <span className="text-background-primary font-bold text-xl">◈</span>
              </div>
              <span className="text-xl font-bold text-text-primary">privacymarketcap.com</span>
            </div>
            <p className="text-text-secondary text-sm mb-4">
              Track prices, market cap, and supply of privacy-focused cryptocurrencies.
              Real-time data for privacy coins like Monero and Wownero.
            </p>
            <p className="text-text-secondary text-xs">
              Data updates every 5 minutes. Not financial advice.
            </p>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-text-primary font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-text-secondary hover:text-accent-green transition-colors text-sm">
                  Home
                </a>
              </li>
              <li>
                <a href="/news" className="text-text-secondary hover:text-accent-green transition-colors text-sm">
                  News
                </a>
              </li>
              <li>
                <a href="/coin/monero" className="text-text-secondary hover:text-accent-green transition-colors text-sm">
                  Monero (XMR)
                </a>
              </li>
              <li>
                <a href="/coin/wownero" className="text-text-secondary hover:text-accent-green transition-colors text-sm">
                  Wownero (WOW)
                </a>
              </li>
              <li>
                <a href="/listing" className="text-accent-green hover:underline transition-colors text-sm font-medium">
                  List Your Coin
                </a>
              </li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="text-text-primary font-semibold mb-4">Privacy Coins</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://www.getmonero.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-secondary hover:text-accent-green transition-colors text-sm inline-flex items-center"
                >
                  getmonero.org
                  <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </li>
              <li>
                <a
                  href="https://wownero.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-secondary hover:text-accent-green transition-colors text-sm inline-flex items-center"
                >
                  wownero.org
                  <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </li>
              <li>
                <a
                  href="https://localmonero.co"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-secondary hover:text-accent-green transition-colors text-sm inline-flex items-center"
                >
                  LocalMonero
                  <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Donations Section */}
        <div className="border-t border-background-tertiary mt-8 pt-6">
          <h3 className="text-text-primary font-semibold mb-4 text-center">Support This Project</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {/* Monero Donation */}
            <div className="bg-background-tertiary rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-accent-green font-semibold">Monero (XMR)</span>
              </div>
              <div className="bg-background-primary rounded p-2 break-all">
                <code className="text-text-secondary text-xs">
                  86Hd6toaQ3L8p9W5TVXrE6mBfRj1F7sJDKKA2T7k1TbQYJpH4Zv3w4FcVrTQBGuZBBhLK8Pqa7xHEfTFE3MnS3mN2QUgPZb
                </code>
              </div>
            </div>

            {/* Wownero Donation */}
            <div className="bg-background-tertiary rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-accent-green font-semibold">Wownero (WOW)</span>
              </div>
              <div className="bg-background-primary rounded p-2 break-all">
                <code className="text-text-secondary text-xs">
                  Wo3MWeKwtA918DU4c69hVSNgejdWFCRCuWjShRY66mJJkKYsXvK4GaT3qqZ3K4FbHNPpMmWJF7j3gj3b8vPhP6KH1WuFgZE
                </code>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background-tertiary pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-text-secondary text-sm">
              © {currentYear} privacymarketcap.com. All rights reserved.
            </div>
            <div className="flex items-center space-x-6 text-sm">
              <span className="text-text-secondary">
                Powered by{' '}
                <a
                  href="https://www.livecoinwatch.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-green hover:underline"
                >
                  LiveCoinWatch
                </a>
                {' & '}
                <a
                  href="https://nonlogs.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-green hover:underline"
                >
                  Nonlogs
                </a>
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
