import { useState } from 'react'
import SplitTextHeading from '../../components/SplitText/SplitTextHeading'
import serviceAnalytics from '../../images/service-analytics.jpg'
import serviceConsulting from '../../images/service-consulting.jpg'
import serviceManaged from '../../images/service-managed.jpg'
import serviceProtection from '../../images/service-protection.jpg'
import aboutTeam1 from '../../images/about-team-1.jpg'
import aboutTeam2 from '../../images/about-team-2.jpg'
import './Services.css'

const SERVICE_TABS = [
  {
    id: 'digital-ads',
    label: 'DIGITAL ADS',
    services: [
      {
        id: 'classified-ads',
        title: 'Classified Ads',
        subtitle: 'Dofollow Links',
        image: serviceAnalytics,
        description:
          'Promote your products and services on high-authority classified platforms to build quality dofollow backlinks and targeted referral traffic.',
        points: [
          '100% manual submission on high-DA classified sites',
          'Dofollow & indexable backlinks for faster SEO boost',
          'Geo-targeted ad placements with live URL report',
        ],
      },
      {
        id: 'local-citation',
        title: 'Local Citation',
        subtitle: 'Business Listing',
        image: aboutTeam1,
        description:
          'Strengthen your local search presence and Google Map Pack rankings with consistent NAP citations across trusted business directories.',
        points: [
          'Consistent Name, Address & Phone (NAP) listings',
          'Submissions to top local & niche directories',
          'Duplicate listing audit and clean verification report',
        ],
      },
      {
        id: 'social-media-ads',
        title: 'Social Media Ads',
        subtitle: 'Facebook & Instagram',
        image: serviceConsulting,
        description:
          'Reach your ideal audience on Facebook and Instagram with high-converting ad creatives, precise targeting, and ROI-focused optimization.',
        points: [
          'Custom audience & lookalike targeting setup',
          'Scroll-stopping ad copy and creative testing',
          'Pixel tracking & weekly performance reporting',
        ],
      },
      {
        id: 'google-ads',
        title: 'Google Ads',
        subtitle: 'PPC Ads',
        image: serviceProtection,
        description:
          'Capture high-intent buyers at the exact moment they search for your services with structured Google Search and Shopping campaigns.',
        points: [
          'High-intent keyword research & negative sculpting',
          'Conversion-focused ad extensions and landing pages',
          'Bid optimization to lower CPA and maximize ROAS',
        ],
      },
    ],
  },
  {
    id: 'guest-posts',
    label: 'GUEST POSTS',
    services: [
      {
        id: 'paid-guest-posts',
        title: 'Paid Guest Posts',
        subtitle: 'Dofollow & Indexable links',
        image: serviceManaged,
        description:
          'Publish editorial guest articles on real, high-authority websites in your niche to earn permanent dofollow backlinks.',
        points: [
          'DR 50–85+ vetted websites with real organic traffic',
          'Permanent dofollow & Google-indexable backlinks',
          'Pay only when you are satisfied with the live post',
        ],
      },
      {
        id: 'link-insertions',
        title: 'Link Insertions',
        subtitle: 'On Existing Articles',
        image: aboutTeam2,
        description:
          'Place your contextual backlink inside already-indexed, aged articles that already have authority and search traffic.',
        points: [
          'Natural contextual placement in aged, indexed posts',
          'Faster ranking impact than brand-new articles',
          'Niche-relevant anchor text optimization',
        ],
      },
      {
        id: 'press-release',
        title: 'Press Release',
        subtitle: 'Paid Links on Premium Sites',
        image: serviceAnalytics,
        description:
          'Distribute your brand announcements across top-tier news and media publications for instant credibility and visibility.',
        points: [
          'Syndication on Yahoo, USA Today, OpenPR & more',
          'Professional PR formatting and editorial review',
          'Full distribution report with live media links',
        ],
      },
      {
        id: 'banner-ads',
        title: 'Banner Ads',
        subtitle: 'Home Page Ads',
        image: serviceConsulting,
        description:
          'Drive direct brand awareness and high-intent clicks with prominent homepage banner placements on high-traffic industry sites.',
        points: [
          'Above-the-fold homepage & high-visibility slots',
          'Targeted niche publications with real readership',
          'Flexible monthly & quarterly placement packages',
        ],
      },
      {
        id: 'sidebar-links',
        title: 'Header, Footer & Sidebar links',
        subtitle: 'On Organic Traffic Sites',
        image: serviceProtection,
        description:
          'Secure sitewide header, footer, or sidebar placements on established organic-traffic websites for maximum brand exposure.',
        points: [
          'Sitewide visibility across all indexed pages',
          'Vetted domains with steady organic search traffic',
          'Clean, spam-free partner websites only',
        ],
      },
    ],
  },
  {
    id: 'article-writing',
    label: 'ARTICLE WRITING',
    services: [
      {
        id: 'blog-posts-writing',
        title: 'Blog Posts Writing',
        subtitle: 'Manual Written & Unique',
        image: aboutTeam1,
        description:
          'Engaging, SEO-optimized blog posts crafted by human writers to educate your audience and rank for target keywords.',
        points: [
          '100% human-written, plagiarism-free content',
          'Keyword-researched headings & meta descriptions',
          'Formatted for readability and featured snippets',
        ],
      },
      {
        id: 'article-writing-service',
        title: 'Article Writing',
        subtitle: 'Manual Written & Unique',
        image: serviceManaged,
        description:
          'In-depth, authoritative articles tailored for guest posting, industry publications, and thought-leadership campaigns.',
        points: [
          'Thoroughly researched, niche-specific writing',
          'Natural anchor text & editorial link integration',
          'Fast turnaround with unlimited minor revisions',
        ],
      },
      {
        id: 'website-content-writing',
        title: 'Website Content Writing',
        subtitle: 'Manual Written & Unique',
        image: aboutTeam2,
        description:
          'Persuasive, conversion-focused website copy for homepages, service pages, and landing pages that turns visitors into customers.',
        points: [
          'Clear value proposition & persuasive CTAs',
          'On-page SEO structure (H1–H3 & semantic terms)',
          'Tailored to your brand voice and target market',
        ],
      },
      {
        id: 'press-release-writing',
        title: 'Press Release Writing',
        subtitle: 'Manual Written & Unique',
        image: serviceAnalytics,
        description:
          'Journalist-ready press releases written in AP style to maximize media pickup and brand authority.',
        points: [
          'Compelling headline, subhead & executive quote',
          'AP-style formatting ready for major wire distribution',
          'Includes SEO-friendly brand & link mentions',
        ],
      },
    ],
  },
]

