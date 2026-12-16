import { useState } from 'react'
import SplitTextHeading from '../../components/SplitText/SplitTextHeading'
import avatarBuyer from '../../images/avatar-1.jpg'
import avatarPublisher from '../../images/avatar-2.jpg'
import bannerAnalyticsBg from '../../images/service-analytics.jpg'
import './Contact.css'

const ROLE_OPTIONS = [
  {
    id: 'buyer',
    label: 'For Buyer',
    avatar: avatarBuyer,
    alt: 'Buyer avatar',
    placeholder:
      'Tell us about your target keywords, website URL, guest post goals, or ad budget...',
    services: [
      'Guest Post Placements',
      'SEO & Link Building',
      'Google & Meta Ads',
      'Content & PR Marketing',
      'Technical SEO Audit',
      'Full-Funnel Digital Marketing',
    ],
  },
  {
    id: 'publisher',
    label: 'For Publisher',
    avatar: avatarPublisher,
    alt: 'Publisher avatar',
    placeholder:
      'Share your website URL, niche, monthly organic traffic, DA/DR metrics, and collaboration details...',
    services: [
      'List Your Website for Guest Posts',
      'Sponsored Article Partnerships',
      'Niche Editorial Collaborations',
      'High-DA Site Monetization',
    ],
  },
]

const SEO_OVERVIEW_CARDS = [
  {
    title: 'Search Engine Optimization (SEO)',
    description:
      'Technical site audits, search-intent keyword research, and on-page optimization built to capture high-converting organic traffic and lasting Google rankings.',
  },
  {
    title: 'Authority Guest Posting & Backlinks',
    description:
      'Connect with vetted, real-traffic publications for white-hat editorial placements that strengthen domain authority and accelerate keyword movement.',
  },
  {
    title: 'Performance & Paid Digital Ads',
    description:
      'Data-backed Google Search, Shopping, and Meta ad funnels engineered to reduce acquisition costs, generate qualified leads, and scale measurable ROAS.',
  },
]

function getInitialQuoteState() {
  try {
    const raw = window.sessionStorage.getItem('adsvangers_quote_site')
    if (raw) {
      window.sessionStorage.removeItem('adsvangers_quote_site')
      const site = JSON.parse(raw)
      if (site?.domain) {
        return {
          name: '',
          email: '',
          service: 'Guest Post Placements',
          message: `Hi AdsVangers team, I would like to request the guest post price for ${site.domain} (DA: ${site.da}, DR: ${site.dr}, Traffic: ${site.traffic}, Niche: ${site.niche}).`,
        }
      }
    }
  } catch {
    // Ignore storage read errors
  }

  return {
    name: '',
    email: '',
    service: ROLE_OPTIONS[0].services[0],
    message: '',
  }
}

