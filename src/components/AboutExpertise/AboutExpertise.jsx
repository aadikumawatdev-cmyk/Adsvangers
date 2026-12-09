import aboutTeam1 from '../../images/about-marketing-new.jpg'
import aboutTeam2 from '../../images/about-team-2.jpg'
import SplitTextHeading from '../SplitText/SplitTextHeading'
import './AboutExpertise.css'

const FEATURES = [
  {
    id: 'seo-authority',
    title: 'White-Hat SEO & Backlinks',
    description: 'High-authority guest posting and editorial links that boost search rankings safely.',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="M21 21l-4.35-4.35" />
        <path d="M8 11l2 2 4-4" />
      </svg>
    ),
  },
  {
    id: 'growth-marketing',
    title: 'Data-Driven Campaigns',
    description: 'Targeted digital marketing strategies built to maximize organic traffic and ROI.',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 3v18h18" />
        <path d="M7 14l4-4 4 3 5-6" />
      </svg>
    ),
  },
]

export default function AboutExpertise() {
  return (
    <section className="about-expertise" aria-labelledby="about-expertise-heading">
      <div className="about-expertise__container">
        <div className="about-expertise__media" data-aos="fade-up">
          <div className="about-expertise__main-image-wrap">
            <img
              src={aboutTeam1}
              alt="IT specialist working on code at a workstation"
              className="about-expertise__main-image"
            />
          </div>

          <svg
            className="about-expertise__accent"
            viewBox="0 0 64 56"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M6 10c7-4 14 2 10 8-3 4-9 1-7-4 2-6 14-6 20 2 5 7 7 18 7 31"
              stroke="#ff4500"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M36 47c4-11 10-18 19-23M36 47c6-4 13-5 20-3"
              stroke="#ff4500"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>

          <div className="about-expertise__overlay-image-wrap">
            <img
              src={aboutTeam2}
              alt="Team collaborating around a computer screen"
              className="about-expertise__overlay-image"
            />
          </div>

          <div className="about-expertise__experience">
            <span className="about-expertise__experience-number">25+</span>
            <span className="about-expertise__experience-label">
              Year Of Working
              <br />
              Experience
            </span>
          </div>
        </div>

        <div className="about-expertise__content" data-aos="fade-up">
          <div className="about-expertise__eyebrow">
            <span className="about-expertise__eyebrow-line" aria-hidden="true">
              <span className="about-expertise__eyebrow-dot" />
            </span>
            <span className="about-expertise__eyebrow-text">
              BRANDS TRUST OUR SEO &amp; DIGITAL MARKETING
            </span>
          </div>

          <SplitTextHeading
            as="h2"
            id="about-expertise-heading"
            className="about-expertise__title"
            text="Our Growth Strategies Drive Measurable Results"
          />

          <p className="about-expertise__description">
            We help businesses rank higher on search engines, build lasting domain authority, and
            convert organic traffic into loyal customers through proven SEO, guest posting, and
            performance marketing.
          </p>

          <div className="about-expertise__features">
            {FEATURES.map((feature) => (
              <div key={feature.id} className="about-expertise__feature">
                <div className="about-expertise__feature-head">
                  <span className="about-expertise__feature-icon">{feature.icon}</span>
                  <h3 className="about-expertise__feature-title">{feature.title}</h3>
                </div>
                <span className="about-expertise__feature-divider" aria-hidden="true" />
                <p className="about-expertise__feature-desc">{feature.description}</p>
              </div>
            ))}
          </div>

          <div className="about-expertise__footer">
            <p className="about-expertise__footer-text">
              We craft transparent, result-focused SEO and digital marketing campaigns—you only
              pay when you are satisfied with the results.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
