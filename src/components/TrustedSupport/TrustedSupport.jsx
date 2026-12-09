import { useState } from 'react'
import heroOffice from '../../images/support-marketing-new.jpg'
import supportVr from '../../images/support-vr.png'
import Button from '../Button/Button'
import { CheckIcon } from '../Icons/Icons'
import SplitTextHeading from '../SplitText/SplitTextHeading'
import './TrustedSupport.css'

const TABS = [
  {
    id: 'mission',
    label: 'Our Mission',
    text: 'We help businesses grow online through effective SEO and digital marketing strategies that increase visibility, attract the right audience, and generate quality leads.',
    items: [
      'Result-Driven SEO Strategies',
      'Data-Driven Marketing Campaigns',
      'Improved Online Brand Visibility',
      'Lead Generation & Business Growth',
    ],
  },
  {
    id: 'vision',
    label: 'Our Vision',
    text: 'Our vision is to empower brands with innovative digital solutions that strengthen online presence, build brand authority, and create lasting business growth.',
    items: [
      'Stronger Search Engine Presence',
      'Innovative Digital Strategies',
      'Sustainable Business Growth',
      'Long-Term Brand Success',
    ],
  },
  {
    id: 'history',
    label: 'Our History',
    text: 'We combine smart SEO, creative content, and data-driven marketing strategies to improve website performance, reach target audiences, and deliver measurable results.',
    items: [
      'Strategic SEO & Keyword Research',
      'Customized Marketing Campaigns',
      'Performance Optimization',
      'Measurable Results & Better ROI',
    ],
  },
]

export default function TrustedSupport({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('mission')
  const currentTab = TABS.find((tab) => tab.id === activeTab) || TABS[0]

  const handleDiscoverClick = (event) => {
    if (onNavigate) {
      event.preventDefault()
      onNavigate('about')
    }
  }

  return (
    <section className="support" id="about">
      <div className="support__container">
        <div className="support__media">
          <div className="support__photo-wrap">
            <img
              src={heroOffice}
              alt="IT specialist working on solutions"
              className="support__photo"
            />

            <div className="support__chart-card" aria-hidden="true">
              <div className="support__chart-header">
                <span className="support__chart-value">$120,544</span>
                <span className="support__chart-from">From $108,865</span>
              </div>

              <svg
                className="support__chart-svg"
                viewBox="0 0 150 54"
                fill="none"
              >
                <defs>
                  <linearGradient id="supportChartFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.02" />
                  </linearGradient>
                </defs>
                <path
                  d="M2 46 L18 42 L30 44 L44 26 L56 38 L70 31 L84 35 L98 16 L112 24 L126 12 L148 34 L148 54 L2 54 Z"
                  fill="url(#supportChartFill)"
                />
                <path
                  d="M2 46 L18 42 L30 44 L44 26 L56 38 L70 31 L84 35 L98 16 L112 24 L126 12 L148 34"
                  stroke="#7c3aed"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="support__content">
          <div className="support__eyebrow">
            <span className="support__eyebrow-line" aria-hidden="true" />
            <span className="support__eyebrow-text">Our Trusted Support</span>
          </div>

          <SplitTextHeading
            as="h2"
            className="support__title"
            text="Growing Your Business with Powerful SEO & Digital Marketing Strategies"
          />

          <div className="support__tabs" role="tablist" aria-label="Company overview">
            {TABS.map((tab) => (
              <a
                key={tab.id}
                href={`#${tab.id}`}
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`support__tab ${activeTab === tab.id ? 'is-active' : ''}`}
                onClick={(event) => {
                  event.preventDefault()
                  setActiveTab(tab.id)
                }}
              >
                {tab.label}
              </a>
            ))}
          </div>

          <p className="support__text">{currentTab.text}</p>

          <ul className="support__list">
            {currentTab.items.map((item) => (
              <li key={item} className="support__list-item">
                <span className="support__check">
                  <CheckIcon />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="support__actions">
            <Button href="#about" onClick={handleDiscoverClick}>
              Discover More
            </Button>
          </div>
        </div>
      </div>

      <img
        src={supportVr}
        alt=""
        aria-hidden="true"
        className="support__decor"
      />
    </section>
  )
}
