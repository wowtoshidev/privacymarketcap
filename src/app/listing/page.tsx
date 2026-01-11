export default function ListingPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-text-primary mb-4">
          List Your Privacy Coin
        </h1>
        <p className="text-text-secondary text-lg">
          Get your privacy-focused cryptocurrency listed on privacymarketcap.com
        </p>
      </div>

      {/* Main Content */}
      <div className="bg-background-secondary rounded-xl border border-background-tertiary p-8 mb-8">
        <h2 className="text-2xl font-bold text-text-primary mb-6">
          Listing Requirements
        </h2>

        <div className="space-y-6 mb-8">
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 rounded-full bg-accent-green flex items-center justify-center flex-shrink-0 mt-1">
              <svg className="w-4 h-4 text-background-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-text-primary mb-1">Privacy-Focused</h3>
              <p className="text-text-secondary text-sm">
                Your coin must have strong privacy features such as ring signatures, stealth addresses,
                or other privacy-preserving technologies.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 rounded-full bg-accent-green flex items-center justify-center flex-shrink-0 mt-1">
              <svg className="w-4 h-4 text-background-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-text-primary mb-1">Active Development</h3>
              <p className="text-text-secondary text-sm">
                The project should have an active development team and regular updates or commits
                to the codebase.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 rounded-full bg-accent-green flex items-center justify-center flex-shrink-0 mt-1">
              <svg className="w-4 h-4 text-background-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-text-primary mb-1">Trading Volume</h3>
              <p className="text-text-secondary text-sm">
                Your coin should be actively traded on at least one exchange with verifiable
                trading volume data.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 rounded-full bg-accent-green flex items-center justify-center flex-shrink-0 mt-1">
              <svg className="w-4 h-4 text-background-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-text-primary mb-1">Community & Documentation</h3>
              <p className="text-text-secondary text-sm">
                Active community presence and comprehensive documentation about the project's
                privacy features and technology.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-background-tertiary pt-6">
          <h2 className="text-2xl font-bold text-text-primary mb-6">
            Required Information
          </h2>

          <div className="bg-background-tertiary rounded-lg p-6 mb-6">
            <p className="text-text-secondary mb-4">
              Please include the following information in your listing request:
            </p>
            <ul className="space-y-2 text-text-secondary text-sm">
              <li className="flex items-start">
                <span className="text-accent-green mr-2">•</span>
                <span>Coin name, ticker symbol, and logo (PNG, min 256x256px)</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent-green mr-2">•</span>
                <span>Official website URL and blockchain explorer URL</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent-green mr-2">•</span>
                <span>Detailed description of privacy features (max 500 characters)</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent-green mr-2">•</span>
                <span>Exchange listings and API endpoints for price data</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent-green mr-2">•</span>
                <span>Current circulating supply and total supply</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent-green mr-2">•</span>
                <span>Links to GitHub repository, whitepaper, and community channels</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent-green mr-2">•</span>
                <span>Any additional relevant information about the project</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="bg-gradient-to-br from-background-secondary to-background-tertiary rounded-xl border border-accent-green/20 p-8 text-center">
        <div className="w-16 h-16 bg-accent-green rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-background-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>

        <h2 className="text-2xl font-bold text-text-primary mb-3">
          Ready to Get Listed?
        </h2>
        <p className="text-text-secondary mb-6">
          Send us an email with your coin details and we'll review your submission within 3-5 business days.
        </p>

        <a
          href="mailto:listing@privacymarketcap.com?subject=Coin%20Listing%20Request&body=Please%20include%20all%20the%20required%20information%20listed%20on%20the%20website."
          className="inline-flex items-center px-8 py-4 bg-accent-green text-background-primary font-semibold rounded-lg hover:bg-accent-greenDark transition-colors text-lg"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          Email Listing Request
        </a>

        <p className="text-text-secondary text-sm mt-4">
          listing@privacymarketcap.com
        </p>
      </div>

      {/* FAQ Section */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-text-primary mb-6 text-center">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          <div className="bg-background-secondary rounded-lg border border-background-tertiary p-6">
            <h3 className="font-semibold text-text-primary mb-2">
              Is there a listing fee?
            </h3>
            <p className="text-text-secondary text-sm">
              No, listing on privacymarketcap.com is completely free. We only list legitimate
              privacy-focused projects that meet our requirements.
            </p>
          </div>

          <div className="bg-background-secondary rounded-lg border border-background-tertiary p-6">
            <h3 className="font-semibold text-text-primary mb-2">
              How long does the review process take?
            </h3>
            <p className="text-text-secondary text-sm">
              We typically review submissions within 3-5 business days. If your project meets our
              criteria, we'll contact you to confirm the listing.
            </p>
          </div>

          <div className="bg-background-secondary rounded-lg border border-background-tertiary p-6">
            <h3 className="font-semibold text-text-primary mb-2">
              Can I update my coin's information after listing?
            </h3>
            <p className="text-text-secondary text-sm">
              Yes, you can request updates to your coin's information at any time by emailing us.
              We'll review and implement approved changes promptly.
            </p>
          </div>

          <div className="bg-background-secondary rounded-lg border border-background-tertiary p-6">
            <h3 className="font-semibold text-text-primary mb-2">
              What if my coin doesn't meet all requirements?
            </h3>
            <p className="text-text-secondary text-sm">
              We evaluate each submission on a case-by-case basis. If your project shows promise
              but doesn't meet all criteria yet, we may provide feedback on what needs to be
              improved for future consideration.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
