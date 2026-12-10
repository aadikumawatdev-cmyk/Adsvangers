const KEYS = {
  AUTH: 'adsvangers_admin_auth',
  SESSION: 'adsvangers_admin_session',
  VISITS: 'adsvangers_site_visits',
  GUEST_SITES: 'adsvangers_guest_sites',
  SITE_ITEMS: 'adsvangers_site_items',
}

export function getAdminCredentials() {
  try {
    const raw = localStorage.getItem(KEYS.AUTH)
    if (raw) return JSON.parse(raw)
  } catch {
    // ignore
  }
  return { username: 'admin', password: 'adsvangers123' }
}

export function saveAdminCredentials(username, password) {
  localStorage.setItem(KEYS.AUTH, JSON.stringify({ username, password }))
}

export function isAdminLoggedIn() {
  return sessionStorage.getItem(KEYS.SESSION) === 'true'
}

export function setAdminLoggedIn(value) {
  if (value) {
    sessionStorage.setItem(KEYS.SESSION, 'true')
  } else {
    sessionStorage.removeItem(KEYS.SESSION)
  }
}

export function trackVisit(page) {
  try {
    const raw = localStorage.getItem(KEYS.VISITS)
    const data = raw ? JSON.parse(raw) : { total: 0, byPage: {}, recent: [] }
    data.total += 1
    data.byPage[page] = (data.byPage[page] || 0) + 1
    data.recent = [
      { page, time: new Date().toLocaleString() },
      ...(data.recent || []),
    ].slice(0, 20)
    localStorage.setItem(KEYS.VISITS, JSON.stringify(data))
  } catch {
    // ignore
  }
}

export function getVisits() {
  try {
    const raw = localStorage.getItem(KEYS.VISITS)
    if (raw) return JSON.parse(raw)
  } catch {
    // ignore
  }
  return { total: 0, byPage: {}, recent: [] }
}

export function getGuestSites() {
  try {
    const raw = localStorage.getItem(KEYS.GUEST_SITES)
    if (raw) return JSON.parse(raw)
  } catch {
    // ignore
  }
  return []
}

export function saveGuestSites(sites) {
  localStorage.setItem(KEYS.GUEST_SITES, JSON.stringify(sites))
}

export function parseGuestCsv(csvText) {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
  if (lines.length < 2) return []

  const headers = lines[0].split(',').map((h) => h.trim().toLowerCase())
  return lines.slice(1).map((line, index) => {
    const cols = line.split(',').map((c) => c.trim())
    const row = {}
    headers.forEach((h, i) => {
      row[h] = cols[i] || ''
    })
    return {
      id: `${Date.now()}-${index}`,
      website: row.website || row.domain || row.site || cols[0] || `site-${index + 1}.com`,
      da: row.da || cols[1] || '50',
      dr: row.dr || cols[2] || '50',
      traffic: row.traffic || cols[3] || '10K+',
      country: row.country || cols[4] || 'Global',
      niche: row.niche || row.category || cols[5] || 'General',
      dofollow: row.dofollow || cols[6] || 'Yes',
      tat: row.tat || cols[7] || '2-3 Days',
      status: (row.status || '').toLowerCase() === 'updated' ? 'updated' : 'pending',
    }
  })
}

export function getSiteItems() {
  try {
    const raw = localStorage.getItem(KEYS.SITE_ITEMS)
    if (raw) return JSON.parse(raw)
  } catch {
    // ignore
  }
  return [
    { id: '1', section: 'Hero', title: 'Making Premium Guest Posting Easy for Everyone', status: 'Active' },
    { id: '2', section: 'Promo Bar', title: 'Limited-Time Yahoo Publishing Offer', status: 'Active' },
    { id: '3', section: 'Services', title: 'Paid Guest Posts & Link Insertions', status: 'Active' },
  ]
}

export function saveSiteItems(items) {
  localStorage.setItem(KEYS.SITE_ITEMS, JSON.stringify(items))
}
