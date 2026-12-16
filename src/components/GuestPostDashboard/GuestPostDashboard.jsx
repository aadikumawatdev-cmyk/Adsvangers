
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
    'united states of america': 'USA',
    'u.s.a': 'USA',
    'u.s': 'USA',
    in: 'IND',
    ind: 'IND',
    india: 'IND',
    uk: 'UK',
    gb: 'UK',
    gbr: 'UK',
    'united kingdom': 'UK',
    'great britain': 'UK',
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
    are: 'UAE',
    uae: 'UAE',
    'united arab emirates': 'UAE',
    fr: 'France',
    fra: 'France',
    france: 'France',
    es: 'Spain',
    esp: 'Spain',
    spain: 'Spain',
    it: 'Italy',
    ita: 'Italy',
    italy: 'Italy',
    nl: 'Netherlands',
    nld: 'Netherlands',
    netherlands: 'Netherlands',
    sg: 'Singapore',
    sgp: 'Singapore',
    singapore: 'Singapore',
    jp: 'Japan',
    jpn: 'Japan',
    japan: 'Japan',
    pk: 'Pakistan',
    pak: 'Pakistan',
    pakistan: 'Pakistan',
    bd: 'Bangladesh',
    bgd: 'Bangladesh',
    bangladesh: 'Bangladesh',
    at: 'Austria',
    aut: 'Austria',
    austria: 'Austria',
    ch: 'Switzerland',
    che: 'Switzerland',
    switzerland: 'Switzerland',
    se: 'Sweden',
    swe: 'Sweden',
    sweden: 'Sweden',
    no: 'Norway',
    nor: 'Norway',
    norway: 'Norway',
    dk: 'Denmark',
    dnk: 'Denmark',
    denmark: 'Denmark',
    fi: 'Finland',
    fin: 'Finland',
    finland: 'Finland',
    pl: 'Poland',
    pol: 'Poland',
    poland: 'Poland',
    pt: 'Portugal',
    prt: 'Portugal',
    portugal: 'Portugal',
    ie: 'Ireland',
    irl: 'Ireland',
    ireland: 'Ireland',
    nz: 'New Zealand',
    nzl: 'New Zealand',
    'new zealand': 'New Zealand',
    za: 'South Africa',
    zaf: 'South Africa',
    'south africa': 'South Africa',
    sa: 'Saudi Arabia',
    sau: 'Saudi Arabia',
    'saudi arabia': 'Saudi Arabia',
    tr: 'Turkey',
    tur: 'Turkey',
    turkey: 'Turkey',
    turkiye: 'Turkey',
    ru: 'Russia',
    rus: 'Russia',
    russia: 'Russia',
    cn: 'China',
    chn: 'China',
    china: 'China',
    kr: 'South Korea',
    kor: 'South Korea',
    'south korea': 'South Korea',
    id: 'Indonesia',
    idn: 'Indonesia',
    indonesia: 'Indonesia',
    my: 'Malaysia',
    mys: 'Malaysia',
    malaysia: 'Malaysia',
    ph: 'Philippines',
    phl: 'Philippines',
    philippines: 'Philippines',
    vn: 'Vietnam',
    vnm: 'Vietnam',
    vietnam: 'Vietnam',
    th: 'Thailand',
    tha: 'Thailand',
    thailand: 'Thailand',
    mx: 'Mexico',
    mex: 'Mexico',
    mexico: 'Mexico',
    ar: 'Argentina',
    arg: 'Argentina',
    argentina: 'Argentina',
    co: 'Colombia',
    col: 'Colombia',
    colombia: 'Colombia',
    cl: 'Chile',
    chl: 'Chile',
    chile: 'Chile',
    ng: 'Nigeria',
    nga: 'Nigeria',
    nigeria: 'Nigeria',
    ke: 'Kenya',
    ken: 'Kenya',
    kenya: 'Kenya',
    eg: 'Egypt',
    egy: 'Egypt',
    egypt: 'Egypt',
    il: 'Israel',
    isr: 'Israel',
    israel: 'Israel',
    ua: 'Ukraine',
    ukr: 'Ukraine',
    ukraine: 'Ukraine',
    gr: 'Greece',
    grc: 'Greece',
    greece: 'Greece',
    ro: 'Romania',
    rou: 'Romania',
    romania: 'Romania',
    be: 'Belgium',
    bel: 'Belgium',
    belgium: 'Belgium',
    cz: 'Czechia',
    cze: 'Czechia',
    czechia: 'Czechia',
    'czech republic': 'Czechia',
    hk: 'Hong Kong',
    hkg: 'Hong Kong',
    'hong kong': 'Hong Kong',
    tw: 'Taiwan',
    twn: 'Taiwan',
    taiwan: 'Taiwan',
    lk: 'Sri Lanka',
    lka: 'Sri Lanka',
    'sri lanka': 'Sri Lanka',
    np: 'Nepal',
    npl: 'Nepal',
    nepal: 'Nepal',
    global: 'Global',
    worldwide: 'Global',
    international: 'Global',
  }

  return countries[lower] || value
}

