
import { useEffect, useMemo, useState } from 'react'
import { supabase } from '../../lib/supabase'
import './GuestPostDashboard.css'

const BADGE_THEMES = [
  { bg: '#fff1f2', color: '#e11d48' },
  { bg: '#ecfdf5', color: '#059669' },
  { bg: '#eff6ff', color: '#1d4ed8' },
  { bg: '#fef2f2', color: '#dc2626' },
  { bg: '#eef2ff', color: '#4338ca' },
  { bg: '#f5f3ff', color: '#6d28d9' },
  { bg: '#fffbeb', color: '#b45309' },
  { bg: '#ecfeff', color: '#0e7490' },
  { bg: '#fdf2f8', color: '#be185d' },
  { bg: '#f1f5f9', color: '#0f172a' },
]

const ITEMS_PER_PAGE = 20

function formatUpdatedDate(date = new Date()) {
  const day = String(date.getDate()).padStart(2, '0')
  const months = [
    'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN',
    'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'
  ]
  return `${day} ${months[date.getMonth()]} ${date.getFullYear()}`
}

function getDomainMonogram(domain) {
  const clean = String(domain || '')
    .replace(/^www\./i, '')
    .split('.')[0] || 'GP'

  const letters = clean.replace(/[^a-zA-Z0-9]/g, '').toUpperCase()
  return (letters.slice(0, 2) || 'GP').padEnd(1, 'G')
}

function getBadgeTheme(index) {
  return BADGE_THEMES[index % BADGE_THEMES.length]
}

function normalizeCountry(raw) {
  const value = String(raw || '').trim()
  if (!value) return 'USA'

  const lower = value.toLowerCase()

  const countries = {
    us: 'USA',
    usa: 'USA',
    'united states': 'USA',
    'u.s.a': 'USA',
    in: 'IND',
    ind: 'IND',
    india: 'IND',
    uk: 'UK',
    gb: 'UK',
    gbr: 'UK',
    'united kingdom': 'UK',
    england: 'UK',
    de: 'Germany',
    deu: 'Germany',
    germany: 'Germany',
    br: 'Brazil',
    bra: 'Brazil',
    brazil: 'Brazil',
    ca: 'Canada',
    can: 'Canada',
    canada: 'Canada',
    au: 'Australia',
    aus: 'Australia',
    australia: 'Australia',
    ae: 'UAE',
    uae: 'UAE',
    'united arab emirates': 'UAE',
    fr: 'France',
    fra: 'France',
    france: 'France',
  }

  return countries[lower] || value
}

