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

function Contact() {
  const [userType, setUserType] = useState('buyer')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: ROLE_OPTIONS[0].services[0],
    message: '',
  })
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
    setSubmitted(true)
    setError('')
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
            <a href="#home" className="contact-breadcrumb-link">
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
                    href="mailto:Nidhi@adsvangers.com"
                    className="contact-card-link"
                  >
                    Nidhi@adsvangers.com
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
                  ✓
                </div>
                <h3 className="contact-success-title">Message Sent!</h3>
                <p className="contact-success-text">
                  Thank you, <strong>{formData.name}</strong>. We received your{' '}
                  <strong>{activeRole.label}</strong> inquiry about{' '}
                  <strong>{formData.service}</strong> and will reply to{' '}
                  <strong>{formData.email}</strong> shortly.
                </p>
                <button
                  type="button"
                  className="contact-submit-btn"
                  onClick={handleReset}
                >
                  Send Another Message
                </button>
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
              campaigns—or a <strong>Publisher</strong> partnering to monetize
              credible editorial content—we deliver transparent metrics, real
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
