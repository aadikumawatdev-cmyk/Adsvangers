import { useState } from 'react'
import {
  getAdminCredentials,
  getGuestSites,
  getVisits,
  isAdminLoggedIn,
  parseGuestCsv,
  saveAdminCredentials,
  saveGuestSites,
  setAdminLoggedIn,
} from '../../utils/adminStore'
import './Admin.css'

export default function Admin({ onNavigate }) {
  const [loggedIn, setLoggedIn] = useState(isAdminLoggedIn)
  const [loginUser, setLoginUser] = useState('')
  const [loginPass, setLoginPass] = useState('')
  const [loginError, setLoginError] = useState('')

  const [activeTab, setActiveTab] = useState('overview')
  const [visits] = useState(getVisits)

  // Guest Post CSV state
  const [guestSites, setGuestSites] = useState(getGuestSites)
  const [siteSearch, setSiteSearch] = useState('')
  const [csvMessage, setCsvMessage] = useState('')

  // Credentials state
  const currentCreds = getAdminCredentials()
  const [newUsername, setNewUsername] = useState(currentCreds.username)
  const [newPassword, setNewPassword] = useState(currentCreds.password)
  const [credMessage, setCredMessage] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    const creds = getAdminCredentials()
    if (loginUser === creds.username && loginPass === creds.password) {
      setAdminLoggedIn(true)
      setLoggedIn(true)
      setLoginError('')
    } else {
      setLoginError('Invalid username or password')
    }
  }

  const handleLogout = () => {
    setAdminLoggedIn(false)
    setLoggedIn(false)
  }

  const handleCsvUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      const text = String(ev.target?.result || '')
      const parsed = parseGuestCsv(text)
      if (!parsed.length) {
        setCsvMessage('CSV empty hai ya format invalid hai (headers: domain,niche,dr,traffic,price).')
        return
      }
      const merged = [...parsed, ...guestSites]
      setGuestSites(merged)
      saveGuestSites(merged)
      setCsvMessage(`${parsed.length} sites CSV se successfully import ho gayi!`)
    }
    reader.readAsText(file)
  }

  const toggleSiteStatus = (id) => {
    const updated = guestSites.map((s) =>
      s.id === id ? { ...s, status: s.status === 'updated' ? 'pending' : 'updated' } : s
    )
    setGuestSites(updated)
    saveGuestSites(updated)
  }

  const deleteGuestSite = (id) => {
    const updated = guestSites.filter((s) => s.id !== id)
    setGuestSites(updated)
    saveGuestSites(updated)
  }

  const handleSaveCredentials = (e) => {
    e.preventDefault()
    if (!newUsername.trim() || !newPassword.trim()) return
    saveAdminCredentials(newUsername.trim(), newPassword.trim())
    setCredMessage('Admin username & password successfully update ho gaye!')
  }

  const updatedCount = guestSites.filter((s) => s.status === 'updated').length
  const pendingCount = guestSites.length - updatedCount
  const filteredSites = guestSites.filter(
    (s) =>
      (s.website || s.domain || '').toLowerCase().includes(siteSearch.toLowerCase()) ||
      (s.niche || '').toLowerCase().includes(siteSearch.toLowerCase()) ||
      (s.country || '').toLowerCase().includes(siteSearch.toLowerCase())
  )

  if (!loggedIn) {
    return (
      <main className="admin-login-page">
        <div className="admin-login-card">
          <span className="admin-badge">ADSVANGERS ADMIN</span>
          <h1 className="admin-login-title">Admin Panel Login</h1>
          <p className="admin-login-sub">
            Default: <strong>admin</strong> / <strong>adsvangers123</strong> (Settings se change kar
            sakte hain)
          </p>

          <form onSubmit={handleLogin} className="admin-form">
            <label>
              <span>Username</span>
              <input
                type="text"
                value={loginUser}
                onChange={(e) => setLoginUser(e.target.value)}
                placeholder="Enter username"
                required
              />
            </label>
            <label>
              <span>Password</span>
              <input
                type="password"
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                placeholder="Enter password"
                required
              />
            </label>
            {loginError && <p className="admin-error">{loginError}</p>}
            <button type="submit" className="admin-btn-primary">
              Login to Dashboard
            </button>
          </form>
        </div>
      </main>
    )
  }

  return (
    <main className="admin-page">
      <header className="admin-topbar">
        <div>
          <span className="admin-badge">ADSVANGERS DASHBOARD</span>
          <h1 className="admin-title">Site &amp; Guest Post Admin Panel</h1>
        </div>
        <div className="admin-topbar-actions">
          <button type="button" className="admin-btn-outline" onClick={() => onNavigate?.('home')}>
            View Site
          </button>
          <button type="button" className="admin-btn-primary" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <div className="admin-tabs">
        {[
          { id: 'overview', label: 'Overview & Visitors' },
          { id: 'guest-csv', label: 'Guest Post CSV' },
          { id: 'settings', label: 'Admin Security' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`admin-tab ${activeTab === tab.id ? 'is-active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <section className="admin-section">
          <div className="admin-stats-grid">
            <div className="admin-stat-card">
              <span>Total Site Visits</span>
              <strong>{visits.total}</strong>
            </div>
            <div className="admin-stat-card">
              <span>Tracked Pages</span>
              <strong>{Object.keys(visits.byPage || {}).length}</strong>
            </div>
          </div>

          <div className="admin-panel-grid">
            <div className="admin-card">
              <h3>Page-wise Visits</h3>
              <ul className="admin-list">
                {Object.entries(visits.byPage || {}).map(([pg, count]) => (
                  <li key={pg}>
                    <span>/{pg === 'home' ? '' : pg}</span>
                    <strong>{count} visits</strong>
                  </li>
                ))}
              </ul>
            </div>

            <div className="admin-card">
              <h3>Recent Visitor Activity</h3>
              <ul className="admin-list">
                {(visits.recent || []).slice(0, 8).map((v, i) => (
                  <li key={i}>
                    <span>/{v.page === 'home' ? '' : v.page}</span>
                    <small>{v.time}</small>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {activeTab === 'guest-csv' && (
        <section className="admin-section">
          <div className="admin-card admin-csv-box">
            <div>
              <h3>Upload Guest Post Sites CSV</h3>
              <p>CSV columns: <code>website, da, dr, traffic, country, niche, dofollow, tat</code></p>
            </div>
            <label className="admin-upload-btn">
              Upload CSV File
              <input type="file" accept=".csv" onChange={handleCsvUpload} hidden />
            </label>
          </div>
          {csvMessage && <p className="admin-success">{csvMessage}</p>}

          <div className="admin-stats-grid">
            <div className="admin-stat-card">
              <span>Total Uploaded</span>
              <strong>{guestSites.length}</strong>
            </div>
            <div className="admin-stat-card">
              <span>Updated</span>
              <strong style={{ color: '#10b981' }}>{updatedCount}</strong>
            </div>
            <div className="admin-stat-card">
              <span>Remaining</span>
              <strong style={{ color: '#ff4500' }}>{pendingCount}</strong>
            </div>
          </div>

          <div className="admin-card">
            <div className="admin-table-head">
              <h3>Guest Post Sites Dashboard</h3>
              <input
                type="search"
                placeholder="Search domain or niche..."
                value={siteSearch}
                onChange={(e) => setSiteSearch(e.target.value)}
              />
            </div>

            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>WEBSITE</th>
                    <th>DA</th>
                    <th>DR</th>
                    <th>TRAFFIC</th>
                    <th>COUNTRY</th>
                    <th>NICHE</th>
                    <th>DOFOLLOW</th>
                    <th>TAT</th>
                    <th>STATUS</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSites.length === 0 ? (
                    <tr>
                      <td colSpan="10" style={{ textAlign: 'center', color: '#6b7280' }}>
                        No CSV sites uploaded yet.
                      </td>
                    </tr>
                  ) : (
                    filteredSites.map((site) => (
                      <tr key={site.id}>
                        <td><strong>{site.website || site.domain}</strong></td>
                        <td>{site.da || '-'}</td>
                        <td>{site.dr}</td>
                        <td>{site.traffic}</td>
                        <td>{site.country || 'Global'}</td>
                        <td>{site.niche}</td>
                        <td>{site.dofollow || 'Yes'}</td>
                        <td>{site.tat || '2-3 Days'}</td>
                        <td>
                          <span className={`admin-status ${site.status}`}>
                            {site.status === 'updated' ? 'Updated' : 'Remaining'}
                          </span>
                        </td>
                        <td className="admin-row-actions">
                          <button type="button" onClick={() => toggleSiteStatus(site.id)}>
                            {site.status === 'updated' ? 'Mark Pending' : 'Mark Updated'}
                          </button>
                          <button
                            type="button"
                            className="danger"
                            onClick={() => deleteGuestSite(site.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {activeTab === 'settings' && (
        <section className="admin-section">
          <div className="admin-card" style={{ maxWidth: '520px' }}>
            <h3>Set Admin Username &amp; Password</h3>
            <form onSubmit={handleSaveCredentials} className="admin-form">
              <label>
                <span>New Username</span>
                <input
                  type="text"
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                  required
                />
              </label>
              <label>
                <span>New Password</span>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />
              </label>
              {credMessage && <p className="admin-success">{credMessage}</p>}
              <button type="submit" className="admin-btn-primary">
                Save Credentials
              </button>
            </form>
          </div>
        </section>
      )}
    </main>
  )
}
