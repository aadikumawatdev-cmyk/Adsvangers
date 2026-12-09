import GuestPostDashboard from '../../components/GuestPostDashboard/GuestPostDashboard'
import bannerAnalyticsBg from '../../images/service-analytics.jpg'
import './GuestPost.css'

export default function GuestPost({ onNavigate }) {
  return (
    <main className="guest-post-page" aria-label="Guest Post Page">
      <header
        className="guest-post-banner"
        style={{ backgroundImage: `url(${bannerAnalyticsBg})` }}
      >
        <div className="guest-post-banner__overlay" aria-hidden="true" />
        <svg
          className="guest-post-banner__waves"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M-40,220 C260,110 560,290 920,165 C1160,85 1330,155 1490,115"
            fill="none"
            stroke="rgba(255, 255, 255, 0.14)"
            strokeWidth="1.5"
          />
          <path
            d="M-40,270 C320,175 640,315 1020,210 C1230,150 1370,195 1490,170"
            fill="none"
            stroke="rgba(255, 77, 28, 0.28)"
            strokeWidth="1.5"
          />
        </svg>

        <div className="guest-post-banner__inner">
          <h1 className="guest-post-banner__title">Guest Post Sites</h1>
          <nav className="guest-post-banner__breadcrumb" aria-label="Breadcrumb">
            <button
              type="button"
              className="guest-post-banner__crumb-btn"
              onClick={() => onNavigate?.('home')}
            >
              Home
            </button>
            <span aria-hidden="true">&rarr;</span>
            <span>Guest Post</span>
          </nav>
        </div>
      </header>

      <GuestPostDashboard onNavigate={onNavigate} />
    </main>
  )
}
