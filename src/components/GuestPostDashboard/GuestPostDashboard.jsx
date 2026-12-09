import { useMemo, useState } from 'react'
import './GuestPostDashboard.css'

const INVENTORY_SITES = [
  { id: 1, domain: 'CloudsMagazine.co.uk', type: 'Guest Post', badge: 'CM', badgeBg: '#fff1f2', badgeColor: '#e11d48', da: 12, dr: 72, traffic: 14800, trafficLabel: '14.8K', country: 'USA', flag: '🇺🇸', niche: 'General', dofollow: '2 Links (Max)', tat: 'Instant' },
  { id: 2, domain: 'OftensMagazine.com', type: 'Guest Post', badge: 'OM', badgeBg: '#ecfdf5', badgeColor: '#059669', da: 40, dr: 51, traffic: 4300, trafficLabel: '4.3K', country: 'USA', flag: '🇺🇸', niche: 'General', dofollow: '2 Links (Max)', tat: 'Instant' },
  { id: 3, domain: 'DailycelebMagazine.com', type: 'Guest Post', badge: 'DC', badgeBg: '#f1f5f9', badgeColor: '#0f172a', da: 41, dr: 63, traffic: 5800, trafficLabel: '5.8K', country: 'USA', flag: '🇺🇸', niche: 'General', dofollow: '2 Links (Max)', tat: 'Instant' },
  { id: 4, domain: 'PromiWelt.at', type: 'Guest Post', badge: 'PW', badgeBg: '#fef2f2', badgeColor: '#dc2626', da: 33, dr: 45, traffic: 9200, trafficLabel: '9.2K', country: 'Germany', flag: '🇩🇪', niche: 'General', dofollow: '2 Links (Max)', tat: 'Instant' },
  { id: 5, domain: 'Differro.com', type: 'Guest Post', badge: 'D', badgeBg: '#f3f4f6', badgeColor: '#1f2937', da: 54, dr: 17, traffic: 5900, trafficLabel: '5.9K', country: 'USA', flag: '🇺🇸', niche: 'General', dofollow: '2 Links (Max)', tat: 'Instant' },
  { id: 6, domain: 'Nicklify.com', type: 'Guest Post', badge: 'N', badgeBg: '#eff6ff', badgeColor: '#1d4ed8', da: 9, dr: 50, traffic: 0, trafficLabel: '—', country: 'USA', flag: '🇺🇸', niche: 'General', dofollow: '2 Links (Max)', tat: 'Instant' },
  { id: 7, domain: 'Giftiixa.com', type: 'Guest Post', badge: 'G', badgeBg: '#fdf2f8', badgeColor: '#be185d', da: 10, dr: 64, traffic: 0, trafficLabel: '—', country: 'USA', flag: '🇺🇸', niche: 'General', dofollow: '2 Links (Max)', tat: 'Instant' },
  { id: 8, domain: 'TextzFlow.com', type: 'Guest Post', badge: 'TF', badgeBg: '#0f172a', badgeColor: '#ffffff', da: 65, dr: 67, traffic: 5700, trafficLabel: '5.7K', country: 'USA', flag: '🇺🇸', niche: 'General', dofollow: '2 Links (Max)', tat: 'Instant' },
  { id: 9, domain: 'BlessingSuper.com', type: 'Guest Post', badge: 'BS', badgeBg: '#fefce8', badgeColor: '#854d0e', da: 58, dr: 63, traffic: 14800, trafficLabel: '14.8K', country: 'IND', flag: '🇮🇳', niche: 'General', dofollow: '2 Links (Max)', tat: 'Instant' },
  { id: 10, domain: 'NafQeen.com', type: 'Guest Post', badge: 'NQ', badgeBg: '#fffbeb', badgeColor: '#b45309', da: 61, dr: 43, traffic: 11500, trafficLabel: '11.5K', country: 'IND', flag: '🇮🇳', niche: 'Lifestyle', dofollow: '2 Links (Max)', tat: 'Instant' },
  { id: 11, domain: 'AttitudeVibes.com', type: 'Guest Post', badge: 'AV', badgeBg: '#f0f9ff', badgeColor: '#0369a1', da: 55, dr: 59, traffic: 19100, trafficLabel: '19.1K', country: 'IND', flag: '🇮🇳', niche: 'General', dofollow: '2 Links (Max)', tat: 'Instant' },
  { id: 12, domain: 'UAEDiscoveries.com', type: 'Guest Post', badge: 'UD', badgeBg: '#ecfeff', badgeColor: '#0e7490', da: 53, dr: 58, traffic: 8300, trafficLabel: '8.3K', country: 'IND', flag: '🇮🇳', niche: 'General', dofollow: '2 Links (Max)', tat: 'Instant' },
  { id: 13, domain: 'Captioncates.com', type: 'Guest Post', badge: 'C', badgeBg: '#fdf2f8', badgeColor: '#db2777', da: 52, dr: 60, traffic: 1100, trafficLabel: '1.1K', country: 'USA', flag: '🇺🇸', niche: 'General', dofollow: '2 Links (Max)', tat: 'Instant' },
  { id: 14, domain: 'UltraAiGuide.com', type: 'Guest Post', badge: 'UA', badgeBg: '#eef2ff', badgeColor: '#4338ca', da: 61, dr: 51, traffic: 648, trafficLabel: '648', country: 'IND', flag: '🇮🇳', niche: 'SaaS, AI & Tech', dofollow: '2 Links (Max)', tat: 'Instant' },
  { id: 15, domain: 'OPMeasurement.com', type: 'Guest Post', badge: 'OP', badgeBg: '#f5f3ff', badgeColor: '#6d28d9', da: 59, dr: 50, traffic: 4300, trafficLabel: '4.3K', country: 'USA', flag: '🇺🇸', niche: 'General', dofollow: '2 Links (Max)', tat: 'Instant' },
  { id: 16, domain: 'GroomFade.com', type: 'Guest Post', badge: 'GF', badgeBg: '#f3f4f6', badgeColor: '#111827', da: 58, dr: 67, traffic: 3000, trafficLabel: '3.0K', country: 'USA', flag: '🇺🇸', niche: 'General', dofollow: '2 Links (Max)', tat: 'Instant' },
  { id: 17, domain: 'PetCalmly.com', type: 'Guest Post', badge: 'PC', badgeBg: '#fef2f2', badgeColor: '#b91c1c', da: 60, dr: 59, traffic: 180, trafficLabel: '180', country: 'USA', flag: '🇺🇸', niche: 'Pets & Animals', dofollow: '2 Links (Max)', tat: 'Instant' },
  { id: 18, domain: 'SlangGrammar.com', type: 'Guest Post', badge: 'SG', badgeBg: '#eff6ff', badgeColor: '#2563eb', da: 53, dr: 50, traffic: 2100, trafficLabel: '2.1K', country: 'USA', flag: '🇺🇸', niche: 'General', dofollow: '2 Links (Max)', tat: 'Instant' },
  { id: 19, domain: 'EspacoInvisivelFF.org', type: 'Guest Post', badge: 'EI', badgeBg: '#fef9c3', badgeColor: '#a16207', da: 14, dr: 26, traffic: 2500, trafficLabel: '2.5K', country: 'Brazil', flag: '🇧🇷', niche: 'General', dofollow: '2 Links (Max)', tat: 'Instant' },
  { id: 20, domain: 'EathsHours.com', type: 'Guest Post', badge: 'EH', badgeBg: '#ecfdf5', badgeColor: '#047857', da: 56, dr: 64, traffic: 18800, trafficLabel: '18.8K', country: 'USA', flag: '🇺🇸', niche: 'General', dofollow: '2 Links (Max)', tat: 'Instant' },
  { id: 21, domain: 'TechOrbitPulse.com', type: 'Guest Post', badge: 'TO', badgeBg: '#eff6ff', badgeColor: '#1d4ed8', da: 64, dr: 68, traffic: 22400, trafficLabel: '22.4K', country: 'USA', flag: '🇺🇸', niche: 'SaaS, AI & Tech', dofollow: '2 Links (Max)', tat: '24 Hours' },
  { id: 22, domain: 'FinScaleDigest.co.uk', type: 'Guest Post', badge: 'FS', badgeBg: '#ecfdf5', badgeColor: '#047857', da: 58, dr: 62, traffic: 16200, trafficLabel: '16.2K', country: 'UK', flag: '🇬🇧', niche: 'Business & Finance', dofollow: '2 Links (Max)', tat: 'Instant' },
  { id: 23, domain: 'GrowthMetricHub.com', type: 'Guest Post', badge: 'GM', badgeBg: '#fff7ed', badgeColor: '#c2410c', da: 51, dr: 57, traffic: 9800, trafficLabel: '9.8K', country: 'USA', flag: '🇺🇸', niche: 'Digital Marketing', dofollow: '2 Links (Max)', tat: 'Instant' },
  { id: 24, domain: 'NordicTrendJournal.de', type: 'Guest Post', badge: 'NT', badgeBg: '#f1f5f9', badgeColor: '#0f172a', da: 46, dr: 54, traffic: 7400, trafficLabel: '7.4K', country: 'Germany', flag: '🇩🇪', niche: 'Business & Finance', dofollow: '1 Link (Max)', tat: '24 Hours' },
  { id: 25, domain: 'RankForgeDaily.com', type: 'Guest Post', badge: 'RF', badgeBg: '#eef2ff', badgeColor: '#4338ca', da: 62, dr: 65, traffic: 13500, trafficLabel: '13.5K', country: 'USA', flag: '🇺🇸', niche: 'Digital Marketing', dofollow: '2 Links (Max)', tat: 'Instant' },
  { id: 26, domain: 'CloudStackInsider.io', type: 'Guest Post', badge: 'CS', badgeBg: '#ecfeff', badgeColor: '#0e7490', da: 57, dr: 69, traffic: 27900, trafficLabel: '27.9K', country: 'USA', flag: '🇺🇸', niche: 'SaaS, AI & Tech', dofollow: '2 Links (Max)', tat: '24 Hours' },
  { id: 27, domain: 'BrightWellLiving.co.uk', type: 'Guest Post', badge: 'BW', badgeBg: '#f0fdf4', badgeColor: '#15803d', da: 49, dr: 53, traffic: 8600, trafficLabel: '8.6K', country: 'UK', flag: '🇬🇧', niche: 'Health & Wellness', dofollow: '2 Links (Max)', tat: 'Instant' },
  { id: 28, domain: 'DesiStartupWire.in', type: 'Guest Post', badge: 'DS', badgeBg: '#fff7ed', badgeColor: '#ea580c', da: 55, dr: 60, traffic: 15400, trafficLabel: '15.4K', country: 'IND', flag: '🇮🇳', niche: 'Business & Finance', dofollow: '2 Links (Max)', tat: 'Instant' },
  { id: 29, domain: 'PawsAndTailGuide.com', type: 'Guest Post', badge: 'PT', badgeBg: '#fef2f2', badgeColor: '#dc2626', da: 44, dr: 49, traffic: 6200, trafficLabel: '6.2K', country: 'USA', flag: '🇺🇸', niche: 'Pets & Animals', dofollow: '2 Links (Max)', tat: 'Instant' },
  { id: 30, domain: 'ModernVentureBrief.com', type: 'Guest Post', badge: 'MV', badgeBg: '#f5f3ff', badgeColor: '#6d28d9', da: 67, dr: 71, traffic: 31200, trafficLabel: '31.2K', country: 'USA', flag: '🇺🇸', niche: 'Business & Finance', dofollow: '2 Links (Max)', tat: '24 Hours' },
  { id: 31, domain: 'VitalPulseJournal.com', type: 'Guest Post', badge: 'VP', badgeBg: '#ecfdf5', badgeColor: '#059669', da: 52, dr: 56, traffic: 10900, trafficLabel: '10.9K', country: 'USA', flag: '🇺🇸', niche: 'Health & Wellness', dofollow: '2 Links (Max)', tat: 'Instant' },
  { id: 32, domain: 'UrbanStyleRoam.com', type: 'Guest Post', badge: 'UR', badgeBg: '#fdf2f8', badgeColor: '#be185d', da: 48, dr: 52, traffic: 7700, trafficLabel: '7.7K', country: 'UK', flag: '🇬🇧', niche: 'Lifestyle', dofollow: '2 Links (Max)', tat: 'Instant' },
  { id: 33, domain: 'PromptCraftLab.ai', type: 'Guest Post', badge: 'PL', badgeBg: '#eef2ff', badgeColor: '#4f46e5', da: 59, dr: 66, traffic: 24500, trafficLabel: '24.5K', country: 'USA', flag: '🇺🇸', niche: 'SaaS, AI & Tech', dofollow: '2 Links (Max)', tat: '24 Hours' },
  { id: 34, domain: 'LatamMarketView.com.br', type: 'Guest Post', badge: 'LM', badgeBg: '#fefce8', badgeColor: '#a16207', da: 42, dr: 47, traffic: 6900, trafficLabel: '6.9K', country: 'Brazil', flag: '🇧🇷', niche: 'General', dofollow: '2 Links (Max)', tat: 'Instant' },
  { id: 35, domain: 'SearchSignalWeekly.com', type: 'Guest Post', badge: 'SS', badgeBg: '#eff6ff', badgeColor: '#2563eb', da: 63, dr: 68, traffic: 19600, trafficLabel: '19.6K', country: 'USA', flag: '🇺🇸', niche: 'Digital Marketing', dofollow: '2 Links (Max)', tat: 'Instant' },
]

