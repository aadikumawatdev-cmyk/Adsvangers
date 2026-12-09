import { useEffect, useRef, useState } from 'react'
import SplitTextHeading from '../../components/SplitText/SplitTextHeading'
import aboutTeamMain from '../../images/about-team-1.jpg'
import aboutTeamSub from '../../images/about-team-2.jpg'
import bannerAnalyticsBg from '../../images/service-analytics.jpg'
import './About.css'

const highlights = [
  'Boost Organic Rankings Through Strategic SEO',
  'Generate Qualified Leads With Targeted PPC Ads',
  'Build Domain Authority With Editorial Backlinks',
  'Drive Measurable ROI Through Growth Analytics',
]

const impactStats = [
  {
    target: 870,
    decimals: 0,
    suffix: 'k+',
    label: 'Brands & Campaigns Scaled',
    caption: 'Organic & paid growth worldwide',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M17 7h4v4" />
      </svg>
    ),
  },
  {
    target: 15,
    decimals: 0,
    suffix: 'k+',
    label: 'High-DA Guest Post Placements',
    caption: 'Vetted editorial backlinks built',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    ),
  },
  {
    target: 3.8,
    decimals: 1,
    suffix: 'x',
    label: 'Average Client Ad ROAS',
    caption: 'Across Google & Meta campaigns',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    target: 98,
    decimals: 0,
    suffix: '%',
    label: 'Client Retention Rate',
    caption: 'Long-term SEO partnerships',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
]

function AnimatedStatValue({ target, decimals, suffix, shouldStart }) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (!shouldStart) return

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) {
      setDisplayValue(target)
      return
    }

    const duration = 8000
    let startTime = null
    let frameId = 0

    function tick(timestamp) {
      if (startTime === null) startTime = timestamp
      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const nextValue = target * eased

      setDisplayValue(nextValue)

      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick)
      } else {
        setDisplayValue(target)
      }
    }

    frameId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(frameId)
    }
  }, [shouldStart, target])

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : Math.round(displayValue).toLocaleString()

  return (
    <span className="about-stat-value">
      <span className="about-stat-number">{formatted}</span>
      <span className="about-stat-suffix">{suffix}</span>
    </span>
  )
}

const processSteps = [
  {
    step: '01',
    progress: 0.25,
    title: 'Audit & Strategy',
    description:
      'We begin by analyzing your website, search rankings, and audience goals to build a tailored SEO & ads strategy.',
  },
  {
    step: '02',
    progress: 0.5,
    title: 'Keyword & Campaign Plan',
    description:
      'We map high-intent keywords, competitor gaps, and ad funnels to structure campaigns that maximize ROI.',
  },
  {
    step: '03',
    progress: 0.75,
    title: 'SEO & Ad Execution',
    description:
      'We implement on-page SEO, high-DA guest posts, and targeted Google & Meta campaigns to drive qualified traffic.',
  },
  {
    step: '04',
    progress: 1,
    title: 'Tracking & Optimization',
    description:
      'Continuous GA4 analytics, rank tracking, and A/B testing to scale conversions and sustain long-term growth.',
  },
]

const PROCESS_RING_RADIUS = 54
const PROCESS_RING_CIRCUMFERENCE = 2 * Math.PI * PROCESS_RING_RADIUS

const agencyPillars = [
  {
    title: 'White-Hat Editorial Backlinks',
    description:
      'Every guest post and link placement is vetted for real organic traffic, clean link profiles, and niche relevance.',
  },
  {
    title: 'Full-Funnel Performance Ads',
    description:
      'Precision search, shopping, and paid social campaigns engineered to lower CPA and turn clicks into revenue.',
  },
  {
    title: 'Results-First Partnership',
    description:
      'Clear deliverables, live KPI reporting, and a transparent approach where your growth and satisfaction come first.',
  },
]

