
import { useEffect, useMemo, useState } from 'react'
import { supabase } from "../../lib/supabase"
import brandLogo from '../../images/Brand_logo.png'
import CsvImport from '../../components/CsvImport'
import './Admin.css'

const ADMIN_LOGIN_USERNAME = 'admin'
const ADMIN_LOGIN_EMAIL = 'ramavtarr45546@gmail.com'

const DEFAULT_CSV_SITES = []

const DEFAULT_USERS = [
  { id: 1, username: 'admin', role: 'Super Admin', status: 'Active' },
  { id: 2, username: 'rahul123', role: 'Sub Admin', status: 'Active' },
  { id: 3, username: 'nehaSEO', role: 'Sub Admin', status: 'Active' },
]

const DEFAULT_SECTIONS = [
  { id: 1, name: 'Hero Banner', page: 'Home', status: 'Published' },
  { id: 2, name: 'Featured Projects Slider', page: 'Home', status: 'Published' },
  { id: 3, name: 'Press Release Packages (24)', page: 'Press Release', status: 'Published' },
  { id: 4, name: 'Services Tabs (3 Categories)', page: 'Services', status: 'Published' },
]

const DEFAULT_ENQUIRIES = [
  { id: 1, name: 'Alex Morgan', email: 'alex@fintech.io', service: 'Yahoo Press Release 100+', date: 'Today' },
  { id: 2, name: 'Priya Sharma', email: 'priya@saasgrowth.in', service: 'Paid Guest Posts', date: 'Yesterday' },
  { id: 3, name: 'Daniel Brooks', email: 'daniel@ecomstore.com', service: 'Google Ads PPC', date: '2 days ago' },
]

const NAV_TABS = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'seo', label: 'SEO Inventory' },
  { id: 'enquiries', label: 'Contact Enquiries' },
  { id: 'users', label: 'User Management' },
  { id: 'csv', label: 'CSV Sites Analysis' },
  { id: 'settings', label: 'Settings' },
  { id: 'security', label: 'Admin Security' },
]

