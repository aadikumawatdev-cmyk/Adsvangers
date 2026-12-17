import Brand_logo from '../../images/Brand_logo.png'
import './Footer.css'

const quickLinks = [
  { label: 'Home', page: 'home', href: '#home' },
  { label: 'About Us', page: 'about', href: '#about' },
  { label: 'Services', page: 'services', href: '#services' },
  { label: 'Press Release', page: 'press-release', href: 'press-release' },
  { label: 'Blog', page: 'blog', href: '#blog' },
  { label: 'Contact', page: 'contact', href: '#contact' },
]

const serviceLinks = [
  { label: 'Classified Ads', href: 'services' },
  { label: 'Paid Guest Post', href: 'services' },
  { label: 'Press Release', href: 'services' },
  { label: 'Blog Post Writing', href: 'services' },
  { label: 'Article Writing', href: 'services' },
  { label: 'Social Media Ads', href: 'services' },
]

function HeadingUnderline() {
  return (
    <div className="adsven-heading-underline" aria-hidden="true">
      <span className="adsven-line-long" />
      <span className="adsven-line-dot" />
      <span className="adsven-line-short" />
    </div>
  )
}

function BrandLogo() {
  return (
    <a href="#home" className="adsven-logo" aria-label="AdsVangers">
      <img
        src={Brand_logo}
        alt="AdsVangers"
        className="adsven-logo-img"
      />
    </a>
  )
}

function Footer({ onNavigate }) {
  function handleLegalNavClick(event, page) {
    if (onNavigate) {
      event.preventDefault()
      onNavigate(page)
    }
  }
  return (
    <div className="adsven-footer-wrapper">
      <footer className="adsven-footer">
        <svg
          className="adsven-footer-waves"
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="waveGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1e3a8a" stopOpacity="0" />
              <stop offset="35%" stopColor="#3b4cca" stopOpacity="0.26" />
              <stop offset="70%" stopColor="#6d28d9" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="waveGrad2" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#312e81" stopOpacity="0.05" />
              <stop offset="45%" stopColor="#4338ca" stopOpacity="0.22" />
              <stop offset="80%" stopColor="#2563eb" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M-60,210 C220,390 520,250 860,300 C1140,340 1310,250 1500,295"
            fill="none"
            stroke="url(#waveGrad1)"
            strokeWidth="2.5"
          />
          <path
            d="M-80,260 C240,180 480,380 820,290 C1120,210 1310,235 1510,275"
            fill="none"
            stroke="url(#waveGrad2)"
            strokeWidth="3"
          />
          <path
            d="M-40,340 C260,265 560,355 910,260 C1190,185 1350,240 1500,210"
            fill="none"
            stroke="url(#waveGrad1)"
            strokeWidth="2"
          />
          <path
            d="M-50,395 C300,320 620,410 980,315 C1240,245 1370,310 1500,360"
            fill="none"
            stroke="url(#waveGrad2)"
            strokeWidth="1.75"
          />
        </svg>

        <div className="adsven-footer-inner">
          <div className="adsven-footer-grid">
            <div className="adsven-col-brand">
              <BrandLogo />
              <p className="adsven-description">
                We connect businesses with quality websites and guest posting opportunities through transparent, reliable, and results-driven solutions.
              </p>
              <div className="adsven-socials" aria-label="Social links">
                <a
                  href="#facebook"
                  className="adsven-social-btn"
                  aria-label="Facebook"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                  </svg>
                </a>
                <a
                  href="#twitter"
                  className="adsven-social-btn"
                  aria-label="Twitter"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
                  </svg>
                </a>
                <a
                  href="#linkedin"
                  className="adsven-social-btn"
                  aria-label="LinkedIn"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
                  </svg>
                </a>
                <a
                  href="#youtube"
                  className="adsven-social-btn"
                  aria-label="YouTube"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.75 12 4.75 12 4.75s-5.93 0-7.64.49A2.75 2.75 0 0 0 2.42 7.2 28.7 28.7 0 0 0 1.93 12a28.7 28.7 0 0 0 .49 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.49 7.64.49 7.64.49s5.93 0 7.64-.49a2.75 2.75 0 0 0 1.94-1.95A28.7 28.7 0 0 0 22.07 12a28.7 28.7 0 0 0-.49-4.81zM10 15V9l5.2 3L10 15z" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="adsven-col">
              <h3 className="adsven-col-title">Quick Links</h3>
              <HeadingUnderline />
              <ul className="adsven-link-list">
                {quickLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="adsven-link"
                      onClick={(event) => handleLegalNavClick(event, item.page)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="adsven-col">
              <h3 className="adsven-col-title">Our Services</h3>
              <HeadingUnderline />
              <ul className="adsven-link-list">
                {serviceLinks.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} className="adsven-link">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="adsven-col">
              <h3 className="adsven-col-title">Get in Touch</h3>
              <HeadingUnderline />
              <ul className="adsven-contact-list">
                {/* <li className="adsven-contact-item">
                  <span className="adsven-contact-badge" aria-hidden="true">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
                    </svg>
                  </span>
                  <span className="adsven-contact-text">9550 Bolsa Ave #126, USA</span>
                </li> */}
                <li className="adsven-contact-item">
                  <span className="adsven-contact-badge" aria-hidden="true">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                    </svg>
                  </span>
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=nidhisharmaks452@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="adsven-contact-link"
                  >
                    nidhisharmaks452@gmail.com
                  </a>
                </li>
                <li className="adsven-contact-item">
                  <span className="adsven-contact-badge" aria-hidden="true">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
                    </svg>
                  </span>
                  <a href="tel:+916377235472" className="adsven-contact-link">
                    +916377235472
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="adsven-footer-bottom">
            <p className="adsven-copyright">
              ©All Copyright 2025 by{' '}
              <span className="adsven-copyright-accent">AdsVangers</span>. All Rights
              Reserved.
            </p>
            <div className="adsven-legal-links">
              <a
                href="#terms"
                className="adsven-legal-link"
                onClick={(event) => handleLegalNavClick(event, 'terms')}
              >
                Terms &amp; Conditions
              </a>
              <a
                href="#privacy"
                className="adsven-legal-link"
                onClick={(event) => handleLegalNavClick(event, 'privacy')}
              >
                Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Footer
