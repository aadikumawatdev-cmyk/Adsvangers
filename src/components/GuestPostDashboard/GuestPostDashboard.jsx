import { useEffect, useMemo, useState } from 'react'
import defaultCsvText from './guestPostSites.csv?raw'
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

function formatUpdatedDate(date = new Date()) {
  const day = String(date.getDate()).padStart(2, '0')
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']
  const month = months[date.getMonth()]
  const year = date.getFullYear()
  return `${day} ${month} ${year}`
}

function getDomainMonogram(domain) {
  const clean = domain.replace(/^www\./i, '').split('.')[0] || 'GP'
  const caps = clean.match(/[A-Z]/g)
  if (caps && caps.length >= 2) {
    return `${caps[0]}${caps[1]}`
  }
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
  if (lower === 'us' || lower === 'usa' || lower === 'united states' || lower === 'u.s.a') return 'USA'
  if (lower === 'in' || lower === 'ind' || lower === 'india') return 'IND'
  if (lower === 'uk' || lower === 'gb' || lower === 'united kingdom' || lower === 'england') return 'UK'
  if (lower === 'de' || lower === 'deu' || lower === 'germany') return 'Germany'
  if (lower === 'br' || lower === 'bra' || lower === 'brazil') return 'Brazil'
  if (lower === 'ca' || lower === 'can' || lower === 'canada') return 'Canada'
  if (lower === 'au' || lower === 'aus' || lower === 'australia') return 'Australia'
  if (lower === 'ae' || lower === 'uae' || lower === 'united arab emirates') return 'UAE'
  if (lower === 'fr' || lower === 'fra' || lower === 'france') return 'France'
  return value
}

function formatTrafficNumber(num) {
  if (!num || num <= 0) return '—'
  if (num >= 1000000) return `${(num / 1000000).toFixed(1).replace(/\.0$/, '')}M`
  if (num >= 1000) return `${(num / 1000).toFixed(1).replace(/\.0$/, '')}K`
  return String(num)
}

function parseTraffic(raw) {
  const str = String(raw || '').trim()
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
    return { traffic: Math.round(digits), trafficLabel: formatTrafficNumber(digits) }
  }

  let num = parseFloat(match[1])
  const unit = match[2]
  if (unit === 'K') num *= 1000
  else if (unit === 'M') num *= 1000000
  else if (unit === 'B') num *= 1000000000

  const numericTraffic = Math.round(num)
  return {
    traffic: numericTraffic,
    trafficLabel: formatTrafficNumber(numericTraffic),
  }
}

