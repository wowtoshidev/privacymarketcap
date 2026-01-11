'use client'

import { useState } from 'react'

interface NewsArticle {
  id: string
  title: string
  summary: string
  content: string
  source: string
  url: string
  publishedAt: string
  category: 'monero' | 'wownero' | 'privacy' | 'general'
}

// Extended sample news data - in production, this would come from an API
const allNews: NewsArticle[] = [
  {
    id: '1',
    title: 'Monero Network Upgrade Successfully Completed',
    summary: 'The latest Monero network upgrade has been successfully deployed, bringing improved privacy features and performance enhancements to the network.',
    content: 'The Monero community has successfully completed the latest network upgrade, which includes several important privacy enhancements and performance improvements. The upgrade was activated at block height 2,800,000 and has been well-received by the community.',
    source: 'Monero News',
    url: '#',
    publishedAt: '2026-01-10',
    category: 'monero',
  },
  {
    id: '2',
    title: 'Privacy Coins Gain Traction in 2026',
    summary: 'Privacy-focused cryptocurrencies are seeing increased adoption as users prioritize financial privacy and censorship resistance.',
    content: 'Recent data shows a significant uptick in the adoption of privacy-focused cryptocurrencies, with both transaction volume and user growth showing strong positive trends. This increased interest comes as users worldwide become more aware of the importance of financial privacy.',
    source: 'Crypto Privacy Report',
    url: '#',
    publishedAt: '2026-01-09',
    category: 'privacy',
  },
  {
    id: '3',
    title: 'Wownero Community Announces New Development Initiatives',
    summary: 'The Wownero community has announced several new development initiatives aimed at improving the coin\'s utility and user experience.',
    content: 'The Wownero development team has unveiled a roadmap for 2026 that includes several exciting new features and improvements. The initiatives focus on enhancing user experience, improving wallet functionality, and expanding ecosystem integrations.',
    source: 'Wownero Updates',
    url: '#',
    publishedAt: '2026-01-08',
    category: 'wownero',
  },
  {
    id: '4',
    title: 'Understanding Ring Signatures in Privacy Coins',
    summary: 'An in-depth look at how ring signatures provide transaction privacy in cryptocurrencies like Monero.',
    content: 'Ring signatures are a cryptographic technique that allows for transaction privacy by obscuring the true sender in a group of possible signers. This technology is fundamental to privacy coins and represents a significant advancement in cryptocurrency privacy.',
    source: 'Privacy Tech Explained',
    url: '#',
    publishedAt: '2026-01-07',
    category: 'privacy',
  },
  {
    id: '5',
    title: 'Monero Trading Volume Reaches New Highs',
    summary: 'Monero sees record trading volumes as institutional interest grows.',
    content: 'Monero has experienced unprecedented trading volumes this week, with daily volumes exceeding previous records. Market analysts attribute this surge to growing institutional interest and increased awareness of privacy-preserving financial technologies.',
    source: 'Market Analysis Daily',
    url: '#',
    publishedAt: '2026-01-06',
    category: 'monero',
  },
  {
    id: '6',
    title: 'Privacy Coin Regulations: What You Need to Know',
    summary: 'A comprehensive guide to the current regulatory landscape for privacy-focused cryptocurrencies.',
    content: 'As privacy coins continue to gain popularity, regulatory bodies worldwide are developing frameworks to address their use. This article provides an overview of the current regulatory landscape and what it means for users and developers.',
    source: 'Crypto Regulation Watch',
    url: '#',
    publishedAt: '2026-01-05',
    category: 'general',
  },
]

export default function NewsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const categories = [
    { id: 'all', label: 'All News' },
    { id: 'monero', label: 'Monero' },
    { id: 'wownero', label: 'Wownero' },
    { id: 'privacy', label: 'Privacy' },
    { id: 'general', label: 'General' },
  ]

  const filteredNews =
    selectedCategory === 'all'
      ? allNews
      : allNews.filter((article) => article.category === selectedCategory)

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'monero':
        return 'bg-orange-500/10 text-orange-500 border-orange-500/20'
      case 'wownero':
        return 'bg-purple-500/10 text-purple-500 border-purple-500/20'
      case 'privacy':
        return 'bg-accent-green/10 text-accent-green border-accent-green/20'
      default:
        return 'bg-blue-500/10 text-blue-500 border-blue-500/20'
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-text-primary mb-2">Privacy Coin News</h1>
        <p className="text-text-secondary">
          Stay updated with the latest news and developments in the privacy cryptocurrency space
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-3 mb-8">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedCategory === category.id
                ? 'bg-accent-green text-background-primary'
                : 'bg-background-secondary text-text-secondary hover:bg-background-tertiary hover:text-text-primary border border-background-tertiary'
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* News Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredNews.map((article) => (
          <article
            key={article.id}
            className="bg-background-secondary rounded-xl border border-background-tertiary p-6 hover:border-accent-green/30 transition-all hover:shadow-lg hover:shadow-accent-green/5"
          >
            <div className="flex items-center space-x-2 mb-3">
              <span
                className={`px-2 py-1 rounded text-xs font-medium border ${getCategoryColor(
                  article.category
                )}`}
              >
                {article.category.toUpperCase()}
              </span>
              <span className="text-text-secondary text-xs">
                {new Date(article.publishedAt).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </span>
            </div>

            <h2 className="text-xl font-semibold text-text-primary mb-3 line-clamp-2">
              {article.title}
            </h2>

            <p className="text-text-secondary text-sm mb-4 line-clamp-3">
              {article.summary}
            </p>

            <p className="text-text-secondary text-sm mb-4 line-clamp-4">
              {article.content}
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-background-tertiary">
              <span className="text-text-secondary text-xs font-medium">{article.source}</span>
              <a
                href={article.url}
                className="text-accent-green hover:underline text-sm font-medium inline-flex items-center"
              >
                Read More
                <svg
                  className="w-4 h-4 ml-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Empty State */}
      {filteredNews.length === 0 && (
        <div className="text-center py-12">
          <p className="text-text-secondary text-lg">No news articles found in this category.</p>
        </div>
      )}
    </div>
  )
}
