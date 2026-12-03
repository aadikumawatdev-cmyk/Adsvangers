import aboutTeamMain from '../../images/about-team-1.jpg'
import aboutTeamSub from '../../images/about-team-2.jpg'
import './About.css'

const highlights = [
  'Boost Brand Visibility Through Strategic SEO',
  'Generate Quality Leads Through Digital Advertising',
  'Build Online Authority With Quality Backlinks',
  'Drive Business Growth Through Smart Marketing Strategies',
]

function About() {
  return (
    <section className="about-page" aria-label="About Us">
      <div className="about-container">
        <div className="about-grid">
          <div className="about-media">
            <div className="about-frame-outline" aria-hidden="true" />
            <img
              src={aboutTeamMain}
              alt="IT specialist working on a laptop in the office"
              className="about-img-main"
            />
            <img
              src={aboutTeamSub}
              alt="Engineering team collaborating around a monitor"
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

            <h2 className="about-title">
              Empowering Brands with
              <br />
              Powerful Digital Marketing Solutions
            </h2>

            <p className="about-description">
              At AdsVangers, we help businesses build a stronger digital presence through result-driven marketing strategies. From SEO and Google Ads to social media marketing and premium guest posting, our goal is to connect brands with the right audience, increase online visibility, and generate meaningful growth.
            </p>

            <div className="about-features">
              <div className="about-feature-item">
                <span className="about-feature-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                </span>
                <span className="about-feature-label">
                  Security-First
                  <br />
                  Approach
                </span>
              </div>

              <div className="about-feature-item">
                <span className="about-feature-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="7" height="7" rx="1.5" />
                    <rect x="14" y="3" width="7" height="7" rx="1.5" />
                    <rect x="14" y="14" width="7" height="7" rx="1.5" />
                    <path d="M10 6.5h4M17.5 10v4M6.5 10v7.5H14" />
                  </svg>
                </span>
                <span className="about-feature-label">
                  Scalable &amp; Flexible
                  <br />
                  Solutions
                </span>
              </div>
            </div>

            <div className="about-exp-row">
              <div className="about-exp-card">
                <span className="about-exp-number">25+</span>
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
              <a href="#contact" className="about-cta-btn">
                <span>Explore More</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="M13 6l6 6-6 6" />
                </svg>
              </a>

              <a href="tel:+480123678900" className="about-help-link">
                <span className="about-help-icon" aria-hidden="true">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    <path d="M14.5 3.5a6 6 0 0 1 6 6" />
                    <path d="M14.5 7a2.5 2.5 0 0 1 2.5 2.5" />
                  </svg>
                </span>
                <span className="about-help-meta">
                  <span className="about-help-label">Need Help?</span>
                  <span className="about-help-phone">(+480) 123 678 900</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