function About() {
  const statsSectionRef = useRef(null)
  const [statsVisible, setStatsVisible] = useState(false)

  useEffect(() => {
    const node = statsSectionRef.current
    if (!node) return

    if (typeof IntersectionObserver === 'undefined') {
      setStatsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStatsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 }
    )

    observer.observe(node)

    return () => {
      observer.disconnect()
    }
  }, [])

  return (
    <div className="about-page">
      <section
        className="about-banner"
        style={{ backgroundImage: `url(${bannerAnalyticsBg})` }}
        aria-label="About Us Banner"
      >
        <div className="about-banner-overlay" aria-hidden="true" />
        <svg
          className="about-banner-waves"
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

        <div className="about-banner-inner">
          <SplitTextHeading as="h1" className="about-banner-title" text="About Us" />
          <nav className="about-breadcrumb" aria-label="Breadcrumb">
            <a href="#home" className="about-breadcrumb-link">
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
              className="about-breadcrumb-arrow"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="M13 6l6 6-6 6" />
            </svg>
            <span className="about-breadcrumb-current" aria-current="page">
              About Us
            </span>
          </nav>
        </div>
      </section>

      <section className="about-intro" aria-label="More About AdsVangers">
        <div className="about-container">
          <div className="about-grid">
            <div className="about-media">
              <div className="about-frame-outline" aria-hidden="true" />
              <img
                src={aboutTeamMain}
                alt="SEO strategist analyzing search performance on a laptop"
                className="about-img-main"
              />
              <img
                src={aboutTeamSub}
                alt="Digital marketing team reviewing campaign analytics"
                className="about-img-sub"
              />
            </div>

            <div className="about-content">
              <div className="about-eyebrow-row">
                <span className="about-eyebrow-line" aria-hidden="true">
                  <span className="about-eyebrow-dot" />
                </span>
                <span className="about-eyebrow-text">MORE ABOUT US</span>
              </div>

              <SplitTextHeading
                as="h2"
                className="about-title"
                text="Empowering Brands with Powerful SEO & Digital Marketing Solutions"
              />

              <p className="about-description">
                At AdsVangers, we help businesses build a stronger digital presence
                through result-driven SEO and performance marketing strategies. From
                technical search optimization and Google Ads to social media growth
                and premium guest posting, our goal is to connect brands with high-intent
                audiences, boost domain authority, and deliver measurable revenue growth.
              </p>

              <div className="about-features">
                <div className="about-feature-item">
                  <span className="about-feature-icon" aria-hidden="true">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="11" cy="11" r="7" />
                      <path d="M21 21l-4.35-4.35" />
                      <path d="M11 8v6M8 11h6" />
                    </svg>
                  </span>
                  <span className="about-feature-label">
                    Data-Driven
                    <br />
                    SEO Strategy
                  </span>
                </div>

                <div className="about-feature-item">
                  <span className="about-feature-icon" aria-hidden="true">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 3v18h18" />
                      <path d="M7 15l4-4 3 3 5-6" />
                      <path d="M16 8h3v3" />
                    </svg>
                  </span>
                  <span className="about-feature-label">
                    High-Authority
                    <br />
                    Link Building
                  </span>
                </div>
              </div>

              <div className="about-exp-row">
                <div className="about-exp-card">
                  <span className="about-exp-number">10+</span>
                  <span className="about-exp-text">
                    Years
                    <br />
                    Experience
                  </span>
                </div>

                <ul className="about-bullets">
                  {highlights.map((item) => (
                    <li key={item} className="about-bullet-item">
                      <span className="about-bullet-icon" aria-hidden="true">
                        <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor">
                          <path d="M4 2.5L8.5 6 4 9.5V2.5z" />
                        </svg>
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="about-cta-row">
                <a href="contact" className="about-cta-btn">
                  <span>Ask For More</span>
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="M13 6l6 6-6 6" />
                  </svg>
                </a>

                <a
                  href="https://wa.me/916377235472"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about-whatsapp-btn"
                  aria-label="Chat with AdsVangers on WhatsApp"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.95L0 24l6.33-1.66a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42zM12.07 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.84 9.84 0 0 1-1.51-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.88-9.88 9.88zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
                  </svg>
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        ref={statsSectionRef}
        className="about-stats-band"
        aria-label="Digital Marketing Impact"
      >
        <div className="about-container">
          <div className="about-stats-grid">
            {impactStats.map((stat) => (
              <div key={stat.label} className="about-stat-card">
                <span className="about-stat-icon" aria-hidden="true">
                  {stat.icon}
                </span>
                <AnimatedStatValue
                  target={stat.target}
                  decimals={stat.decimals}
                  suffix={stat.suffix}
                  shouldStart={statsVisible}
                />
                <span className="about-stat-label">{stat.label}</span>
                <span className="about-stat-caption">{stat.caption}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-process" aria-label="Working Process">
        <div className="about-container">
          <div className="about-section-head">
            <div className="about-eyebrow-row">
              <span className="about-eyebrow-line" aria-hidden="true">
                <span className="about-eyebrow-dot" />
              </span>
              <span className="about-eyebrow-text">WORKING PROCESS</span>
            </div>
            <SplitTextHeading
              as="h2"
              className="about-section-heading"
              text="Get your SEO & marketing growth in 4 easy steps"
            />
          </div>

          <div className="about-process-grid">
            {processSteps.map((item, index) => {
              const dashOffset =
                PROCESS_RING_CIRCUMFERENCE * (1 - item.progress)
              const showArrow = index < processSteps.length - 1

              return (
                <article key={item.step} className="about-process-step">
                  <div className="about-process-visual">
                    <div className="about-process-circle-wrap">
                      <svg
                        className="about-process-ring"
                        viewBox="0 0 120 120"
                        aria-hidden="true"
                      >
                        <circle
                          cx="60"
                          cy="60"
                          r={PROCESS_RING_RADIUS}
                          className="about-process-arc"
                          strokeDasharray={PROCESS_RING_CIRCUMFERENCE}
                          strokeDashoffset={dashOffset}
                        />
                      </svg>
                      <span className="about-process-circle">
                        {item.step}
                      </span>
                    </div>

                    {showArrow && (
                      <span className="about-process-arrow" aria-hidden="true">
                        <svg
                          width="52"
                          height="16"
                          viewBox="0 0 52 16"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M1 8h48" />
                          <path d="M43 3l6 5-6 5" />
                        </svg>
                      </span>
                    )}
                  </div>

                  <h3 className="about-process-title">{item.title}</h3>
                  <p className="about-process-desc">{item.description}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="about-pillars" aria-label="Why Choose AdsVangers">
        <div className="about-container">
          <div className="about-pillars-grid">
            {agencyPillars.map((pillar) => (
              <article key={pillar.title} className="about-pillar-card">
                <span className="about-pillar-dot" aria-hidden="true" />
                <h3 className="about-pillar-title">{pillar.title}</h3>
                <p className="about-pillar-desc">{pillar.description}</p>
              </article>
            ))}
          </div>

          <div className="about-cta-banner">
            <div className="about-cta-banner-copy">
              <span className="about-cta-banner-eyebrow">GROW WITH ADSVANGERS</span>
              <SplitTextHeading
                as="h2"
                className="about-cta-banner-title"
                text="Ready to Rank Higher & Scale Your Digital Revenue?"
              />
            </div>
            <a href="#contact" className="about-cta-btn">
              <span>Request Free SEO Audit</span>
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