function buildGmailComposeUrl(roleLabel, data) {
  const subject = `[AdsVangers Inquiry - ${roleLabel}] ${data.service}`
  const body = [
    `Reply-To: ${data.email.trim()}`,
    `Inquiry Type: ${roleLabel}`,
    `Full Name: ${data.name.trim()}`,
    `Email Address: ${data.email.trim()}`,
    `Service: ${data.service}`,
    '',
    'Message:',
    data.message.trim(),
  ].join('\n')

  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    'nidhisharmaks452@gmail.com'
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

function Contact() {
  const [userType, setUserType] = useState('buyer')
  const [formData, setFormData] = useState(getInitialQuoteState)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const activeRole =
    ROLE_OPTIONS.find((role) => role.id === userType) || ROLE_OPTIONS[0]

  function handleRoleSelect(roleId) {
    const nextRole =
      ROLE_OPTIONS.find((role) => role.id === roleId) || ROLE_OPTIONS[0]
    setUserType(roleId)
    setFormData((prev) => ({
      ...prev,
      service: nextRole.services[0],
    }))
    if (error) setError('')
  }

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (error) setError('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError('Please fill in your name, email, and message.')
      return
    }

    const gmailUrl = buildGmailComposeUrl(activeRole.label, formData)
    setSubmitted(true)
    setError('')
    window.open(gmailUrl, '_blank', 'noopener,noreferrer')
  }

  function handleReset() {
    setFormData({
      name: '',
      email: '',
      service: activeRole.services[0],
      message: '',
    })
    setSubmitted(false)
    setError('')
  }

  return (
    <section className="contact-page" aria-label="Contact Page">
      <div
        className="contact-hero"
        style={{ backgroundImage: `url(${bannerAnalyticsBg})` }}
      >
        <div className="contact-hero-overlay" aria-hidden="true" />
        <svg
          className="contact-hero-waves"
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

        <div className="contact-hero-inner">
          <SplitTextHeading as="h1" className="contact-hero-title" text="Contact Us" />
          <nav className="contact-breadcrumb" aria-label="Breadcrumb">
            <a href="home" className="contact-breadcrumb-link">
              Home
            </a>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="contact-breadcrumb-arrow"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="M13 6l6 6-6 6" />
            </svg>
            <span className="contact-breadcrumb-current" aria-current="page">
              Contact Us
            </span>
          </nav>
        </div>
      </div>

      <div className="contact-container">
        <div className="contact-grid">
          <div className="contact-info-col">
            <SplitTextHeading
              as="h2"
              className="contact-section-title"
              text="Let's Start a Conversation"
            />
            <div className="contact-underline" aria-hidden="true">
              <span className="contact-line-long" />
              <span className="contact-line-dot" />
              <span className="contact-line-short" />
            </div>
            <p className="contact-info-desc">
              Ready to scale your search rankings, acquire high-authority backlinks,
              or monetize your publication? Connect with our SEO and digital marketing
              specialists through any of the channels below.
            </p>

            <div className="contact-cards">
              {/* <div className="contact-card">
                <span className="contact-card-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
                  </svg>
                </span>
                <div>
                  <h3 className="contact-card-label">Office Address</h3>
                  <p className="contact-card-value">9550 Bolsa Ave #126, USA</p>
                </div>
              </div> */}

              <div className="contact-card">
                <span className="contact-card-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                </span>
                <div>
                  <h3 className="contact-card-label">Email Us</h3>
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=nidhisharmaks452@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-card-link"
                  >
                    nidhisharmaks452@gmail.com
                  </a>
                </div>
              </div>

              <div className="contact-card">
                <span className="contact-card-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
                  </svg>
                </span>
                <div>
                  <h3 className="contact-card-label">Call Us</h3>
                  <a href="tel:+916377235472" className="contact-card-link">
                    +91 6377235472
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-social-grid" aria-label="Social media channels">
              <a
                href="https://wa.me/916377235472"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-btn contact-social-btn--whatsapp"
              >
                <span className="contact-social-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.95L0 24l6.33-1.66a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42zM12.07 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.84 9.84 0 0 1-1.51-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.88-9.88 9.88zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
                  </svg>
                </span>
                <span className="contact-social-meta">
                  <span className="contact-social-name">WhatsApp</span>
                  <span className="contact-social-sub">Chat Now</span>
                </span>
              </a>

              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-btn contact-social-btn--twitter"
              >
                <span className="contact-social-icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.162 5.656a8.384 8.384 0 0 1-2.402.658A4.196 4.196 0 0 0 21.6 4c-.82.488-1.719.83-2.656 1.015a4.182 4.182 0 0 0-7.126 3.814 11.874 11.874 0 0 1-8.62-4.37 4.168 4.168 0 0 0-.566 2.103c0 1.45.738 2.731 1.86 3.481a4.168 4.168 0 0 1-1.894-.523v.052a4.185 4.185 0 0 0 3.355 4.101 4.21 4.21 0 0 1-1.89.072A4.185 4.185 0 0 0 7.97 16.65a8.394 8.394 0 0 1-6.191 1.732 11.83 11.83 0 0 0 6.41 1.88c7.693 0 11.9-6.373 11.9-11.9 0-.18-.005-.362-.013-.54a8.496 8.496 0 0 0 2.087-2.165Z" />
                  </svg>
                </span>
                <span className="contact-social-meta">
                  <span className="contact-social-name">Twitter</span>
                  <span className="contact-social-sub">Follow Updates</span>
                </span>
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-btn contact-social-btn--instagram"
              >
                <span className="contact-social-icon" aria-hidden="true">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
                    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
                    <circle cx="17.5" cy="6.5" r="1.25" fill="currentColor" />
                  </svg>
                </span>
                <span className="contact-social-meta">
                  <span className="contact-social-name">Instagram</span>
                  <span className="contact-social-sub">Follow Brand</span>
                </span>
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-btn contact-social-btn--linkedin"
              >
                <span className="contact-social-icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002ZM7 8.48H3V21h4V8.48Zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68Z" />
                  </svg>
                </span>
                <span className="contact-social-meta">
                  <span className="contact-social-name">LinkedIn</span>
                  <span className="contact-social-sub">Connect Now</span>
                </span>
              </a>
            </div>
          </div>

          <div className="contact-form-card">
            <SplitTextHeading
              as="h2"
              className="contact-section-title"
              text="Send Us a Message"
            />
            <div className="contact-underline" aria-hidden="true">
              <span className="contact-line-long" />
              <span className="contact-line-dot" />
              <span className="contact-line-short" />
            </div>

            <div
              className="contact-role-switch"
              role="group"
              aria-label="Select inquiry type"
            >
              {ROLE_OPTIONS.map((role) => {
                const isActive = userType === role.id
                return (
                  <button
                    key={role.id}
                    type="button"
                    aria-pressed={isActive}
                    className={`contact-role-btn ${isActive ? 'is-active' : ''}`}
                    onClick={() => handleRoleSelect(role.id)}
                  >
                    <img
                      src={role.avatar}
                      alt={role.alt}
                      className="contact-role-avatar"
                    />
                    <span className="contact-role-label">{role.label}</span>
                    <span className="contact-role-status" aria-hidden="true" />
                  </button>
                )
              })}
            </div>

            {submitted ? (
              <div className="contact-success" role="status">
                <div className="contact-success-badge" aria-hidden="true">
                  Γ£ô
                </div>
                <h3 className="contact-success-title">Message Sent!</h3>
                <p className="contact-success-text">
                  Thank you, <strong>{formData.name}</strong>. We received your{' '}
                  <strong>{activeRole.label}</strong> inquiry about{' '}
                  <strong>{formData.service}</strong> and will reply to{' '}
                  <strong>{formData.email}</strong> shortly.
                </p>
                <div className="contact-success-actions">
                  <a
                    href={buildGmailComposeUrl(activeRole.label, formData)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-submit-btn contact-mailto-link"
                  >
                    Open Email Draft
                  </a>
                  <button
                    type="button"
                    className="contact-submit-btn contact-reset-btn"
                    onClick={handleReset}
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="contact-form-row">
                  <label className="contact-field">
                    <span className="contact-field-label">Full Name *</span>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      required
                    />
                  </label>

                  <label className="contact-field">
                    <span className="contact-field-label">Email Address *</span>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      required
                    />
                  </label>
                </div>

                <label className="contact-field">
                  <span className="contact-field-label">Service</span>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                  >
                    {activeRole.services.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="contact-field">
                  <span className="contact-field-label">Message *</span>
                  <textarea
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={activeRole.placeholder}
                    required
                  />
                </label>

                {error && (
                  <p className="contact-error" role="alert">
                    {error}
                  </p>
                )}

                <button type="submit" className="contact-submit-btn">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <section
        className="contact-seo-section"
        aria-label="SEO and Digital Marketing Overview"
      >
        <div className="contact-seo-container">
          <div className="contact-seo-header">
            <div className="contact-seo-eyebrow-row">
              <span className="contact-seo-eyebrow-line" aria-hidden="true">
                <span className="contact-seo-eyebrow-dot" />
              </span>
              <span className="contact-seo-eyebrow-text">
                SEO &amp; DIGITAL MARKETING
              </span>
            </div>
            <SplitTextHeading
              as="h2"
              className="contact-seo-title"
              text="Result-Driven Search Optimization & Growth Marketing for Brands & Publishers"
            />
            <p className="contact-seo-desc">
              At AdsVangers, our SEO and digital marketing ecosystem bridges ambitious
              businesses with high-authority publishers. Whether you are a{' '}
              <strong>Buyer</strong> looking to boost organic rankings through
              contextual backlinks, technical SEO, and high-ROAS Google &amp; Meta
              campaignsΓÇöor a <strong>Publisher</strong> partnering to monetize
              credible editorial contentΓÇöwe deliver transparent metrics, real
              traffic, and measurable growth at every step.
            </p>
          </div>

          <div className="contact-seo-grid">
            {SEO_OVERVIEW_CARDS.map((card) => (
              <article key={card.title} className="contact-seo-card">
                <span className="contact-seo-card-accent" aria-hidden="true" />
                <h3 className="contact-seo-card-title">{card.title}</h3>
                <p className="contact-seo-card-text">{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </section>
  )
}

export default Contact
