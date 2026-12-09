import { useState } from 'react'
import serviceAnalytics from '../../images/service-analytics.jpg'
import serviceConsulting from '../../images/service-consulting.jpg'
import serviceManaged from '../../images/service-managed.jpg'
import serviceProtection from '../../images/service-protection.jpg'
import serviceCloud from '../../images/services-marketing-new.jpg'
import { CheckIcon } from '../Icons/Icons'
import SplitTextHeading from '../SplitText/SplitTextHeading'
import './BestServices.css'

const SERVICE_TABS = [
  {
    id: 'seo',
    label: 'SEO Optimization',
    subtitle: 'Rank higher on search engines and drive qualified organic traffic',
    description:
      'We combine technical SEO, keyword research, and high-authority link building to boost your search visibility and turn organic visitors into loyal customers.',
    items: [
      'Technical & On-Page SEO',
      'Keyword & Competitor Research',
      'High-Authority Link Building',
    ],
    image: serviceCloud,
    alt: 'SEO optimization and search growth strategy',
  },
  {
    id: 'ppc',
    label: 'Performance & PPC Ads',
    subtitle: 'Maximize ROI with data-driven Google and Meta ad campaigns',
    description:
      'Launch high-converting paid search and social campaigns engineered for lower cost-per-click, precise audience targeting, and measurable revenue growth.',
    items: [
      'Google Search & Shopping Ads',
      'Meta & LinkedIn Paid Campaigns',
      'Landing Page & ROAS Optimization',
    ],
    image: serviceProtection,
    alt: 'Performance marketing and paid advertising campaigns',
  },
  {
    id: 'social',
    label: 'Social Media Marketing',
    subtitle: 'Build an engaged community and grow your brand presence daily',
    description:
      'From scroll-stopping creatives to full-funnel social calendars, we help your brand connect with the right audience across Instagram, LinkedIn, and YouTube.',
    items: [
      'Creative Reels & Ad Design',
      'Audience & Community Growth',
      'Influencer & Brand Partnerships',
    ],
    image: serviceAnalytics,
    alt: 'Social media marketing and brand engagement',
  },
  {
    id: 'content',
    label: 'Content & Brand Strategy',
    subtitle: 'Craft compelling messaging that converts prospects into buyers',
    description:
      'We create SEO-ready blogs, conversion copywriting, and email automation flows that nurture leads and strengthen your brand authority.',
    items: [
      'SEO Content & Copywriting',
      'Email & Funnel Automation',
      'Brand Positioning & Messaging',
    ],
    image: serviceConsulting,
    alt: 'Content marketing and digital brand strategy',
  },
  {
    id: 'analytics',
    label: 'CRO & Growth Analytics',
    subtitle: 'Track every click, funnel step, and conversion in real time',
    description:
      'Turn marketing data into clear growth actions with GA4 tracking, A/B testing, and conversion rate optimization across your website.',
    items: [
      'GA4 & Conversion Tracking',
      'A/B Testing & Funnel Audits',
      'Monthly ROI & Growth Reports',
    ],
    image: serviceManaged,
    alt: 'Digital marketing analytics and conversion tracking',
  },
]

export default function BestServices() {
  const [activeId, setActiveId] = useState('seo')
  const activeService =
    SERVICE_TABS.find((tab) => tab.id === activeId) || SERVICE_TABS[0]

  return (
    <section className="best-services" id="services">
      <div className="best-services__container">
        <div className="best-services__header">
          <div className="best-services__eyebrow">
            <span className="best-services__eyebrow-line" aria-hidden="true" />
            <span className="best-services__eyebrow-text">Our Best Services</span>
          </div>
          <SplitTextHeading
            as="h2"
            className="best-services__title"
            text="Best Innovative Solution for Businesses"
          />
        </div>

        <div className="best-services__card">
          <div className="best-services__tabs" role="tablist" aria-label="Services">
            {SERVICE_TABS.map((tab) => {
              const isActive = tab.id === activeId
              return (
                <a
                  key={tab.id}
                  href={`#${tab.id}`}
                  role="tab"
                  aria-selected={isActive}
                  className={`best-services__tab ${isActive ? 'is-active' : ''}`}
                  onClick={(event) => {
                    event.preventDefault()
                    setActiveId(tab.id)
                  }}
                >
                  <span>{tab.label}</span>
                  {isActive && (
                    <span className="best-services__tab-arrow" aria-hidden="true">
                      ↗
                    </span>
                  )}
                </a>
              )
            })}
          </div>

          <div className="best-services__body" role="tabpanel">
            <h3 className="best-services__subtitle">{activeService.subtitle}</h3>
            <p className="best-services__desc">{activeService.description}</p>

            <ul className="best-services__list">
              {activeService.items.map((item) => (
                <li key={item} className="best-services__list-item">
                  <span className="best-services__check">
                    <CheckIcon />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="best-services__media">
            <img
              src={activeService.image}
              alt={activeService.alt}
              className="best-services__image"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