const COUNTRY_ISO_MAP = {
  usa: 'us',
  ind: 'in',
  uk: 'gb',
  germany: 'de',
  brazil: 'br',
  canada: 'ca',
  australia: 'au',
  uae: 'ae',
  france: 'fr',
  spain: 'es',
  italy: 'it',
  netherlands: 'nl',
  singapore: 'sg',
  japan: 'jp',
  pakistan: 'pk',
  bangladesh: 'bd',
  austria: 'at',
  switzerland: 'ch',
  sweden: 'se',
  norway: 'no',
  denmark: 'dk',
  finland: 'fi',
  poland: 'pl',
  portugal: 'pt',
  ireland: 'ie',
  'new zealand': 'nz',
  'south africa': 'za',
  'saudi arabia': 'sa',
  turkey: 'tr',
  russia: 'ru',
  china: 'cn',
  'south korea': 'kr',
  indonesia: 'id',
  malaysia: 'my',
  philippines: 'ph',
  vietnam: 'vn',
  thailand: 'th',
  mexico: 'mx',
  argentina: 'ar',
  colombia: 'co',
  chile: 'cl',
  nigeria: 'ng',
  kenya: 'ke',
  egypt: 'eg',
  israel: 'il',
  ukraine: 'ua',
  greece: 'gr',
  romania: 'ro',
  belgium: 'be',
  czechia: 'cz',
  'hong kong': 'hk',
  taiwan: 'tw',
  'sri lanka': 'lk',
  nepal: 'np',
}