export default function Services({ onNavigate }) {
  const [activeTab, setActiveTab] = useState(SERVICE_TABS[0].id)
  const currentTab = SERVICE_TABS.find((tab) => tab.id === activeTab) || SERVICE_TABS[0]

  return (
    <main className="services-page" aria-label="Services Page">
      <header className="services-banner">
        <div className="services-banner__overlay" aria-hidden="true" />
        <div className="services-banner__inner">
          <SplitTextHeading as="h1" className="services-banner__title" text="Services" />
          <div className="services-banner__breadcrumb">
            <button
              type="button"
              className="services-banner__home-btn"
              onClick={() => onNavigate?.('home')}
            >
              Home
            </button>
            <span aria-hidden="true">&rarr;</span>
            <span>Services</span>
          </div>
        </div>
      </header>

      <section className="services-intro">
        <div className="services-intro__container">
          <span className="services-intro__eyebrow">OUR SERVICES</span>
          <SplitTextHeading
            as="h2"
            className="services-intro__title"
            text="SEO, Guest Posting & Digital Marketing Services"
          />
          <p className="services-intro__subtitle">
            Choose a category below to explore our tailored solutions designed to grow your rankings,
            traffic, and revenue.
          </p>

          <div className="services-tabs" role="tablist" aria-label="Service categories">
            {SERVICE_TABS.map((tab) => {
              const isActive = tab.id === activeTab
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`services-tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      <section className="services-list-section" aria-label={currentTab.label}>
        <div className="services-list__container">
          <div className="services-list__grid">
            {currentTab.services.map((service) => (
              <article key={service.id} className="service-item-card">
                <div className="service-item-card__media">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="service-item-card__image"
                  />
                </div>

                <div className="service-item-card__body">
                  <span className="service-item-card__subtitle">{service.subtitle}</span>
                  <SplitTextHeading
                    as="h2"
                    className="service-item-card__title"
                    text={service.title}
                  />
                  <p className="service-item-card__desc">{service.description}</p>

                  <ul className="service-item-card__points">
                    {service.points.map((point) => (
                      <li key={point} className="service-item-card__point">
                        <span className="service-item-card__check" aria-hidden="true">
                          &#10003;
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    className="service-item-card__btn"
                    onClick={() => onNavigate?.('contact')}
                  >
                    Buy Now <span aria-hidden="true">&rarr;</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
