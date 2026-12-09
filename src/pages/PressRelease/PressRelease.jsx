import { useMemo, useState } from 'react'
import SplitTextHeading from '../../components/SplitText/SplitTextHeading'
import servicesTech from '../../images/services-tech.jpg'
import prFaqIcon from '../../images/pr-faq-icon.png'
import PrBrandLogo from './PrBrandLogo'
import './PressRelease.css'

const PR_PACKAGES = [
  { id: 'yahoo-finance', brand: 'yahoo!finance', title: 'Yahoo Press Release 100+ Distribution', type: 'PR', country: 'United States', outlet: 'Yahoo / Yahoo Finance', price: 71, tags: ['Yahoo Press Release 100+'] },
  { id: 'yahoo-bi-200', brand: 'Yahoo + Business Insider + 200', title: 'Yahoo + Business Insider + 200 outlets', type: 'PR', country: 'WorldWide', outlet: 'Business Insider', price: 110, tags: ['Yahoo + Business Insider'] },
  { id: 'apnews-100', brand: 'APnews + 100 Outlets', title: 'APnews + 100 Outlets', type: 'PR', country: 'United States', outlet: 'AP News', price: 58, tags: ['APnews + 100 Outlets'] },
  { id: 'silver-dist', brand: 'Silver Distribution', title: 'Silver Distribution Package', type: 'PR', country: 'WorldWide', outlet: 'Other', price: 30, tags: ['Google Inclusion', '150 Guaranteed Placements'] },
  { id: 'gold-dist', brand: 'Gold Distribution', title: 'Gold Distribution Package', type: 'PR', country: 'WorldWide', outlet: 'Other', price: 50, tags: ['Google Inclusion', '300 Guaranteed Placements'] },
  { id: 'diamond-dist', brand: 'DIAMOND', title: 'Diamond Distribution Package', type: 'PR', country: 'WorldWide', outlet: 'Other', price: 42, tags: ['450 Guaranteed Placements', 'Fox Media Outlets'] },
  { id: 'premium-crypto', brand: 'Premium Crypto', title: 'Premium Crypto Starter Package', type: 'Crypto', country: 'WorldWide', outlet: 'Other', price: 49, tags: ['100+ Google Publishers'] },
  { id: 'premium-starter', brand: 'Premium Starter', title: 'Premium Starter Package', type: 'PR', country: 'India', outlet: 'Other', price: 30, tags: ['100+ Google Publishers'] },
  { id: 'us-times-now', brand: 'US Times Now', title: 'US Times Now + 100 Distribution', type: 'PR', country: 'United States', outlet: 'Other', price: 25, tags: ['US Times Now'] },
  { id: 'business-insider-100', brand: 'Business Insider', title: 'Business Insider + 100 Distribution', type: 'PR', country: 'United States', outlet: 'Business Insider', price: 55, tags: ['Business Insider'] },
  { id: 'street-insider-60', brand: 'Street Insider', title: 'Street Insider + 60 Distribution', type: 'PR', country: 'United States', outlet: 'Street Insider', price: 30, tags: ['Street Insider'] },
  { id: 'guaranteed-media', brand: 'Guaranteed Media', title: 'Guaranteed Media Coverage', type: 'PR', country: 'WorldWide', outlet: 'Yahoo / Yahoo Finance', price: 105, tags: ['Accesswire', 'Yahoo Finance'] },
  { id: 'powerful-top', brand: 'Powerful Top', title: 'Powerful Top-Tier PR', type: 'PR', country: 'WorldWide', outlet: 'Yahoo / Yahoo Finance', price: 105, tags: ['Yahoo Finance', 'Business Insider'] },
  { id: 'standard-media', brand: 'Standard Media', title: 'Standard Media Distribution', type: 'PR', country: 'United States', outlet: 'Street Insider', price: 115, tags: ['Street Insider', 'Business Insider'] },
  { id: 'lite-pr-plan', brand: 'Lite PR Plan', title: 'Lite PR Plan', type: 'PR', country: 'United States', outlet: 'Business Insider', price: 116, tags: ['Business Insider', 'Street Insider'] },
  { id: 'ein-presswire', brand: 'EINPRESSWIRE', title: 'EIN Presswire Global Starter Distribution', type: 'PR', country: 'WorldWide', outlet: 'Other', price: 77, tags: ['EINPresswire.com'] },
  { id: 'ein-ap-boost', brand: 'EINPRESSWIRE + AP', title: 'EIN Presswire + AP News Boost Package', type: 'PR', country: 'United States', outlet: 'AP News', price: 85, tags: ['EINPresswire', 'AP News'] },
  { id: 'fortune-authority', brand: 'Fortune Authority Media', title: 'Fortune Authority Media Placement', type: 'PR', country: 'United States', outlet: 'Other', price: 1000, tags: ['Fortune.com'] },
  { id: 'reuters-premium', brand: 'Reuters Global Media', title: 'Reuters Premium Global Media Coverage', type: 'PR', country: 'United Kingdom', outlet: 'Other', price: 1400, tags: ['Reuters.com'] },
  { id: 'investing-com', brand: 'Investing.com', title: 'Investing.com Finance Exposure + 150 Distribution', type: 'Crypto', country: 'WorldWide', outlet: 'Other', price: 250, tags: ['Investing.com + 150 Dist.'] },
  { id: 'barchart', brand: 'barchart', title: 'Barchart Financial Market Distribution', type: 'PR', country: 'United States', outlet: 'Other', price: 50, tags: ['Barchart.com'] },
  { id: 'macau-business', brand: 'MACAU BUSINESS', title: 'Macau News Media PR Package', type: 'Casino', country: 'WorldWide', outlet: 'Other', price: 50, tags: ['Macau News Media'] },
  { id: 'khaleej-times', brand: 'Khaleej Times', title: 'Khaleej Times Press Release Package', type: 'PR', country: 'WorldWide', outlet: 'Other', price: 748, tags: ['Dofollow', 'Khaleej Times'] },
  { id: 'entrepreneur-india', brand: 'Entrepreneur', title: 'Entrepreneur India Press Release Package', type: 'PR', country: 'India', outlet: 'Other', price: 1280, tags: ['No-Follow', '5 days TAT'] },
]