function formatTrafficNumber(num) {
  if (!Number.isFinite(num) || num <= 0) return '0'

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
    return { traffic: 0, trafficLabel: '0' }
  }

  const cleaned = str.replace(/,/g, '').toUpperCase()
  const match = cleaned.match(/^([\d.]+)\s*([KMB])?$/)

  if (!match) {
    const digits = Number(cleaned.replace(/[^\d.]/g, ''))

    if (!Number.isFinite(digits) || digits <= 0) {
      return { traffic: 0, trafficLabel: '0' }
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
  const [failedCountry, setFailedCountry] = useState('')
  const imgFailed = failedCountry === country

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
        <polygon
          points="12,3.5 13.3,6.5 15.8,6 14.2,8.4 15.5,10 12.6,9.8 12,12.8 11.4,9.8 8.5,10 9.8,8.4 8.2,6 10.7,6.5"
          fill="#d80621"
        />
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

  if (country === 'Global') {
    return (
      <svg className="gpd-country-flag" viewBox="0 0 24 16" aria-hidden="true">
        <rect width="24" height="16" fill="#eff6ff" />
        <circle cx="12" cy="8" r="5.5" fill="none" stroke="#1d4ed8" strokeWidth="1.2" />
        <ellipse cx="12" cy="8" rx="2.6" ry="5.5" fill="none" stroke="#1d4ed8" strokeWidth="1" />
        <line x1="6.5" y1="8" x2="17.5" y2="8" stroke="#1d4ed8" strokeWidth="1" />
      </svg>
    )
  }

  const lower = String(country || '').trim().toLowerCase()
  const iso = COUNTRY_ISO_MAP[lower] || (/^[a-z]{2}$/.test(lower) ? lower : '')

  if (iso && !imgFailed) {
    return (
      <img
        className="gpd-country-flag"
        src={`https://flagcdn.com/w40/${iso}.png`}
        srcSet={`https://flagcdn.com/w80/${iso}.png 2x`}
        alt=""
        aria-hidden="true"
        loading="lazy"
        onError={() => setFailedCountry(country)}
      />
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

function getPaginationItems(currentPage, totalPages) {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }

  const pageSet = new Set([1, totalPages])

  if (currentPage <= 2) {
    pageSet.add(2)
    pageSet.add(3)
  } else if (currentPage >= totalPages - 1) {
    pageSet.add(totalPages - 2)
    pageSet.add(totalPages - 1)
  } else {
    pageSet.add(currentPage - 1)
    pageSet.add(currentPage)
    pageSet.add(currentPage + 1)
  }

  const sorted = Array.from(pageSet)
    .filter((page) => page >= 1 && page <= totalPages)
    .sort((a, b) => a - b)

  const items = []

  for (let i = 0; i < sorted.length; i += 1) {
    const page = sorted[i]
    const prev = sorted[i - 1]

    if (prev !== undefined) {
      if (page - prev === 2) {
        items.push(prev + 1)
      } else if (page - prev > 2) {
        items.push(prev === 1 ? 'ellipsis-prev' : 'ellipsis-next')
      }
    }

    items.push(page)
  }

  return items
}

export default function GuestPostDashboard({ onNavigate }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCountry, setSelectedCountry] = useState('All Countries')
  const [selectedNiche, setSelectedNiche] = useState('All Niches')
  const [sortBy, setSortBy] = useState('traffic-desc')
  const [currentPage, setCurrentPage] = useState(1)
  const [jumpPageInput, setJumpPageInput] = useState('')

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

  const paginationItems = useMemo(
    () => getPaginationItems(safePage, totalPages),
    [safePage, totalPages]
  )

  function handleJumpSubmit() {
    const trimmed = jumpPageInput.trim()
    if (!trimmed) return

    const parsed = Number.parseInt(trimmed, 10)
    if (Number.isFinite(parsed)) {
      const targetPage = Math.min(totalPages, Math.max(1, parsed))
      setCurrentPage(targetPage)
    }

    setJumpPageInput('')
  }

  function handleResetFilters() {
    setSearchQuery('')
    setSelectedCountry('All Countries')
    setSelectedNiche('All Niches')
    setSortBy('traffic-desc')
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
              className="gpd-page-arrow"
              disabled={safePage === 1}
              onClick={() => setCurrentPage(safePage - 1)}
              aria-label="Previous page"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            {paginationItems.map((item) => {
              if (item === 'ellipsis-prev' || item === 'ellipsis-next') {
                const isPrev = item === 'ellipsis-prev'
                const jumpTarget = isPrev
                  ? Math.max(1, safePage - 5)
                  : Math.min(totalPages, safePage + 5)

                return (
                  <button
                    key={item}
                    type="button"
                    className="gpd-page-ellipsis"
                    onClick={() => setCurrentPage(jumpTarget)}
                    aria-label={isPrev ? 'Previous 5 pages' : 'Next 5 pages'}
                    title={isPrev ? 'Previous 5 pages' : 'Next 5 pages'}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <circle cx="3" cy="8" r="1.2" />
                      <circle cx="8" cy="8" r="1.2" />
                      <circle cx="13" cy="8" r="1.2" />
                    </svg>
                  </button>
                )
              }

              const isCurrent = item === safePage

              return (
                <button
                  key={item}
                  type="button"
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`gpd-page-num ${isCurrent ? 'is-active' : ''}`}
                  onClick={() => setCurrentPage(item)}
                >
                  {item}
                </button>
              )
            })}

            <button
              type="button"
              className="gpd-page-arrow"
              disabled={safePage === totalPages}
              onClick={() => setCurrentPage(safePage + 1)}
              aria-label="Next page"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>

            <div className="gpd-page-jumper">
              <span className="gpd-page-jumper-label">Go to</span>
              <input
                type="text"
                inputMode="numeric"
                value={jumpPageInput}
                onChange={(event) =>
                  setJumpPageInput(event.target.value.replace(/[^\d]/g, ''))
                }
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    event.preventDefault()
                    handleJumpSubmit()
                  }
                }}
                onBlur={handleJumpSubmit}
                className="gpd-page-jump-input"
                aria-label="Go to page number"
              />
              <span className="gpd-page-jumper-label">Page</span>
            </div>
          </nav>
        )}
      </div>
    </section>
  )
}
