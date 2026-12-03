import { useState } from 'react'
import './Contact.css'

const initialForm = {
  name: '',
  email: '',
  service: 'AI-Powered Solutions',
  message: '',
}

const serviceOptions = [
  'AI-Powered Solutions',
  'Custom Technology',
  'Customer Feedback',
  'Machine Learning',
  'Language Processing',
  'Computer Vision',
]

function Contact() {
  const [formData, setFormData] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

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
    setFormData(initialForm)
    setSubmitted(false)
    setError('')
  }

  return (
    <section className="contact-page" aria-label="Contact Page">
      <div className="contact-hero-wrap">
        <div className="contact-hero">
          <span className="contact-eyebrow">GET IN TOUCH</span>
          <h1 className="contact-hero-title">Contact Us</h1>
          <p className="contact-hero-subtitle">
            Have a question or ready to launch your next campaign with AdsVangers?
            Reach out to our team and we will get back to you promptly.
          </p>
        </div>
      </div>

      <div className="contact-container">
        <div className="contact-grid">
          <div className="contact-info-col">
            <h2 className="contact-section-title">Let&apos;s Start a Conversation</h2>
            <div className="contact-underline" aria-hidden="true">
              <span className="contact-line-long" />
              <span className="contact-line-dot" />
              <span className="contact-line-short" />
            </div>
            <p className="contact-info-desc">
              Our operations focus on data protection, security, and reliable
              technology delivery. Connect with us through any of the channels below.
            </p>

            <div className="contact-cards">
              <div className="contact-card">
                <span className="contact-card-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
                  </svg>
                </span>
                <div>
                  <h3 className="contact-card-label">Office Address</h3>
                  <p className="contact-card-value">9550 Bolsa Ave #126, USA</p>
                </div>
              </div>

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
            <h2 className="contact-section-title">Send Us a Message</h2>
            <div className="contact-underline" aria-hidden="true">
              <span className="contact-line-long" />
              <span className="contact-line-dot" />
              <span className="contact-line-short" />
            </div>

            {submitted ? (
              <div className="contact-success" role="status">
                <div className="contact-success-badge" aria-hidden="true">
                  ✓
                </div>
                <h3 className="contact-success-title">Message Sent!</h3>
                <p className="contact-success-text">
                  Thank you, <strong>{formData.name}</strong>. We received your
                  inquiry about <strong>{formData.service}</strong> and will reply
                  to <strong>{formData.email}</strong> shortly.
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
                    {serviceOptions.map((option) => (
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
                    placeholder="Tell us about your project or inquiry..."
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
    </section>
  )
}

export default Contact