function formatTrafficNumber(num) {
  if (!num || num <= 0) return '—'

  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1).replace(/\.0$/, '')}M`
  }

  if (num >= 1000) {
    return `${(num / 1000).toFixed(1).replace(/\.0$/, '')}K`
  }

  return String(num)
}

function parseTraffic(raw) {
  const str = String(raw ?? '').trim()

  if (!str || str === '-' || str === '—' || str.toLowerCase() === 'n/a') {
    return { traffic: 0, trafficLabel: '—' }
  }

  const cleaned = str.replace(/,/g, '').toUpperCase()
  const match = cleaned.match(/^([\d.]+)\s*([KMB])?$/)

  if (!match) {
    const digits = Number(cleaned.replace(/[^\d.]/g, ''))

    if (!Number.isFinite(digits) || digits <= 0) {
      return { traffic: 0, trafficLabel: '—' }
    }

    const traffic = Math.round(digits)

    return {
      traffic,
      trafficLabel: formatTrafficNumber(traffic),
    }
  }

  let num = parseFloat(match[1])
  const unit = match[2]

  if (unit === 'K') num *= 1000
  else if (unit === 'M') num *= 1000000
  else if (unit === 'B') num *= 1000000000

  const traffic = Math.round(num)

  return {
    traffic,
    trafficLabel: formatTrafficNumber(traffic),
  }
}

function parseMetricNumber(raw) {
  if (raw === null || raw === undefined || raw === '') return 0

  const n = Number(String(raw).replace(/,/g, '').trim())

  if (!Number.isFinite(n)) return 0

  return Math.max(0, Math.min(100, n))
}

function cleanDomainName(raw) {
  return String(raw || '')
    .trim()
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .split('/')[0]
    .trim()
}

function CountryFlag({ country }) {
  const flags = {
    USA: '🇺🇸',
    IND: '🇮🇳',
    UK: '🇬🇧',
    Germany: '🇩🇪',
    Brazil: '🇧🇷',
    Canada: '🇨🇦',
    Australia: '🇦🇺',
    UAE: '🇦🇪',
    France: '🇫🇷',
  }

  return (
    <span
      className="gpd-country-fallback"
      role="img"
      aria-label={country}
    >
      {flags[country] || country.slice(0, 2).toUpperCase()}
    </span>
  )
}

export default function GuestPostDashboard({ onNavigate }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCountry, setSelectedCountry] = useState('All Countries')
  const [selectedNiche, setSelectedNiche] = useState('All Niches')
  const [sortBy, setSortBy] = useState('default')
  const [currentPage, setCurrentPage] = useState(1)

  const [updatedDate, setUpdatedDate] = useState(() => formatUpdatedDate())
  const [inventorySites, setInventorySites] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  // Fetch websites directly from Supabase.
  useEffect(() => {
    let isMounted = true

    async function fetchInventory() {
      if (isMounted) {
        setLoading(true)
        setLoadError('')
      }

      const { data, error } = await supabase
        .from('websites')
        .select('*')
        .order('domain', { ascending: true })

      if (!isMounted) return

      if (error) {
        console.error('Supabase inventory error:', error)
        setLoadError(error.message)
        setLoading(false)
        return
      }

      const mappedSites = (data || [])
        .map((item, index) => {
          const domain = cleanDomainName(item.domain)
          const theme = getBadgeTheme(index)

          const { traffic, trafficLabel } = parseTraffic(
            item.organic_traffic
          )

          return {
            id: item.id ?? domain,
            domain,
            type: 'Guest Post',
            badge: getDomainMonogram(domain),
            badgeBg: theme.bg,
            badgeColor: theme.color,
            da: parseMetricNumber(item.da),
            dr: parseMetricNumber(item.domain_rating),
            traffic,
            trafficLabel,
            country: normalizeCountry(item.country),
            niche: item.category || 'General',
            dofollow:
              item.do_follow_links !== null &&
                item.do_follow_links !== undefined &&
                item.do_follow_links !== ''
                ? `${item.do_follow_links} Links (Max)`
                : '2 Links (Max)',
            tat: item.tat || 'Instant',
          }
        })
        .filter((site) => site.domain)

      setInventorySites(mappedSites)
      setLoading(false)
    }

    fetchInventory()

    // Listen for Admin database changes.
    const channel = supabase
      .channel('public-websites-inventory')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'websites',
        },
        () => {
          fetchInventory()
        }
      )
      .subscribe((status) => {
        if (status === 'CHANNEL_ERROR') {
          console.error('Supabase Realtime subscription error')
        }
      })

    return () => {
      isMounted = false
      supabase.removeChannel(channel)
    }
  }, [])

  // Update displayed date.
  useEffect(() => {
    const timer = window.setInterval(() => {
      const nextDate = formatUpdatedDate()
      setUpdatedDate((prev) => (prev === nextDate ? prev : nextDate))
    }, 60000)

    return () => window.clearInterval(timer)
  }, [])

  // Country filter options.
  const countries = useMemo(
    () => [
      'All Countries',
      ...new Set(inventorySites.map((item) => item.country)),
    ],
    [inventorySites]
  )

  // Niche filter options.
  const niches = useMemo(
    () => [
      'All Niches',
      ...new Set(inventorySites.map((item) => item.niche)),
    ],
    [inventorySites]
  )

  // Search, filters and sorting.
  const filteredSites = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    let list = inventorySites.filter((site) => {
      if (
        query &&
        !site.domain.toLowerCase().includes(query) &&
        !site.niche.toLowerCase().includes(query) &&
        !site.country.toLowerCase().includes(query)
      ) {
        return false
      }

      if (
        selectedCountry !== 'All Countries' &&
        site.country !== selectedCountry
      ) {
        return false
      }

      if (
        selectedNiche !== 'All Niches' &&
        site.niche !== selectedNiche
      ) {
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
      list = [...list].sort((a, b) =>
        a.domain.localeCompare(b.domain)
      )
    }

    return list
  }, [
    inventorySites,
    searchQuery,
    selectedCountry,
    selectedNiche,
    sortBy,
  ])

  // Pagination.
  const totalPages = Math.max(
    1,
    Math.ceil(filteredSites.length / ITEMS_PER_PAGE)
  )

  const safePage = Math.min(currentPage, totalPages)

  const visibleSites = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE
    return filteredSites.slice(start, start + ITEMS_PER_PAGE)
  }, [filteredSites, safePage])

  function handleResetFilters() {
    setSearchQuery('')
    setSelectedCountry('All Countries')
    setSelectedNiche('All Niches')
    setSortBy('default')
    setCurrentPage(1)
  }

  // Request price functionality.
  function handleRequestPrice(site) {
    try {
      window.sessionStorage.setItem(
        'adsvangers_quote_site',
        JSON.stringify({
          domain: site.domain,
          da: site.da,
          dr: site.dr,
          traffic: site.trafficLabel,
          niche: site.niche,
        })
      )
    } catch {
      // Ignore storage errors.
    }

    if (onNavigate) {
      onNavigate('contact')
    } else {
      window.location.hash = 'contact'
    }
  }

  return (
    <section
      className="gpd-section"
      aria-label="Guest Post Inventory Dashboard"
    >
      <div className="gpd-shell">
        <div className="gpd-card">

          {/* Toolbar */}
          <div className="gpd-toolbar">
            <div className="gpd-search-wrap">
              <span className="gpd-search-icon" aria-hidden="true">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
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
              {countries.map((country) => (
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
              {niches.map((niche) => (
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
              <option value="traffic-desc">
                Traffic: High to Low
              </option>
              <option value="az">Domain: A–Z</option>
            </select>

            <button
              type="button"
              className="gpd-reset-btn"
              onClick={handleResetFilters}
            >
              Reset
            </button>
          </div>

          {/* Status Bar */}
          <div className="gpd-status-bar">
            <div className="gpd-status-left">
              <strong className="gpd-status-count">
                {loading
                  ? 'Loading...'
                  : `${filteredSites.length} Sites Found`}
              </strong>

              <span
                className="gpd-live-dot"
                aria-hidden="true"
              />

              <span className="gpd-live-label">
                Live Inventory
              </span>
            </div>

            <div className="gpd-metrics-pill">
              <span
                className="gpd-metrics-dot"
                aria-hidden="true"
              />

              <span>
                SEO METRICS: <strong>MOZ DA</strong> &bull;{' '}
                <strong>AHREFS DR &amp; ORGANIC TRAFFIC</strong>
                {' '}&bull; UPDATED{' '}
                <strong className="gpd-metrics-date">
                  {updatedDate}
                </strong>
              </span>
            </div>
          </div>

          {/* Website Table */}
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
                {loading ? (
                  <tr>
                    <td colSpan="10" className="gpd-empty-cell">
                      Loading websites from AdsVangers inventory...
                    </td>
                  </tr>
                ) : loadError ? (
                  <tr>
                    <td colSpan="10" className="gpd-empty-cell">
                      Unable to load websites: {loadError}
                    </td>
                  </tr>
                ) : visibleSites.length > 0 ? (
                  visibleSites.map((site, idx) => {
                    const rowNumber =
                      (safePage - 1) * ITEMS_PER_PAGE + idx + 1

                    return (
                      <tr key={`${site.id}-${site.domain}`}>
                        <td className="gpd-col-num">
                          {rowNumber}
                        </td>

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
                              <span className="gpd-site-domain">
                                {site.domain}
                              </span>

                              <span className="gpd-site-type">
                                {site.type}
                              </span>
                            </div>
                          </div>
                        </td>

                        <td>
                          <div className="gpd-metric-cell">
                            <span className="gpd-metric-val">
                              {site.da}
                            </span>

                            <span
                              className="gpd-metric-bar"
                              aria-hidden="true"
                            >
                              <span
                                className="gpd-metric-fill"
                                style={{
                                  width: `${Math.min(site.da, 100)}%`,
                                }}
                              />
                            </span>
                          </div>
                        </td>

                        <td>
                          <div className="gpd-metric-cell">
                            <span className="gpd-metric-val">
                              {site.dr}
                            </span>

                            <span
                              className="gpd-metric-bar"
                              aria-hidden="true"
                            >
                              <span
                                className="gpd-metric-fill gpd-metric-fill--dr"
                                style={{
                                  width: `${Math.min(site.dr, 100)}%`,
                                }}
                              />
                            </span>
                          </div>
                        </td>

                        <td className="gpd-col-traffic">
                          {site.trafficLabel}
                        </td>

                        <td>
                          <span className="gpd-country-cell">
                            <CountryFlag country={site.country} />
                            <span>{site.country}</span>
                          </span>
                        </td>

                        <td>
                          <span className="gpd-niche-pill">
                            {site.niche}
                          </span>
                        </td>

                        <td className="gpd-col-dofollow">
                          {site.dofollow}
                        </td>

                        <td className="gpd-col-tat">
                          {site.tat}
                        </td>

                        <td>
                          <button
                            type="button"
                            className="gpd-request-btn"
                            onClick={() => handleRequestPrice(site)}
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
                        onClick={handleResetFilters}
                      >
                        Reset
                      </button>{' '}
                      to view all {inventorySites.length} sites.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        {!loading && !loadError && totalPages > 1 && (
          <nav
            className="gpd-pagination"
            aria-label="Inventory pagination"
          >
            <button
              type="button"
              className="gpd-page-btn"
              disabled={safePage === 1}
              onClick={() => setCurrentPage(safePage - 1)}
            >
              Previous
            </button>

            {Array.from(
              { length: totalPages },
              (_, index) => {
                const pageNum = index + 1
                const isCurrent = pageNum === safePage

                return (
                  <button
                    key={pageNum}
                    type="button"
                    aria-current={
                      isCurrent ? 'page' : undefined
                    }
                    className={`gpd-page-btn gpd-page-num ${isCurrent ? 'is-active' : ''
                      }`}
                    onClick={() => setCurrentPage(pageNum)}
                  >
                    {pageNum}
                  </button>
                )
              }
            )}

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
    </section>
  )
}
