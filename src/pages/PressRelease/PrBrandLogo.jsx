export default function PrBrandLogo({ id, brand }) {
  switch (id) {
    case 'yahoo-finance':
      return (
        <div className="pr-logo pr-logo--yahoo">
          <span className="pr-logo__yahoo-main">yahoo!</span>
          <span className="pr-logo__yahoo-sub">finance</span>
        </div>
      )

    case 'yahoo-bi-200':
      return (
        <div className="pr-logo pr-logo--yahoo-bi">
          <div className="pr-logo__stack">
            <span>Yahoo +</span>
            <span>Business Insider +</span>
            <span>200 outlets</span>
          </div>
          <span className="pr-logo__y-badge">Y!</span>
        </div>
      )

    case 'apnews-100':
      return (
        <div className="pr-logo pr-logo--ap">
          <span className="pr-logo__ap-main">APnews +</span>
          <span className="pr-logo__ap-pill">100 Outlets</span>
        </div>
      )

    case 'silver-dist':
      return (
        <div className="pr-logo pr-logo--tier">
          <svg width="34" height="34" viewBox="0 0 36 36" aria-hidden="true">
            <defs>
              <linearGradient id="silverGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
            </defs>
            <polygon points="18,2 33,10 33,26 18,34 3,26 3,10" fill="url(#silverGrad)" />
            <text x="18" y="23" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800">
              S
            </text>
          </svg>
          <div>
            <span className="pr-logo__tier-name" style={{ color: '#475569' }}>
              Silver
            </span>
            <span className="pr-logo__tier-sub">Distribution</span>
          </div>
        </div>
      )

    case 'gold-dist':
      return (
        <div className="pr-logo pr-logo--tier">
          <svg width="34" height="34" viewBox="0 0 36 36" aria-hidden="true">
            <path d="M5 26L8 11l10 7 10-7 3 15H5z" fill="#eab308" />
            <circle cx="8" cy="9" r="2.2" fill="#ca8a04" />
            <circle cx="18" cy="7" r="2.5" fill="#ca8a04" />
            <circle cx="28" cy="9" r="2.2" fill="#ca8a04" />
          </svg>
          <div>
            <span className="pr-logo__tier-name" style={{ color: '#b45309' }}>
              Gold
            </span>
            <span className="pr-logo__tier-sub">Distribution</span>
          </div>
        </div>
      )

    case 'diamond-dist':
      return (
        <div className="pr-logo pr-logo--tier">
          <svg width="34" height="34" viewBox="0 0 36 36" aria-hidden="true">
            <polygon points="10,6 26,6 33,14 18,31 3,14" fill="#38bdf8" />
            <polygon points="10,6 26,6 22,14 14,14" fill="#bae6fd" />
            <polygon points="14,14 22,14 18,31" fill="#0284c7" />
          </svg>
          <div>
            <span className="pr-logo__tier-name" style={{ color: '#0f172a', letterSpacing: '0.06em' }}>
              DIAMOND
            </span>
            <span className="pr-logo__tier-sub">DISTRIBUTION PACKAGE</span>
          </div>
        </div>
      )

    case 'premium-crypto':
      return (
        <div className="pr-logo pr-logo--tier">
          <div>
            <span className="pr-logo__tier-name" style={{ color: '#92400e', fontSize: '15px' }}>
              Premium
            </span>
            <span className="pr-logo__tier-name" style={{ color: '#1e293b', fontSize: '18px' }}>
              Crypto
            </span>
          </div>
          <svg width="34" height="34" viewBox="0 0 36 36" aria-hidden="true">
            <circle cx="18" cy="18" r="16" fill="#b45309" />
            <circle cx="18" cy="18" r="13" fill="#d97706" />
            <text x="18" y="23" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="800">
              ₿
            </text>
          </svg>
        </div>
      )

    case 'premium-starter':
      return (
        <div className="pr-logo pr-logo--starter">
          <span>Premium Starter</span>
          <div className="pr-logo__starter-bar" />
        </div>
      )

    case 'us-times-now':
      return (
        <div className="pr-logo pr-logo--ustimes">
          <span className="pr-logo__ustimes-us">US</span>
          <span className="pr-logo__ustimes-sub">Times Now</span>
        </div>
      )

    default:
      return (
        <div className="pr-logo pr-logo--default">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#ff4500" strokeWidth="2" aria-hidden="true">
            <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
            <path d="M18 14h-8M15 18h-5M10 6h8v4h-8V6Z" />
          </svg>
          <span>{brand}</span>
        </div>
      )
  }
}