function parseMetricNumber(raw) {
  const n = parseInt(String(raw || '').replace(/[^\d]/g, ''), 10)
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

function parseCsvMatrix(text) {
  const cleanText = String(text || '').replace(/^\uFEFF/, '')
  const rows = []
  let row = []
  let field = ''
  let inQuotes = false

  for (let i = 0; i < cleanText.length; i += 1) {
    const char = cleanText[i]
    const nextChar = cleanText[i + 1]

    if (inQuotes) {
      if (char === '"' && nextChar === '"') {
        field += '"'
        i += 1
      } else if (char === '"') {
        inQuotes = false
      } else {
        field += char
      }
    } else if (char === '"') {
      inQuotes = true
    } else if (char === ',') {
      row.push(field.trim())
      field = ''
    } else if (char === '\r' && nextChar === '\n') {
      row.push(field.trim())
      rows.push(row)
      row = []
      field = ''
      i += 1
    } else if (char === '\n' || char === '\r') {
      row.push(field.trim())
      rows.push(row)
      row = []
      field = ''
    } else {
      field += char
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field.trim())
    rows.push(row)
  }

  return rows.filter((r) => r.some((cell) => cell !== ''))
}

function findColumnIndex(headers, aliases) {
  return headers.findIndex((header) =>
    aliases.includes(header.toLowerCase().replace(/[_-]+/g, ' ').trim())
  )
}

export function parseCsvToInventory(csvText) {
  const matrix = parseCsvMatrix(csvText)
  if (matrix.length < 2) return []

  const headers = matrix[0]
  const domainIdx = findColumnIndex(headers, [
    'website',
    'domain',
    'site',
    'url',
    'site url',
    'website url',
    'blog',
    'websites',
  ])
  if (domainIdx === -1) return []

  const typeIdx = findColumnIndex(headers, ['type', 'placement', 'link type', 'category type'])
  const daIdx = findColumnIndex(headers, ['da', 'moz da', 'domain authority'])
  const drIdx = findColumnIndex(headers, ['dr', 'ahrefs dr', 'domain rating'])
  const trafficIdx = findColumnIndex(headers, ['traffic', 'organic traffic', 'monthly traffic', 'ahrefs traffic'])
  const countryIdx = findColumnIndex(headers, ['country', 'geo', 'location', 'region'])
  const nicheIdx = findColumnIndex(headers, ['niche', 'category', 'topic', 'niches'])
  const dofollowIdx = findColumnIndex(headers, ['dofollow', 'links', 'max links', 'link'])
  const tatIdx = findColumnIndex(headers, ['tat', 'turnaround', 'delivery', 'delivery time'])

  const parsed = []
  for (let i = 1; i < matrix.length; i += 1) {
    const row = matrix[i]
    const domain = cleanDomainName(row[domainIdx])
    if (!domain) continue

    const theme = getBadgeTheme(parsed.length)
    const { traffic, trafficLabel } = parseTraffic(
      trafficIdx !== -1 ? row[trafficIdx] : ''
    )

    parsed.push({
      id: parsed.length + 1,
      domain,
      type: (typeIdx !== -1 && row[typeIdx]) || 'Guest Post',
      badge: getDomainMonogram(domain),
      badgeBg: theme.bg,
      badgeColor: theme.color,
      da: daIdx !== -1 ? parseMetricNumber(row[daIdx]) : 0,
      dr: drIdx !== -1 ? parseMetricNumber(row[drIdx]) : 0,
      traffic,
      trafficLabel,
      country: normalizeCountry(countryIdx !== -1 ? row[countryIdx] : 'USA'),
      niche: (nicheIdx !== -1 && row[nicheIdx]) || 'General',
      dofollow: (dofollowIdx !== -1 && row[dofollowIdx]) || '2 Links (Max)',
      tat: (tatIdx !== -1 && row[tatIdx]) || 'Instant',
    })
  }

  return parsed
}

function CountryFlag({ country }) {
  if (country === 'USA') {
    return (
      <svg className="gpd-country-flag" viewBox="0 0 24 16" aria-hidden="true">
        <rect width="24" height="16" fill="#ffffff" />
        <rect y="0" width="24" height="1.23" fill="#b22234" />
        <rect y="2.46" width="24" height="1.23" fill="#b22234" />
        <rect y="4.92" width="24" height="1.23" fill="#b22234" />
        <rect y="7.38" width="24" height="1.23" fill="#b22234" />
        <rect y="9.84" width="24" height="1.23" fill="#b22234" />
        <rect y="12.3" width="24" height="1.23" fill="#b22234" />
        <rect y="14.77" width="24" height="1.23" fill="#b22234" />
        <rect width="10.5" height="8.6" fill="#3c3b6e" />
        <circle cx="2.5" cy="2.2" r="0.55" fill="#ffffff" />
        <circle cx="5.2" cy="2.2" r="0.55" fill="#ffffff" />
        <circle cx="7.9" cy="2.2" r="0.55" fill="#ffffff" />
        <circle cx="3.8" cy="4.3" r="0.55" fill="#ffffff" />
        <circle cx="6.6" cy="4.3" r="0.55" fill="#ffffff" />
        <circle cx="2.5" cy="6.4" r="0.55" fill="#ffffff" />
        <circle cx="5.2" cy="6.4" r="0.55" fill="#ffffff" />
        <circle cx="7.9" cy="6.4" r="0.55" fill="#ffffff" />
      </svg>
    )
  }

  if (country === 'IND') {
    return (
      <svg className="gpd-country-flag" viewBox="0 0 24 16" aria-hidden="true">
        <rect y="0" width="24" height="5.33" fill="#ff9933" />
        <rect y="5.33" width="24" height="5.34" fill="#ffffff" />
        <rect y="10.67" width="24" height="5.33" fill="#138808" />
        <circle cx="12" cy="8" r="2.1" fill="none" stroke="#000080" strokeWidth="0.9" />
        <circle cx="12" cy="8" r="0.55" fill="#000080" />
      </svg>
    )
  }

  if (country === 'Germany') {
    return (
      <svg className="gpd-country-flag" viewBox="0 0 24 16" aria-hidden="true">
        <rect y="0" width="24" height="5.33" fill="#111827" />
        <rect y="5.33" width="24" height="5.34" fill="#dd0000" />
        <rect y="10.67" width="24" height="5.33" fill="#ffce00" />
      </svg>
    )
  }

  if (country === 'UK') {
    return (
      <svg className="gpd-country-flag" viewBox="0 0 24 16" aria-hidden="true">
        <rect width="24" height="16" fill="#012169" />
        <path d="M0 0 L24 16 M24 0 L0 16" stroke="#ffffff" strokeWidth="3.2" />
        <path d="M0 0 L24 16 M24 0 L0 16" stroke="#c8102e" strokeWidth="1.6" />
        <path d="M12 0 V16 M0 8 H24" stroke="#ffffff" strokeWidth="4.6" />
        <path d="M12 0 V16 M0 8 H24" stroke="#c8102e" strokeWidth="2.6" />
      </svg>
    )
  }

  if (country === 'Brazil') {
    return (
      <svg className="gpd-country-flag" viewBox="0 0 24 16" aria-hidden="true">
        <rect width="24" height="16" fill="#009c3b" />
        <polygon points="12,2 21,8 12,14 3,8" fill="#ffdf00" />
        <circle cx="12" cy="8" r="3.2" fill="#002776" />
        <path d="M9.1 7.6 Q12 6.8 14.9 8.5" fill="none" stroke="#ffffff" strokeWidth="0.7" />
      </svg>
    )
  }

  if (country === 'Canada') {
    return (
      <svg className="gpd-country-flag" viewBox="0 0 24 16" aria-hidden="true">
        <rect width="24" height="16" fill="#ffffff" />
        <rect x="0" width="6" height="16" fill="#d80621" />
        <rect x="18" width="6" height="16" fill="#d80621" />
        <polygon points="12,3.5 13.3,6.5 15.8,6 14.2,8.4 15.5,10 12.6,9.8 12,12.8 11.4,9.8 8.5,10 9.8,8.4 8.2,6 10.7,6.5" fill="#d80621" />
      </svg>
    )
  }

  if (country === 'UAE') {
    return (
      <svg className="gpd-country-flag" viewBox="0 0 24 16" aria-hidden="true">
        <rect y="0" width="24" height="5.33" fill="#00732f" />
        <rect y="5.33" width="24" height="5.34" fill="#ffffff" />
        <rect y="10.67" width="24" height="5.33" fill="#111827" />
        <rect x="0" width="6.5" height="16" fill="#ff0000" />
      </svg>
    )
  }

  if (country === 'France') {
    return (
      <svg className="gpd-country-flag" viewBox="0 0 24 16" aria-hidden="true">
        <rect x="0" width="8" height="16" fill="#002395" />
        <rect x="8" width="8" height="16" fill="#ffffff" />
        <rect x="16" width="8" height="16" fill="#ed2939" />
      </svg>
    )
  }

  if (country === 'Australia') {
    return (
      <svg className="gpd-country-flag" viewBox="0 0 24 16" aria-hidden="true">
        <rect width="24" height="16" fill="#012169" />
        <rect width="11" height="8" fill="#012169" />
        <path d="M0 0 L11 8 M11 0 L0 8" stroke="#ffffff" strokeWidth="1.5" />
        <path d="M5.5 0 V8 M0 4 H11" stroke="#ffffff" strokeWidth="2.2" />
        <path d="M5.5 0 V8 M0 4 H11" stroke="#c8102e" strokeWidth="1.2" />
        <circle cx="18" cy="4" r="1" fill="#ffffff" />
        <circle cx="20" cy="8" r="1" fill="#ffffff" />
        <circle cx="17" cy="12" r="1" fill="#ffffff" />
        <circle cx="6" cy="12" r="1.3" fill="#ffffff" />
      </svg>
    )
  }

  const code = String(country || 'GL')
    .replace(/[^a-zA-Z]/g, '')
    .slice(0, 2)
    .toUpperCase() || 'GL'

  return (
    <span className="gpd-country-fallback" aria-hidden="true">
      {code}
    </span>
  )
}

const ITEMS_PER_PAGE = 20

export default function GuestPostDashboard({ onNavigate, csvText = defaultCsvText }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCountry, setSelectedCountry] = useState('All Countries')
  const [selectedNiche, setSelectedNiche] = useState('All Niches')
  const [sortBy, setSortBy] = useState('default')
  const [currentPage, setCurrentPage] = useState(1)
  const [updatedDate, setUpdatedDate] = useState(() => formatUpdatedDate())

  useEffect(() => {
    const timer = window.setInterval(() => {
      const nextDate = formatUpdatedDate()
      setUpdatedDate((prev) => (prev === nextDate ? prev : nextDate))
    }, 60000)

    return () => window.clearInterval(timer)
  }, [])

  const inventorySites = useMemo(() => parseCsvToInventory(csvText), [csvText])

  const countries = useMemo(
    () => ['All Countries', ...new Set(inventorySites.map((item) => item.country))],
    [inventorySites]
  )

  const niches = useMemo(
    () => ['All Niches', ...new Set(inventorySites.map((item) => item.niche))],
    [inventorySites]
  )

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
  }, [inventorySites, searchQuery, selectedCountry, selectedNiche, sortBy])

  const totalPages = Math.max(1, Math.ceil(filteredSites.length / ITEMS_PER_PAGE))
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
      // Ignore storage errors
    }

    if (onNavigate) {
      onNavigate('contact')
    } else {
      window.location.hash = 'contact'
    }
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
              <option value="traffic-desc">Traffic: High to Low</option>
              <option value="az">Domain: A–Z</option>
            </select>

            <button type="button" className="gpd-reset-btn" onClick={handleResetFilters}>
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
                <strong className="gpd-metrics-date">{updatedDate}</strong>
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
                      <tr key={`${site.id}-${site.domain}`}>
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
                            <CountryFlag country={site.country} />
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
    </section>
  )
}
