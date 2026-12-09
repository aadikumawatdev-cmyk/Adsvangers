import { useState } from 'react'
import serviceAnalytics from '../../images/service-analytics.jpg'
import serviceConsulting from '../../images/service-consulting.jpg'
import serviceManaged from '../../images/service-managed.jpg'
import serviceProtection from '../../images/service-protection.jpg'
import aboutTeam1 from '../../images/about-team-1.jpg'
import aboutTeam2 from '../../images/about-team-2.jpg'
import SplitTextHeading from '../SplitText/SplitTextHeading'
import './FeaturedProjects.css'

export const FEATURED_PROJECTS = [
  {
    id: 'organic-traffic-growth',
    category: 'SEO & Analytics',
    title: 'Organic Traffic Growth',
    image: serviceAnalytics,
    client: 'FinTech SaaS Platform',
    duration: '6 Months',
    metrics: [
      { label: 'Organic Traffic', value: '+240%' },
      { label: 'Top-3 Keywords', value: '85+' },
      { label: 'Domain Rating', value: 'DR 68' },
    ],
    summary:
      'Comprehensive technical SEO overhaul, keyword clustering, and conversion-focused landing pages that scaled non-branded organic traffic.',
    challenge:
      'The client struggled with stagnating organic visibility and high customer acquisition costs from paid channels.',
    solution:
      'We resolved crawlability bottlenecks, rebuilt internal linking architecture, and targeted high-intent commercial keywords.',
  },
  {
    id: 'high-dr-guest-posting',
    category: 'Link Building',
    title: 'High-DR Guest Posting',
    image: serviceConsulting,
    client: 'B2B Cloud Solutions',
    duration: '4 Months',
    metrics: [
      { label: 'Editorial Backlinks', value: '60+' },
      { label: 'Avg. Site Authority', value: 'DR 72' },
      { label: 'Referral Leads', value: '+135%' },
    ],
    summary:
      'Manual outreach and editorial guest post placements on vetted industry publications to build lasting domain authority.',
    challenge:
      'Competitors dominated competitive SERPs due to stronger backlink profiles and brand mentions.',
    solution:
      'Executed niche-relevant guest posting with natural anchor distribution on high-traffic, real-audience websites.',
  },
  {
    id: 'authority-content-hub',
    category: 'Content Marketing',
    title: 'Authority Content Hub',
    image: serviceManaged,
    client: 'HealthTech Brand',
    duration: '5 Months',
    metrics: [
      { label: 'Organic Leads', value: '+190%' },
      { label: 'Avg. Time on Page', value: '4m 12s' },
      { label: 'Featured Snippets', value: '34' },
    ],
    summary:
      'Topic-cluster content strategy designed to capture top-of-funnel and bottom-of-funnel search intent.',
    challenge:
      'Existing blog posts were disconnected, thin, and failed to rank on page one for core industry terms.',
    solution:
      'Created pillar pages supported by expert-reviewed cluster articles optimized for semantic search and featured snippets.',
  },
  {
    id: 'roas-paid-search',
    category: 'Performance Ads',
    title: 'ROAS Paid Search',
    image: serviceProtection,
    client: 'D2C E-Commerce Store',
    duration: '3 Months',
    metrics: [
      { label: 'Return on Ad Spend', value: '4.8x' },
      { label: 'Cost Per Acquisition', value: '-38%' },
      { label: 'Conversion Rate', value: '5.4%' },
    ],
    summary:
      'Full-funnel Google Ads and Meta retargeting campaigns engineered to maximize profitable revenue.',
    challenge:
      'Rising CPCs and broad targeting were draining ad spend without delivering consistent conversions.',
    solution:
      'Restructured campaigns around high-intent search terms, negative keyword sculpting, and dedicated CRO landing pages.',
  },
  {
    id: 'local-pack-domination',
    category: 'Local SEO',
    title: 'Local Pack Domination',
    image: aboutTeam1,
    client: 'Multi-Location Clinic',
    duration: '4 Months',
    metrics: [
      { label: 'Map Pack Rankings', value: '#1–#3' },
      { label: 'Direction Requests', value: '+310%' },
      { label: 'Inbound Calls', value: '+175%' },
    ],
    summary:
      'Google Business Profile optimization, local citation building, and location-specific landing pages.',
    challenge:
      'Clinics were invisible in local map packs across 12 service areas despite strong offline reputation.',
    solution:
      'Standardized NAP citations, implemented local schema markup, and launched geo-targeted service pages.',
  },
  {
    id: 'technical-seo-audit',
    category: 'E-Commerce SEO',
    title: 'Technical SEO Audit',
    image: aboutTeam2,
    client: 'Global Retail Marketplace',
    duration: '5 Months',
    metrics: [
      { label: 'Core Web Vitals', value: '98/100' },
      { label: 'Indexed Pages', value: '+42%' },
      { label: 'Organic Revenue', value: '+165%' },
    ],
    summary:
      'Enterprise-scale crawl budget optimization, faceted navigation fixes, and structured product schema.',
    challenge:
      'Duplicate parameter URLs and slow mobile load times were hurting rankings across 15,000+ product pages.',
    solution:
      'Implemented canonical rules, pruned low-value index bloat, and optimized JavaScript rendering.',
  },
]

export default function FeaturedProjects({ onSelectProject }) {
  const [startIndex, setStartIndex] = useState(0)
  const visibleCount = 4
  const maxIndex = Math.max(0, FEATURED_PROJECTS.length - visibleCount)

  const handlePrev = () => {
    setStartIndex((prev) => (prev <= 0 ? maxIndex : prev - 1))
  }

  const handleNext = () => {
    setStartIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
  }

  return (
    <section className="featured-projects" aria-labelledby="featured-projects-heading">
      <div className="featured-projects__container">
        <div className="featured-projects__header" data-aos="fade-up">
          <div className="featured-projects__heading-wrap">
            <div className="featured-projects__eyebrow">
              <span className="featured-projects__eyebrow-line" aria-hidden="true">
                <span className="featured-projects__eyebrow-dot" />
              </span>
              <span className="featured-projects__eyebrow-text">OUR PROJECTS</span>
            </div>

            <SplitTextHeading
              as="h2"
              id="featured-projects-heading"
              className="featured-projects__title"
              text="Featured projects we’re proud to share"
            />
          </div>

          <div className="featured-projects__controls">
            <button
              type="button"
              className="featured-projects__nav-btn"
              onClick={handlePrev}
              aria-label="Previous projects"
            >
              &#8592;
            </button>
            <button
              type="button"
              className="featured-projects__nav-btn"
              onClick={handleNext}
              aria-label="Next projects"
            >
              &#8594;
            </button>
          </div>
        </div>

        <div className="featured-projects__viewport" data-aos="fade-up">
          <div
            className="featured-projects__track"
            style={{
              transform: `translateX(-${startIndex * 25}%)`,
            }}
          >
            {FEATURED_PROJECTS.map((project) => (
              <div key={project.id} className="featured-projects__slide">
                <article
                  className="featured-projects__card"
                  onClick={() => onSelectProject?.(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      onSelectProject?.(project)
                    }
                  }}
                >
                  <div className="featured-projects__image-wrap">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="featured-projects__image"
                    />
                  </div>

                  <div className="featured-projects__floating">
                    <span className="featured-projects__category">{project.category}</span>
                    <h3 className="featured-projects__card-title">{project.title}</h3>
                    <div className="featured-projects__divider" />
                    <span className="featured-projects__link">
                      View Details <span aria-hidden="true">&#8599;</span>
                    </span>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