export default function PressRelease({ onNavigate }) {
  const [search, setSearch] = useState('')
  const [selectedTypes, setSelectedTypes] = useState([])
  const [selectedCountries, setSelectedCountries] = useState([])
  const [selectedOutlets, setSelectedOutlets] = useState([])
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [sortBy, setSortBy] = useState('recommended')
  const [page, setPage] = useState(1)
  const [checkedSteps, setCheckedSteps] = useState([])
  const [openFaq, setOpenFaq] = useState(0)
  const perPage = 8

  const toggleStep = (id) => {
    setCheckedSteps((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const toggleFilter = (value, list, setList) => {
    setPage(1)
    setList(list.includes(value) ? list.filter((item) => item !== value) : [...list, value])
  }

  const filteredPackages = useMemo(() => {
    const q = search.trim().toLowerCase()
    let result = PR_PACKAGES.filter((pkg) => {
      if (q && !pkg.title.toLowerCase().includes(q) && !pkg.brand.toLowerCase().includes(q)) {
        return false
      }
      if (selectedTypes.length && !selectedTypes.includes(pkg.type)) return false
      if (selectedCountries.length && !selectedCountries.includes(pkg.country)) return false
      if (selectedOutlets.length && !selectedOutlets.includes(pkg.outlet)) return false
      if (minPrice !== '' && pkg.price < Number(minPrice)) return false
      if (maxPrice !== '' && pkg.price > Number(maxPrice)) return false
      return true
    })

    if (sortBy === 'price-asc') {
      result = [...result].sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-desc') {
      result = [...result].sort((a, b) => b.price - a.price)
    } else if (sortBy === 'az') {
      result = [...result].sort((a, b) => a.title.localeCompare(b.title))
    }

    return result
  }, [search, selectedTypes, selectedCountries, selectedOutlets, minPrice, maxPrice, sortBy])

  const totalPages = Math.max(1, Math.ceil(filteredPackages.length / perPage))
  const currentPage = Math.min(page, totalPages)
  const visiblePackages = filteredPackages.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  )

  return (
    <main className="pr-page" aria-label="Press Release Page">
      <header className="pr-hero">
        <div className="pr-hero__overlay" aria-hidden="true" />
        <div className="pr-hero__inner">
          <SplitTextHeading as="h1" className="pr-hero__title" text="Press Release" />
          <div className="pr-hero__breadcrumb">
            <button
              type="button"
              className="pr-hero__home-btn"
              onClick={() => onNavigate?.('home')}
            >
              Home
            </button>
            <span aria-hidden="true">&rarr;</span>
            <span>Press Release</span>
          </div>
        </div>
      </header>

      <section className="pr-intro">
        <div className="pr-intro__container">
          <span className="pr-intro__eyebrow">PRESS RELEASE DISTRIBUTION</span>
          <SplitTextHeading
            as="h2"
            className="pr-intro__title"
            text="Get Featured on Top Global Media & News Publications"
          />
          <p className="pr-intro__desc">
            Amplify your brand announcement, product launch, or company milestone with guaranteed
            press release distribution across Yahoo Finance, AP News, Business Insider, Reuters,
            and 300+ authoritative news outlets. Build instant credibility, earn high-authority
            backlinks, and reach millions of readers worldwide.
          </p>
        </div>
      </section>

      <section className="pr-catalog" aria-label="Press Release Packages">
        <div className="pr-catalog__container">
          <aside className="pr-filters">
            <h3 className="pr-filters__heading">Filters</h3>
            <input
              type="search"
              className="pr-filters__search"
              placeholder="Search packages, outlets..."
              value={search}
              onChange={(e) => {
                setPage(1)
                setSearch(e.target.value)
              }}
            />

            <div className="pr-filter-group">
              <h4>CONTENT TYPE</h4>
              {['PR', 'Crypto', 'Casino'].map((type) => (
                <label key={type} className="pr-checkbox">
                  <input
                    type="checkbox"
                    checked={selectedTypes.includes(type)}
                    onChange={() => toggleFilter(type, selectedTypes, setSelectedTypes)}
                  />
                  <span>{type}</span>
                </label>
              ))}
            </div>

            <div className="pr-filter-group">
              <h4>COUNTRY</h4>
              {['India', 'WorldWide', 'United States', 'United Kingdom'].map((country) => (
                <label key={country} className="pr-checkbox">
                  <input
                    type="checkbox"
                    checked={selectedCountries.includes(country)}
                    onChange={() => toggleFilter(country, selectedCountries, setSelectedCountries)}
                  />
                  <span>{country}</span>
                </label>
              ))}
            </div>

            <div className="pr-filter-group">
              <h4>PRICE ($)</h4>
              <div className="pr-price-inputs">
                <input
                  type="number"
                  placeholder="Min 25"
                  value={minPrice}
                  onChange={(e) => {
                    setPage(1)
                    setMinPrice(e.target.value)
                  }}
                />
                <input
                  type="number"
                  placeholder="Max 1400"
                  value={maxPrice}
                  onChange={(e) => {
                    setPage(1)
                    setMaxPrice(e.target.value)
                  }}
                />
              </div>
            </div>

            <div className="pr-filter-group">
              <h4>FEATURED OUTLETS</h4>
              {['Yahoo / Yahoo Finance', 'Business Insider', 'Street Insider', 'AP News'].map(
                (outlet) => (
                  <label key={outlet} className="pr-checkbox">
                    <input
                      type="checkbox"
                      checked={selectedOutlets.includes(outlet)}
                      onChange={() => toggleFilter(outlet, selectedOutlets, setSelectedOutlets)}
                    />
                    <span>{outlet}</span>
                  </label>
                )
              )}
            </div>
          </aside>

          <div className="pr-main">
            <div className="pr-toolbar">
              <div className="pr-sort-tabs">
                {[
                  { id: 'recommended', label: 'Recommended' },
                  { id: 'price-asc', label: 'Price: Low to High' },
                  { id: 'price-desc', label: 'Price: High to Low' },
                  { id: 'az', label: 'A–Z' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    className={`pr-sort-tab ${sortBy === tab.id ? 'is-active' : ''}`}
                    onClick={() => setSortBy(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <span className="pr-count">{filteredPackages.length} packages</span>
            </div>

            <div className="pr-grid">
              {visiblePackages.map((pkg) => (
                <article key={pkg.id} className="pr-card">
                  <div className="pr-card__brand-box">
                    <PrBrandLogo id={pkg.id} brand={pkg.brand} />
                  </div>

                  <div className="pr-card__body">
                    <div className="pr-card__top">
                      <div>
                        <h3 className="pr-card__title">{pkg.title}</h3>
                        <span className="pr-card__type">{pkg.type}</span>
                      </div>
                      <div className="pr-card__price-box">
                        <span className="pr-card__price">${pkg.price}</span>
                        <span className="pr-card__per">/ RELEASE</span>
                      </div>
                    </div>

                    <p className="pr-card__summary">
                      Guaranteed press release publication with full live report, {pkg.country}{' '}
                      media syndication, Google News indexing, and instant brand authority boost.
                    </p>

                    <div className="pr-card__pub-details">
                      <div className="pr-card__pub-row">
                        <span>Network</span>
                        <strong>{pkg.outlet !== 'Other' ? pkg.outlet : pkg.brand}</strong>
                      </div>
                      <div className="pr-card__pub-row">
                        <span>Country</span>
                        <strong>{pkg.country}</strong>
                      </div>
                      <div className="pr-card__pub-row">
                        <span>Content type</span>
                        <strong>{pkg.type}</strong>
                      </div>
                      <div className="pr-card__pub-row">
                        <span>Link type</span>
                        <strong>{pkg.tags.includes('Dofollow') ? 'Dofollow' : 'NoFollow'}</strong>
                      </div>
                      <div className="pr-card__pub-row">
                        <span>Backlinks</span>
                        <strong>2</strong>
                      </div>
                      <div className="pr-card__pub-row">
                        <span>Turnaround</span>
                        <strong>3 Days</strong>
                      </div>
                    </div>

                    <div className="pr-card__tags">
                      {pkg.tags.map((tag) => (
                        <span key={tag} className="pr-card__tag">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      className="pr-card__buy-btn"
                      onClick={() => onNavigate?.('contact')}
                    >
                      Buy now - ${pkg.price}
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="pr-pagination">
                <button
                  type="button"
                  className="pr-page-btn"
                  disabled={currentPage === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  &lsaquo; Previous
                </button>
                {Array.from({ length: totalPages }).map((_, idx) => {
                  const num = idx + 1
                  return (
                    <button
                      key={num}
                      type="button"
                      className={`pr-page-btn ${currentPage === num ? 'is-active' : ''}`}
                      onClick={() => setPage(num)}
                    >
                      {num}
                    </button>
                  )
                })}
                <button
                  type="button"
                  className="pr-page-btn"
                  disabled={currentPage === totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                >
                  Next &rsaquo;
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="pr-info-section" aria-labelledby="pr-info-heading">
        <div className="pr-info-section__container">
          <div className="pr-info-section__content">
            <SplitTextHeading
              as="h2"
              id="pr-info-heading"
              className="pr-info-section__title"
              text="What is a Press Release Distribution Service?"
            />

            <p className="pr-info-section__desc">
              <strong>Press release distribution</strong> is the process of sending a company
              announcement to news websites, media publishers, journalists, and online distribution
              networks. Instead of contacting publications individually, a distribution service can
              place your release across a selected network based on the package you purchase.
            </p>

            <h3 className="pr-info-section__sub">
              Businesses commonly use press releases to announce:
            </h3>

            <ul className="pr-info-section__list">
              {[
                'New products or services',
                'Company launches',
                'Funding and investment news',
                'Partnerships and acquisitions',
                'Events and conferences',
                'Awards and milestones',
                'New locations',
                'Research and reports',
                'Executive appointments',
                'Business and brand announcements',
              ].map((item) => (
                <li key={item} className="pr-info-section__item">
                  <span className="pr-info-section__check" aria-hidden="true">
                    &#10003;
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pr-info-section__media">
            <div className="pr-info-section__img-wrap">
              <img
                src={servicesTech}
                alt="Press release writing and media distribution"
                className="pr-info-section__img"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="pr-choose-section" aria-labelledby="pr-choose-heading">
        <div className="pr-choose-section__container">
          <div className="pr-choose-section__header">
            <SplitTextHeading
              as="h2"
              id="pr-choose-heading"
              className="pr-choose-section__title"
              text="How to Choose a Press Release Distribution Service"
            />

            <div className="pr-choose-section__meta">
              <p className="pr-choose-section__sub">
                Before buying a press release package, check what is actually included in the
                listing.
              </p>
              <div className="pr-choose-section__progress-row">
                <span>{checkedSteps.length} of 6 checked</span>
                <span className="pr-choose-section__hint">Tick each one as you review a listing</span>
              </div>
              <div className="pr-choose-section__bar">
                <div
                  className="pr-choose-section__bar-fill"
                  style={{ width: `${(checkedSteps.length / 6) * 100}%` }}
                />
              </div>
            </div>
          </div>

          <div className="pr-choose-grid">
            {[
              {
                id: 'network',
                title: 'Check the Distribution Network',
                desc: 'Look at the specific publishers, news websites, or media networks included in the package.',
              },
              {
                id: 'delivery',
                title: 'Review the Delivery Time',
                desc: 'Check whether the service provides standard or expedited distribution and how long publication normally takes.',
              },
              {
                id: 'requirements',
                title: 'Check Publication Requirements',
                desc: 'Some publishers have requirements related to content, industry, word count, images, links, or newsworthiness.',
              },
              {
                id: 'pricing',
                title: 'Compare Package Pricing',
                desc: 'Compare the total price with the publications and distribution included rather than looking only at the number of outlets.',
              },
              {
                id: 'reporting',
                title: 'Review Reporting',
                desc: 'Check whether the service provides publication URLs, distribution details, screenshots, or another form of completion report.',
              },
              {
                id: 'goal',
                title: 'Match the Package to Your Goal',
                desc: 'A product launch, local announcement, financial update, and general brand announcement may require different distribution options.',
              },
            ].map((step) => {
              const isChecked = checkedSteps.includes(step.id)
              return (
                <article
                  key={step.id}
                  className={`pr-choose-card ${isChecked ? 'is-checked' : ''}`}
                  onClick={() => toggleStep(step.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      toggleStep(step.id)
                    }
                  }}
                >
                  <div className="pr-choose-card__top">
                    <span className="pr-choose-card__icon" aria-hidden="true">
                      &#10003;
                    </span>
                    <span className="pr-choose-card__radio" aria-hidden="true">
                      {isChecked ? '✓' : ''}
                    </span>
                  </div>
                  <h3 className="pr-choose-card__title">{step.title}</h3>
                  <p className="pr-choose-card__desc">{step.desc}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="pr-faq-section" aria-labelledby="pr-faq-heading">
        <div className="pr-faq-section__container">
          <div className="pr-faq-section__left">
            <SplitTextHeading
              as="h2"
              id="pr-faq-heading"
              className="pr-faq-section__title"
              text="Frequently Asked Questions"
            />
            <img
              src={prFaqIcon}
              alt="Frequently Asked Questions"
              className="pr-faq-section__illus"
            />
          </div>

          <div className="pr-faq-section__list">
            {[
              {
                q: 'What is a press release distribution service?',
                a: 'A press release distribution service submits your official company announcement to a curated network of news websites, media outlets, journalists, and search engines—saving you time and ensuring wide, credible visibility.',
              },
              {
                q: 'How much does press release distribution cost?',
                a: 'Our press release packages start at $25 for starter distribution and range up to $1,400 for premium global outlets like Reuters, Fortune, and Yahoo Finance, depending on the network and reach you choose.',
              },
              {
                q: 'Where can I distribute a press release?',
                a: 'You can distribute your release across regional, national, and global networks—including Yahoo Finance, AP News, Business Insider, Street Insider, Investing.com, and 300+ Google-indexed news portals.',
              },
              {
                q: 'Can I choose a specific news website?',
                a: 'Yes. You can filter our catalog by Featured Outlets, Country, or Content Type to pick exact publications like Yahoo Finance, AP News, Business Insider, Khaleej Times, or Entrepreneur India.',
              },
              {
                q: 'Can press release distribution help with SEO?',
                a: 'Yes. Press releases build brand mentions, referral traffic, and authoritative backlinks from high-DR news domains, which strengthen your overall search visibility and brand trust.',
              },
              {
                q: 'How long does press release distribution take?',
                a: 'Most standard packages are published within 2 to 4 business days after final content approval. Some premium editorial outlets may take up to 5 business days.',
              },
              {
                q: 'Can I get a press release written and distributed?',
                a: 'Absolutely. If you do not have a draft ready, our editorial team can write an AP-style, SEO-friendly press release and distribute it across your selected package.',
              },
              {
                q: 'Are press release links always dofollow?',
                a: 'No. Most major news networks (such as Yahoo Finance and AP News) use NoFollow links per editorial policy, while select packages like Khaleej Times include Dofollow links. Every card clearly lists its link type.',
              },
              {
                q: 'Does press release distribution guarantee media coverage?',
                a: 'Yes, our packages include guaranteed placements on the specified distribution outlets, and you receive a complete live-URL report once publication is complete.',
              },
              {
                q: 'How do I choose the right press release package?',
                a: 'Match the package to your goal: use starter or regional packages for local announcements, crypto/finance packages for industry news, and top-tier bundles (Yahoo + Business Insider + AP) for maximum brand authority.',
              },
            ].map((item, idx) => {
              const isOpen = openFaq === idx
              return (
                <div key={item.q} className={`pr-faq-item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="pr-faq-item__btn"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="pr-faq-item__icon" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && <p className="pr-faq-item__answer">{item.a}</p>}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </main>
  )
}
