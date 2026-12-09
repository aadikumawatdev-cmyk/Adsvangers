import SplitTextHeading from '../SplitText/SplitTextHeading'
import './HowWeWork.css'

const STEPS = [
  {
    id: 'audit',
    title: 'SEO Audit & Discovery',
    description:
      'We analyze your website, competitors, and keyword gaps to uncover high-impact growth opportunities.',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="M21 21l-4.35-4.35" />
        <path d="M11 8v6M8 11h6" />
      </svg>
    ),
  },
  {
    id: 'strategy',
    title: 'Strategy & Link Building',
    description:
      'A tailored SEO and guest posting roadmap designed for higher rankings, authority, and organic traffic.',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M8 21h8M12 18v3" />
        <path d="M7 13l3-3 3 2 4-4" />
      </svg>
    ),
  },
  {
    id: 'optimization',
    title: 'Tracking & Optimization',
    description:
      'Ongoing performance monitoring, reporting, and campaign refinement to maximize your ROI.',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 20V10M18 20V4M6 20v-4" />
      </svg>
    ),
  },
]

export default function HowWeWork() {
  return (
    <section className="how-we-work" aria-labelledby="how-we-work-heading">
      <div className="how-we-work__banner">
        <div className="how-we-work__overlay" aria-hidden="true" />

        <div className="how-we-work__content">
          <div className="how-we-work__eyebrow">
            <span className="how-we-work__eyebrow-line" aria-hidden="true">
              <span className="how-we-work__eyebrow-dot" />
            </span>
            <span className="how-we-work__eyebrow-text">HOW WE WORK</span>
          </div>

          <SplitTextHeading
            as="h2"
            id="how-we-work-heading"
            className="how-we-work__title"
            text="How We Work to Deliver SEO & Marketing Excellence"
          />

          <div className="how-we-work__grid">
            {STEPS.map((step, index) => (
              <article
                key={step.id}
                className="how-we-work__card"
                data-aos="fade-up"
                data-aos-delay={index * 120}
              >
                <div className="how-we-work__icon">{step.icon}</div>
                <h3 className="how-we-work__card-title">{step.title}</h3>
                <p className="how-we-work__card-desc">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
