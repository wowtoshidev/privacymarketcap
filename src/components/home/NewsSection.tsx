'use client'

import Link from 'next/link'

interface NewsArticle {
  id: string
  title: string
  summary: string
  source: string
  url: string
  publishedAt: string
  category: 'monero' | 'wownero' | 'privacy' | 'general'
}

// Sample news data - in production, this would come from an API
const sampleNews: NewsArticle[] = [
  {
    id: '1',
    title: 'Monero Network Upgrade Successfully Completed',
    summary: 'The latest Monero network upgrade has been successfully deployed, bringing improved privacy features and performance enhancements to the network.',
    source: 'Monero News',
    url: '#',
    publishedAt: '2026-01-10',
    category: 'monero',
  },
  {
    id: '2',
    title: 'Privacy Coins Gain Traction in 2026',
    summary: 'Privacy-focused cryptocurrencies are seeing increased adoption as users prioritize financial privacy and censorship resistance.',
    source: 'Crypto Privacy Report',
    url: '#',
    publishedAt: '2026-01-09',
    category: 'privacy',
  },
  {
    id: '3',
    title: 'Wownero Community Announces New Development Initiatives',
    summary: 'The Wownero community has announced several new development initiatives aimed at improving the coin\'s utility and user experience.',
    source: 'Wownero Updates',
    url: '#',
    publishedAt: '2026-01-08',
    category: 'wownero',
  },
]

export default function NewsSection() {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'monero':
        return 'bg-orange-500/10 text-orange-500'
      case 'wownero':
        return 'bg-purple-500/10 text-purple-500'
      case 'privacy':
        return 'bg-accent-green/10 text-accent-green'
      default:
        return 'bg-blue-500/10 text-blue-500'
    }
  }

  return (
    <div className="mt-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-text-primary">Latest News</h2>
        <Link
          href="/news"
          className="text-accent-green hover:underline text-sm font-medium"
        >
          View All News →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {sampleNews.map((article) => (
          <article
            key={article.id}
            className="bg-background-secondary rounded-xl border border-background-tertiary p-6 hover:border-accent-green/30 transition-colors"
          >
            <div className="flex items-center space-x-2 mb-3">
              <span
                className={`px-2 py-1 rounded text-xs font-medium ${getCategoryColor(
                  article.category
                )}`}
              >
                {article.category.toUpperCase()}
              </span>
              <span className="text-text-secondary text-xs">
                {new Date(article.publishedAt).toLocaleDateString()}
              </span>
            </div>

            <h3 className="text-lg font-semibold text-text-primary mb-2 line-clamp-2">
              {article.title}
            </h3>

            <p className="text-text-secondary text-sm mb-4 line-clamp-3">
              {article.summary}
            </p>

            <div className="flex items-center justify-between">
              <span className="text-text-secondary text-xs">{article.source}</span>
              <a
                href={article.url}
                className="text-accent-green hover:underline text-sm font-medium"
              >
                Read More →
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