export default function Admin({ onNavigate }) {

  // SUPABASE AUTHENTICATION
  const [session, setSession] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)

  const [loginUsername, setLoginUsername] = useState('')
  const [loginPass, setLoginPass] = useState('')
  const [loginError, setLoginError] = useState('')

  const [activeTab, setActiveTab] = useState('dashboard')
  const [searchQuery, setSearchQuery] = useState('')
  const [visitsRange, setVisitsRange] = useState('Last 30 Days')

  const isLoggedIn = Boolean(session)
  const adminEmail = session?.user?.email || ''

  // CHECK SUPABASE SESSION
  useEffect(() => {
    let mounted = true

    const checkSession = async () => {
      const { data, error } = await supabase.auth.getSession()

      if (!mounted) return

      if (error) {
        setLoginError(error.message)
      }

      setSession(data?.session ?? null)
      setAuthLoading(false)
    }

    checkSession()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession)
      setAuthLoading(false)
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [])

  // SUPABASE LOGIN USING USERNAME
  const handleLogin = async (e) => {
    e.preventDefault()
    setLoginError('')

    if (loginUsername.trim().toLowerCase() !== ADMIN_LOGIN_USERNAME) {
      setLoginError('Invalid admin username.')
      return
    }

    const { error } = await supabase.auth.signInWithPassword({
      email: ADMIN_LOGIN_EMAIL,
      password: loginPass,
    })

    if (error) {
      setLoginError(error.message)
    } else {
      setLoginPass('')
      setLoginUsername('')
    }
  }

  // SUPABASE LOGOUT
  const handleLogout = async () => {
    setLoginError('')

    const { error } = await supabase.auth.signOut()

    if (error) {
      setLoginError(error.message)
    }
  }

  // CSV DATA FROM SUPABASE
  const [csvSites, setCsvSites] = useState(DEFAULT_CSV_SITES)
  const [csvLoading, setCsvLoading] = useState(false)
  const [csvError, setCsvError] = useState('')

  // AUTOMATIC CSV REFRESH TRIGGER
  const [csvRefreshKey, setCsvRefreshKey] = useState(0)

  // REFRESH AFTER CSV IMPORT
  const handleCsvImportComplete = () => {
    setCsvRefreshKey((prev) => prev + 1)
  }

  const handleRemoveAllCsv = async () => {
    setCsvError('')
    const { error } = await supabase
      .from('websites')
      .delete()
      .neq('domain', '')

    if (error) {
      setCsvError(`Could not remove CSV sites: ${error.message}`)
      return
    }

    localStorage.removeItem('adsvangers_csv_sites')
    setCsvSites([])
    setCsvRefreshKey((prev) => prev + 1)
  }

  // FETCH WEBSITES FROM SUPABASE
  useEffect(() => {
    if (!session) {
      setCsvSites([])
      return
    }

    let mounted = true

    async function fetchCsvSites() {
      setCsvLoading(true)
      setCsvError('')

      const { data, error } = await supabase
        .from('websites')
        .select('*')
        .order('domain', { ascending: true })

      if (!mounted) return

      if (error) {
        setCsvError(error.message)
        setCsvLoading(false)
        return
      }

      // PRESERVE EXISTING SEO INVENTORY STATUS
      let savedStatuses = {}

      try {
        const saved = localStorage.getItem('adsvangers_csv_sites')
        const savedSites = saved ? JSON.parse(saved) : []

        savedStatuses = Object.fromEntries(
          savedSites.map((site) => [
            String(site.domain || '').toLowerCase(),
            site.status,
          ])
        )
      } catch {
        savedStatuses = {}
      }

      // DATABASE COLUMNS TO ADMIN PANEL COLUMNS
      const formattedSites = (data || []).map((site) => ({
        ...site,
        id: site.id ?? site.domain,
        domain: site.domain,
        da: site.da ?? 0,
        dr: site.domain_rating ?? 0,
        traffic: site.organic_traffic ?? 0,
        country: site.country ?? '',
        status:
          savedStatuses[String(site.domain || '').toLowerCase()] ??
          site.status ??
          'Active',
      }))

      setCsvSites(formattedSites)
      setCsvLoading(false)
    }

    fetchCsvSites()

    return () => {
      mounted = false
    }
  }, [session, csvRefreshKey])

  // USERS
  const [users, setUsers] = useState(DEFAULT_USERS)
  const [newUsername, setNewUsername] = useState('')
  const [newUserRole, setNewUserRole] = useState('Sub Admin')

  // WEBSITE SECTIONS
  const [sections, setSections] = useState(DEFAULT_SECTIONS)
  const [newSectionName, setNewSectionName] = useState('')
  const [newSectionPage, setNewSectionPage] = useState('Home')

  // SECURITY
  const [newCredPass, setNewCredPass] = useState('')
  const [securityMsg, setSecurityMsg] = useState('')

  // NOTIFICATIONS
  const [notifOpen, setNotifOpen] = useState(false)

  const [notifications, setNotifications] = useState([
    { id: 1, title: 'New Contact Enquiry', desc: 'Alex Morgan requested Yahoo Press Release 100+', time: '2m ago', unread: true },
    { id: 2, title: 'CSV Sites Updated', desc: '4 guest post domains synced to SEO Inventory', time: '1h ago', unread: true },
    { id: 3, title: 'Traffic Milestone', desc: 'Website visits crossed 1.2M this month', time: '3h ago', unread: true },
  ])

  const unreadCount = notifications.filter((n) => n.unread).length

  // ADD USER
  const handleAddUser = (e) => {
    e.preventDefault()

    if (!newUsername.trim()) return

    setUsers((prev) => [
      ...prev,
      {
        id: Date.now(),
        username: newUsername.trim(),
        role: newUserRole,
        status: 'Active',
      },
    ])

    setNewUsername('')
  }

  // ADD WEBSITE SECTION
  const handleAddSection = (e) => {
    e.preventDefault()

    if (!newSectionName.trim()) return

    setSections((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: newSectionName.trim(),
        page: newSectionPage,
        status: 'Published',
      },
    ])

    setNewSectionName('')
  }

  // UPDATE PASSWORD THROUGH SUPABASE
  const handleUpdateCredentials = async (e) => {
    e.preventDefault()
    setSecurityMsg('')

    if (!newCredPass.trim()) {
      setSecurityMsg('Please enter a new password.')
      return
    }

    if (newCredPass.length < 8) {
      setSecurityMsg('Password must contain at least 8 characters.')
      return
    }

    const { error } = await supabase.auth.updateUser({
      password: newCredPass,
    })

    if (error) {
      setSecurityMsg(error.message)
      return
    }

    setNewCredPass('')
    setSecurityMsg('Admin password updated successfully!')
  }

  // FILTER CSV
  const filteredCsv = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()

    if (!q) return csvSites

    return csvSites.filter((s) =>
      String(s.domain || '').toLowerCase().includes(q)
    )
  }, [csvSites, searchQuery])

  const updatedCount = csvSites.filter((s) => s.status === 'Active').length
  const pendingCount = csvSites.length - updatedCount

  // TRAFFIC CALCULATION
  const parseTraffic = (val) => {
    const str = String(val || '0').trim().toUpperCase()
    const num = parseFloat(str) || 0

    if (str.endsWith('M')) return num * 1000000
    if (str.endsWith('K')) return num * 1000

    return num
  }

  const totalTrafficNum = csvSites.reduce(
    (sum, s) => sum + parseTraffic(s.traffic),
    0
  )

  const formattedTraffic =
    totalTrafficNum >= 1000000
      ? `${(totalTrafficNum / 1000000).toFixed(1)}M`
      : totalTrafficNum >= 1000
        ? `${(totalTrafficNum / 1000).toFixed(1)}K`
        : `${totalTrafficNum}`

  const avgDr = csvSites.length
    ? Math.round(
      csvSites.reduce((sum, s) => sum + (Number(s.dr) || 0), 0) /
      csvSites.length
    )
    : 0

  // CHART DATA
  const [hoveredPoint, setHoveredPoint] = useState(null)

  const chartPoints = useMemo(() => {
    const limit =
      visitsRange === 'Last 7 Days'
        ? 7
        : visitsRange === 'Last 30 Days'
          ? 15
          : csvSites.length

    const list = csvSites.slice(0, limit)

    if (!list.length) {
      return {
        line: '10,150 490,150',
        area: 'M10 150 L490 150 L490 160 L10 160 Z',
        pointsData: [],
      }
    }

    const values = list.map((s) => parseTraffic(s.traffic))
    const maxVal = Math.max(...values, 1)
    const step = list.length > 1 ? 480 / (list.length - 1) : 480

    let runningTraffic = 0
    const pointsData = list.map((site, i) => {
      const x = Math.round(10 + i * step)
      const y = Math.round(145 - (values[i] / maxVal) * 110)
      runningTraffic += values[i]
      const formattedRunning =
        runningTraffic >= 1_000_000
          ? `${(runningTraffic / 1_000_000).toFixed(1)}M`
          : runningTraffic >= 1_000
            ? `${(runningTraffic / 1_000).toFixed(1)}K`
            : `${runningTraffic}`
      return {
        x,
        y,
        domain: site.domain,
        traffic: site.traffic,
        cumulativeTraffic: formattedRunning,
        siteIndex: i + 1,
        dr: site.dr,
        da: site.da,
      }
    })

    const pts = pointsData.map((p) => `${p.x},${p.y}`)
    const line = pts.join(' ')
    const lastX = pointsData[pointsData.length - 1].x

    const area =
      `M${pts[0].replace(',', ' ')} ` +
      `L${pts.slice(1).map((p) => p.replace(',', ' ')).join(' L')} ` +
      `L${lastX} 160 L10 160 Z`

    return { line, area, pointsData }
  }, [csvSites, visitsRange])

  // SESSION LOADING
  if (authLoading) {
    return (
      <div className="admin-login">
        <p>Checking admin session...</p>
      </div>
    )
  }

  // LOGIN PAGE
  if (!isLoggedIn) {
    return (
      <div className="admin-login">
        <form className="admin-login__card" onSubmit={handleLogin}>
          <img
            src={brandLogo}
            alt="AdsVangers"
            className="admin-login__logo"
          />

          <h1 className="admin-login__title">Admin Panel Login</h1>

          <p className="admin-login__sub">
            Sign in to manage AdsVangers website &amp; CSV data
          </p>

          {loginError && (
            <p className="admin-login__error">{loginError}</p>
          )}

          <label className="admin-login__label">
            Username
            <input
              type="text"
              value={loginUsername}
              onChange={(e) => setLoginUsername(e.target.value)}
              placeholder="Enter username"
              autoComplete="username"
              required
            />
          </label>

          <label className="admin-login__label">
            Password
            <input
              type="password"
              value={loginPass}
              onChange={(e) => setLoginPass(e.target.value)}
              placeholder="Enter password"
              autoComplete="current-password"
              required
            />
          </label>

          <button
            type="submit"
            className="admin-btn admin-btn--primary admin-btn--full"
          >
            Sign In
          </button>
        </form>
      </div>
    )
  }

  // ADMIN DASHBOARD
  return (
    <div className="admin-shell">

      <aside className="admin-sidebar">
        <div className="admin-sidebar__brand">
          <img
            src={brandLogo}
            alt="AdsVangers"
            className="admin-sidebar__logo"
          />
        </div>

        <nav className="admin-sidebar__nav" aria-label="Admin Navigation">
          {NAV_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`admin-sidebar__link ${activeTab === tab.id ? 'is-active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="admin-sidebar__promo">
          <p className="admin-sidebar__promo-title">
            Grow Your Business with AdsVangers
          </p>

          <button
            type="button"
            className="admin-btn admin-btn--primary admin-btn--full"
            onClick={() => onNavigate?.('home')}
          >
            View Website &rarr;
          </button>
        </div>
      </aside>

      <div className="admin-main">

        <header className="admin-topbar">
          <input
            type="search"
            className="admin-topbar__search"
            placeholder="Search domains, users, sections..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          <div className="admin-topbar__right">
            <button
              type="button"
              className="admin-topbar__badge"
              title="Notifications"
              onClick={() => setNotifOpen(true)}
            >
              &#128276; {unreadCount > 0 && <span>{unreadCount}</span>}
            </button>

            <div className="admin-profile-wrap">
              <span className="admin-topbar__user">{adminEmail}</span>

              <div className="admin-profile-popover">
                <span className="admin-profile-popover__icon" aria-hidden="true">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
                  </svg>
                </span>

                <div>
                  <strong className="admin-profile-popover__name">
                    {adminEmail}
                  </strong>
                  <span className="admin-profile-popover__role">
                    Super Admin
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="admin-btn admin-btn--outline"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </header>

        <main className="admin-content">

          {/* DASHBOARD */}
          {activeTab === 'dashboard' && (
            <>
              <div className="admin-page-head">
                <div>
                  <h1 className="admin-page-title">Dashboard</h1>
                  <p className="admin-page-sub">
                    Welcome back! Here's an overview of your AdsVangers platform.
                  </p>
                </div>

                <select
                  className="admin-select"
                  value={visitsRange}
                  onChange={(e) => setVisitsRange(e.target.value)}
                >
                  <option>Last 30 Days</option>
                  <option>Last 7 Days</option>
                  <option>Last 90 Days</option>
                </select>
              </div>

              <div className="admin-kpis">
                <div className="admin-kpi-card">
                  <span className="admin-kpi-value">{csvSites.length}</span>
                  <span className="admin-kpi-label">Total CSV Websites</span>
                </div>

                <div className="admin-kpi-card">
                  <span className="admin-kpi-value">DR {avgDr}</span>
                  <span className="admin-kpi-label">Average Domain Rating</span>
                </div>

                <div className="admin-kpi-card">
                  <span className="admin-kpi-value">{formattedTraffic}</span>
                  <span className="admin-kpi-label">Total CSV Traffic</span>
                </div>

                <div className="admin-kpi-card">
                  <span className="admin-kpi-value">
                    {updatedCount} / {pendingCount}
                  </span>
                  <span className="admin-kpi-label">Updated / Pending Sites</span>
                </div>
              </div>

              <div className="admin-grid-2">
                <section className="admin-panel">
                  <div className="admin-panel__head">
                    <h2>Website Traffic Overview (CSV)</h2>
                    <span className="admin-pill">{visitsRange}</span>
                  </div>

                  <div className="admin-chart-wrap" onMouseLeave={() => setHoveredPoint(null)}>
                    {hoveredPoint && (
                      <div
                        className="admin-chart-tooltip"
                        style={{
                          left: `${Math.min(84, Math.max(16, (hoveredPoint.x / 500) * 100))}%`,
                          top: `${(hoveredPoint.y / 170) * 100}%`,
                          transform:
                            hoveredPoint.y < 55
                              ? 'translate(-50%, 16px)'
                              : 'translate(-50%, -115%)',
                        }}
                      >
                        <strong>
                          Sites 1–{hoveredPoint.siteIndex} ({visitsRange})
                        </strong>
                        <span>Total Traffic: {hoveredPoint.cumulativeTraffic}</span>
                      </div>
                    )}
                    <svg
                      viewBox="0 0 500 170"
                      className="admin-chart"
                      aria-label="Website visits chart"
                    >
                      <defs>
                        <linearGradient id="visitGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#ff4500" stopOpacity="0.35" />
                          <stop offset="100%" stopColor="#ff4500" stopOpacity="0" />
                        </linearGradient>
                      </defs>

                      <path d={chartPoints.area} fill="url(#visitGrad)" />

                      <polyline
                        fill="none"
                        stroke="#ff4500"
                        strokeWidth="3"
                        points={chartPoints.line}
                      />

                      {chartPoints.pointsData.map((pt, idx) => (
                        <g key={idx}>
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r={hoveredPoint?.domain === pt.domain ? 6 : 4}
                            fill="#ff4500"
                            stroke="#ffffff"
                            strokeWidth="2"
                          />
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r="14"
                            fill="transparent"
                            style={{ cursor: 'pointer' }}
                            onMouseEnter={() => setHoveredPoint(pt)}
                          />
                        </g>
                      ))}
                    </svg>
                  </div>
                </section>

                <section className="admin-panel">
                  <div className="admin-panel__head">
                    <h2>User Management</h2>

                    <button
                      type="button"
                      className="admin-btn admin-btn--primary"
                      onClick={() => setActiveTab('users')}
                    >
                      + Add User
                    </button>
                  </div>

                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Username</th>
                        <th>Role</th>
                        <th>Status</th>
                      </tr>
                    </thead>

                    <tbody>
                      {users.map((u) => (
                        <tr key={u.id}>
                          <td>{u.username}</td>
                          <td><span className="admin-pill">{u.role}</span></td>
                          <td>
                            <span className="admin-status admin-status--active">
                              {u.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </section>
              </div>

              <div className="admin-grid-2">
                <section className="admin-panel">
                  <div className="admin-panel__head">
                    <h2>CSV Sites Analysis</h2>

                    <button
                      type="button"
                      className="admin-link-btn"
                      onClick={() => setActiveTab('csv')}
                    >
                      View All &rarr;
                    </button>
                  </div>

                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Domain</th>
                        <th>DA</th>
                        <th>DR</th>
                        <th>Traffic</th>
                        <th>Status</th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredCsv.slice(0, 4).map((site) => (
                        <tr key={site.id}>
                          <td>{site.domain}</td>
                          <td>{site.da}</td>
                          <td>{site.dr}</td>
                          <td>{site.traffic}</td>
                          <td>
                            <span className={`admin-status ${site.status === 'Active' ? 'admin-status--active' : 'admin-status--pending'}`}>
                              {site.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </section>

                <section className="admin-panel">
                  <div className="admin-panel__head">
                    <h2>Admin Security</h2>
                  </div>

                  <div className="admin-security-links">
                    <button type="button" onClick={() => setActiveTab('security')}>
                      <span>Change Password</span>
                      <span>&rsaquo;</span>
                    </button>

                    <button type="button" onClick={() => setActiveTab('users')}>
                      <span>Manage Sub Admins</span>
                      <span>&rsaquo;</span>
                    </button>

                    <button type="button" onClick={() => setActiveTab('settings')}>
                      <span>Security Settings</span>
                      <span>&rsaquo;</span>
                    </button>
                  </div>
                </section>
              </div>
            </>
          )}

          {/* CSV SITES ANALYSIS */}
          {activeTab === 'csv' && (
            <section className="admin-panel">
              <div className="admin-panel__head">
                <div>
                  <h2>CSV Sites Analysis (Guest Post Dashboard)</h2>
                  <p className="admin-page-sub">
                    Total: {csvSites.length} | Updated: {updatedCount} | Pending: {pendingCount}
                  </p>
                </div>
                {csvSites.length > 0 && (
                  <button
                    type="button"
                    className="admin-btn admin-btn--outline"
                    style={{ borderColor: '#dc2626', color: '#dc2626' }}
                    onClick={handleRemoveAllCsv}
                  >
                    Remove Uploaded CSV
                  </button>
                )}
              </div>

              <div style={{ marginTop: '20px', marginBottom: '25px' }}>
                <CsvImport onImportComplete={handleCsvImportComplete} />
              </div>

              <h3>Imported Websites</h3>

              {csvLoading && (
                <p>Loading websites from Supabase...</p>
              )}

              {csvError && (
                <p style={{ color: 'red' }}>
                  Supabase Error: {csvError}
                </p>
              )}

              <div style={{ overflowX: 'auto' }}>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Domain</th>
                      <th>DA</th>
                      <th>DR</th>
                      <th>Traffic</th>
                      <th>Country</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {csvSites.length > 0 ? (
                      filteredCsv.map((site) => (
                        <tr key={site.id}>
                          <td>{site.domain}</td>
                          <td>{site.da}</td>
                          <td>{site.dr}</td>
                          <td>{site.traffic}</td>
                          <td>{site.country}</td>
                          <td>{site.status}</td>
                        </tr>
                      ))
                    ) : (
                      !csvLoading && (
                        <tr>
                          <td colSpan="6" style={{ textAlign: 'center' }}>
                            No websites available yet.
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* WEBSITE MANAGEMENT */}
          {activeTab === 'website' && (
            <section className="admin-panel">
              <div className="admin-panel__head">
                <h2>Website Management</h2>
              </div>

              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Section</th>
                    <th>Page</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {sections.map((sec) => (
                    <tr key={sec.id}>
                      <td>{sec.name}</td>
                      <td>{sec.page}</td>
                      <td>
                        <span className="admin-status admin-status--active">
                          {sec.status}
                        </span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="admin-link-btn"
                          onClick={() => setSections((p) => p.filter((x) => x.id !== sec.id))}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}

          {/* USER MANAGEMENT */}
          {activeTab === 'users' && (
            <section className="admin-panel">
              <div className="admin-panel__head">
                <h2>User Management</h2>
              </div>

              <form className="admin-inline-form" onSubmit={handleAddUser}>
                <input
                  type="text"
                  placeholder="Enter username..."
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                />

                <select
                  value={newUserRole}
                  onChange={(e) => setNewUserRole(e.target.value)}
                >
                  <option>Sub Admin</option>
                  <option>Super Admin</option>
                  <option>Editor</option>
                </select>

                <button type="submit" className="admin-btn admin-btn--primary">
                  Add User
                </button>
              </form>

              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Username</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {users.map((u) => (
                    <tr key={u.id}>
                      <td>{u.username}</td>
                      <td>{u.role}</td>
                      <td>
                        <span className="admin-status admin-status--active">
                          {u.status}
                        </span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="admin-link-btn"
                          onClick={() => setUsers((p) => p.filter((x) => x.id !== u.id))}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}

          {/* ADMIN SECURITY */}
          {activeTab === 'security' && (
            <section className="admin-panel">
              <div className="admin-panel__head">
                <h2>Admin Security (Change Password)</h2>
              </div>

              <form
                className="admin-security-form"
                onSubmit={handleUpdateCredentials}
              >
                <label>
                  Admin Email
                  <input
                    type="email"
                    value={adminEmail}
                    readOnly
                  />
                </label>

                <label>
                  New Password
                  <input
                    type="password"
                    value={newCredPass}
                    onChange={(e) => setNewCredPass(e.target.value)}
                    placeholder="Enter new password"
                    minLength={8}
                    required
                  />
                </label>

                <button
                  type="submit"
                  className="admin-btn admin-btn--primary"
                >
                  Update Password
                </button>

                {securityMsg && (
                  <p className="admin-success-msg">{securityMsg}</p>
                )}
              </form>
            </section>
          )}

          {/* SEO INVENTORY */}
          {activeTab === 'seo' && (
            <section className="admin-panel">
              <div className="admin-panel__head">
                <div>
                  <h2>SEO Inventory (Managed from CSV)</h2>
                  <p className="admin-page-sub">
                    Total Sites: {csvSites.length} | Active: {updatedCount} | Pending: {pendingCount}
                  </p>
                </div>

                <button
                  type="button"
                  className="admin-btn admin-btn--primary"
                  onClick={() => setActiveTab('csv')}
                >
                  Upload / Manage CSV
                </button>
              </div>

              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Domain</th>
                    <th>DA</th>
                    <th>DR</th>
                    <th>Traffic</th>
                    <th>Country</th>
                    <th>Status</th>
                    <th>Toggle</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredCsv.map((site) => (
                    <tr key={site.id}>
                      <td>{site.domain}</td>
                      <td>{site.da}</td>
                      <td>{site.dr}</td>
                      <td>{site.traffic}</td>
                      <td>{site.country}</td>
                      <td>
                        <span className={`admin-status ${site.status === 'Active' ? 'admin-status--active' : 'admin-status--pending'}`}>
                          {site.status}
                        </span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="admin-link-btn"
                          onClick={() => {
                            const next = csvSites.map((s) =>
                              s.id === site.id
                                ? {
                                  ...s,
                                  status: s.status === 'Active' ? 'Pending' : 'Active',
                                }
                                : s
                            )

                            setCsvSites(next)
                            localStorage.setItem(
                              'adsvangers_csv_sites',
                              JSON.stringify(next)
                            )
                          }}
                        >
                          {site.status === 'Active' ? 'Mark Pending' : 'Mark Active'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}

          {/* CONTACT ENQUIRIES */}
          {activeTab === 'enquiries' && (
            <section className="admin-panel">
              <div className="admin-panel__head">
                <h2>Contact Enquiries</h2>
              </div>

              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Service</th>
                    <th>Date</th>
                  </tr>
                </thead>

                <tbody>
                  {DEFAULT_ENQUIRIES.map((enq) => (
                    <tr key={enq.id}>
                      <td>{enq.name}</td>
                      <td>{enq.email}</td>
                      <td>{enq.service}</td>
                      <td>{enq.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}

          {/* SETTINGS */}
          {activeTab === 'settings' && (
            <section className="admin-panel">
              <div className="admin-panel__head">
                <h2>Platform Settings</h2>
              </div>

              <div className="admin-security-links">
                <button type="button" onClick={() => setActiveTab('csv')}>
                  <span>CSV Data Source ({csvSites.length} domains loaded)</span>
                  <span>Manage &rsaquo;</span>
                </button>

                <button type="button" onClick={() => setActiveTab('security')}>
                  <span>Admin Account ({adminEmail})</span>
                  <span>Edit &rsaquo;</span>
                </button>
              </div>
            </section>
          )}

        </main>
      </div>

      {/* NOTIFICATIONS */}
      {notifOpen && (
        <div
          className="admin-notif-backdrop"
          onClick={() => setNotifOpen(false)}
        >
          <aside
            className="admin-notif-drawer"
            aria-label="Latest Notifications"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-notif-drawer__head">
              <h3>Latest Notifications</h3>

              <div className="admin-notif-drawer__actions">
                <button
                  type="button"
                  className="admin-link-btn"
                  onClick={() =>
                    setNotifications((prev) =>
                      prev.map((n) => ({ ...n, unread: false }))
                    )
                  }
                >
                  Mark all read
                </button>

                <button
                  type="button"
                  className="admin-notif-drawer__close"
                  onClick={() => setNotifOpen(false)}
                  aria-label="Close notifications"
                >
                  &times;
                </button>
              </div>
            </div>

            <div className="admin-notif-list">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className={`admin-notif-item ${n.unread ? 'is-unread' : ''}`}
                >
                  <div className="admin-notif-item__top">
                    <strong>{n.title}</strong>
                    <span>{n.time}</span>
                  </div>

                  <p>{n.desc}</p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}