const ITEMS_PER_PAGE = 20

const COUNTRIES = ['All Countries', ...new Set(INVENTORY_SITES.map((item) => item.country))]
const NICHES = ['All Niches', ...new Set(INVENTORY_SITES.map((item) => item.niche))]

export default function GuestPostDashboard({ onNavigate }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCountry, setSelectedCountry] = useState('All Countries')
  const [selectedNiche, setSelectedNiche] = useState('All Niches')
  const [sortBy, setSortBy] = useState('default')
  const [currentPage, setCurrentPage] = useState(1)
  const [quoteSite, setQuoteSite] = useState(null)
  const [quoteForm, setQuoteForm] = useState({ name: '', email: '', targetUrl: '' })
  const [quoteSubmitted, setQuoteSubmitted] = useState(false)

  const filteredSites = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    let list = INVENTORY_SITES.filter((site) => {
      if (
        query &&
        !site.domain.toLowerCase().includes(query) &&
        !site.niche.toLowerCase().includes(query) &&
        !site.country.toLowerCase().includes(query)
      ) {
        return false
      }
      if (selectedCountry !== 'All Countries' && site.country !== selectedCountry) {
        return false
      }
      if (selectedNiche !== 'All Niches' && site.niche !== selectedNiche) {
        return false
      }
      return true
    })

    if (sortBy === 'da-desc') {
      list = [...list].sort((a, b) => b.da - a.da)
    } else if (sortBy === 'dr-desc') {
      list = [...list].sort((a, b) => b.dr - a.dr)
    } else if (sortBy === 'traffic-desc') {
      list = [...list].sort((a, b) => b.traffic - a.traffic)
    } else if (sortBy === 'az') {
      list = [...list].sort((a, b) => a.domain.localeCompare(b.domain))
    }

    return list
  }, [searchQuery, selectedCountry, selectedNiche, sortBy])

  const totalPages = Math.max(1, Math.ceil(filteredSites.length / ITEMS_PER_PAGE))
  const safePage = Math.min(currentPage, totalPages)

  const visibleSites = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE
    return filteredSites.slice(start, start + ITEMS_PER_PAGE)
  }, [filteredSites, safePage])

  function handleReset() {
    setSearchQuery('')
    setSelectedCountry('All Countries')
    setSelectedNiche('All Niches')
    setSortBy('default')
    setCurrentPage(1)
  }

  function handleOpenQuote(site) {
    setQuoteSite(site)
    setQuoteSubmitted(false)
    setQuoteForm({ name: '', email: '', targetUrl: '' })
  }

  function handleQuoteSubmit(event) {
    event.preventDefault()
    if (!quoteForm.name.trim() || !quoteForm.email.trim()) return
    setQuoteSubmitted(true)
  }

  return (
    <section className="gpd-section" aria-label="Guest Post Inventory Dashboard">
      <div className="gpd-shell">
        <div className="gpd-card">
          <div className="gpd-toolbar">
            <div className="gpd-search-wrap">
              <span className="gpd-search-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.35-4.35" />
                </svg>
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => {
                  setSearchQuery(event.target.value)
                  setCurrentPage(1)
                }}
                placeholder="Search website or niche..."
                className="gpd-search-input"
                aria-label="Search website or niche"
              />
            </div>

            <select
              value={selectedCountry}
              onChange={(event) => {
                setSelectedCountry(event.target.value)
                setCurrentPage(1)
              }}
              className="gpd-select"
              aria-label="Filter by country"
            >
              {COUNTRIES.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>

            <select
              value={selectedNiche}
              onChange={(event) => {
                setSelectedNiche(event.target.value)
                setCurrentPage(1)
              }}
              className="gpd-select"
              aria-label="Filter by niche"
            >
              {NICHES.map((niche) => (
                <option key={niche} value={niche}>
                  {niche}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(event) => {
                setSortBy(event.target.value)
                setCurrentPage(1)
              }}
              className="gpd-select"
              aria-label="Sort websites"
            >
              <option value="default">Sort By</option>
              <option value="da-desc">DA: High to Low</option>
              <option value="dr-desc">DR: High to Low</option>
              <option value="traffic-desc">Traffic: High to Low</option>
              <option value="az">Domain: A–Z</option>
            </select>

            <button type="button" className="gpd-reset-btn" onClick={handleReset}>
              Reset
            </button>
          </div>

          <div className="gpd-status-bar">
            <div className="gpd-status-left">
              <strong className="gpd-status-count">
                {filteredSites.length} Sites Found
              </strong>
              <span className="gpd-live-dot" aria-hidden="true" />
              <span className="gpd-live-label">Live Inventory</span>
            </div>

            <div className="gpd-metrics-pill">
              <span className="gpd-metrics-dot" aria-hidden="true" />
              <span>
                SEO METRICS: <strong>MOZ DA</strong> &bull;{' '}
                <strong>AHREFS DR &amp; ORGANIC TRAFFIC</strong> &bull; UPDATED{' '}
                <strong className="gpd-metrics-date">09 DEC 2026</strong>
              </span>
            </div>
          </div>

          <div className="gpd-table-wrap">
            <table className="gpd-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>WEBSITE</th>
                  <th>DA</th>
                  <th>DR</th>
                  <th>TRAFFIC</th>
                  <th>COUNTRY</th>
                  <th>NICHE</th>
                  <th>DOFOLLOW</th>
                  <th>TAT</th>
                  <th>REQUEST PRICE</th>
                </tr>
              </thead>
              <tbody>
                {visibleSites.length > 0 ? (
                  visibleSites.map((site, idx) => {
                    const rowNumber = (safePage - 1) * ITEMS_PER_PAGE + idx + 1
                    return (
                      <tr key={site.id}>
                        <td className="gpd-col-num">{rowNumber}</td>
                        <td>
                          <div className="gpd-site-cell">
                            <span
                              className="gpd-site-badge"
                              style={{
                                backgroundColor: site.badgeBg,
                                color: site.badgeColor,
                              }}
                              aria-hidden="true"
                            >
                              {site.badge}
                            </span>
                            <div className="gpd-site-meta">
                              <span className="gpd-site-domain">{site.domain}</span>
                              <span className="gpd-site-type">{site.type}</span>
                            </div>
                          </div>
                        </td>
                        <td>
                          <div className="gpd-metric-cell">
                            <span className="gpd-metric-val">{site.da}</span>
                            <span className="gpd-metric-bar" aria-hidden="true">
                              <span
                                className="gpd-metric-fill"
                                style={{ width: `${Math.min(site.da, 100)}%` }}
                              />
                            </span>
                          </div>
                        </td>
                        <td>
                          <div className="gpd-metric-cell">
                            <span className="gpd-metric-val">{site.dr}</span>
                            <span className="gpd-metric-bar" aria-hidden="true">
                              <span
                                className="gpd-metric-fill gpd-metric-fill--dr"
                                style={{ width: `${Math.min(site.dr, 100)}%` }}
                              />
                            </span>
                          </div>
                        </td>
                        <td className="gpd-col-traffic">{site.trafficLabel}</td>
                        <td>
                          <span className="gpd-country-cell">
                            <span aria-hidden="true">{site.flag}</span>
                            <span>{site.country}</span>
                          </span>
                        </td>
                        <td>
                          <span className="gpd-niche-pill">{site.niche}</span>
                        </td>
                        <td className="gpd-col-dofollow">{site.dofollow}</td>
                        <td className="gpd-col-tat">{site.tat}</td>
                        <td>
                          <button
                            type="button"
                            className="gpd-request-btn"
                            onClick={() => handleOpenQuote(site)}
                          >
                            REQUEST PRICE
                          </button>
                        </td>
                      </tr>
                    )
                  })
                ) : (
                  <tr>
                    <td colSpan="10" className="gpd-empty-cell">
                      No websites matched your filters. Click{' '}
                      <button
                        type="button"
                        className="gpd-empty-reset"
                        onClick={handleReset}
                      >
                        Reset
                      </button>{' '}
                      to view all 35 sites.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {totalPages > 1 && (
          <nav className="gpd-pagination" aria-label="Inventory pagination">
            <button
              type="button"
              className="gpd-page-btn"
              disabled={safePage === 1}
              onClick={() => setCurrentPage(safePage - 1)}
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, index) => {
              const pageNum = index + 1
              const isCurrent = pageNum === safePage
              return (
                <button
                  key={pageNum}
                  type="button"
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`gpd-page-btn gpd-page-num ${isCurrent ? 'is-active' : ''}`}
                  onClick={() => setCurrentPage(pageNum)}
                >
                  {pageNum}
                </button>
              )
            })}

            <button
              type="button"
              className="gpd-page-btn"
              disabled={safePage === totalPages}
              onClick={() => setCurrentPage(safePage + 1)}
            >
              Next
            </button>
          </nav>
        )}
      </div>

      {quoteSite && (
        <div
          className="gpd-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Request price for ${quoteSite.domain}`}
          onClick={() => setQuoteSite(null)}
        >
          <div className="gpd-modal" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="gpd-modal-close"
              aria-label="Close modal"
              onClick={() => setQuoteSite(null)}
            >
              &times;
            </button>

            <span className="gpd-modal-eyebrow">GUEST POST QUOTE</span>
            <h3 className="gpd-modal-title">{quoteSite.domain}</h3>
            <p className="gpd-modal-stats">
              DA: <strong>{quoteSite.da}</strong> &bull; DR:{' '}
              <strong>{quoteSite.dr}</strong> &bull; Traffic:{' '}
              <strong>{quoteSite.trafficLabel}</strong> &bull; {quoteSite.dofollow}
            </p>

            {quoteSubmitted ? (
              <div className="gpd-modal-success" role="status">
                <p>
                  Thank you, <strong>{quoteForm.name}</strong>! Your price request
                  for <strong>{quoteSite.domain}</strong> has been received. Our
                  team will reply to <strong>{quoteForm.email}</strong> shortly.
                </p>
                <div className="gpd-modal-actions">
                  <button
                    type="button"
                    className="gpd-request-btn"
                    onClick={() => setQuoteSite(null)}
                  >
                    Back to Inventory
                  </button>
                  {onNavigate && (
                    <button
                      type="button"
                      className="gpd-reset-btn"
                      onClick={() => onNavigate('contact')}
                    >
                      Open Contact Page
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <form className="gpd-modal-form" onSubmit={handleQuoteSubmit}>
                <label className="gpd-modal-field">
                  <span>Your Name *</span>
                  <input
                    type="text"
                    required
                    value={quoteForm.name}
                    onChange={(event) =>
                      setQuoteForm((prev) => ({ ...prev, name: event.target.value }))
                    }
                    placeholder="John Doe"
                  />
                </label>

                <label className="gpd-modal-field">
                  <span>Email Address *</span>
                  <input
                    type="email"
                    required
                    value={quoteForm.email}
                    onChange={(event) =>
                      setQuoteForm((prev) => ({ ...prev, email: event.target.value }))
                    }
                    placeholder="you@company.com"
                  />
                </label>

                <label className="gpd-modal-field">
                  <span>Target Website / Anchor URL</span>
                  <input
                    type="url"
                    value={quoteForm.targetUrl}
                    onChange={(event) =>
                      setQuoteForm((prev) => ({
                        ...prev,
                        targetUrl: event.target.value,
                      }))
                    }
                    placeholder="https://yourdomain.com/service"
                  />
                </label>

                <button type="submit" className="gpd-modal-submit">
                  Send Price Request
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
