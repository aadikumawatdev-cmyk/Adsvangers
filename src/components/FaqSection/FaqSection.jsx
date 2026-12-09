import { useState } from 'react'
import heroOffice from '../../images/faq-marketing-new.jpg'
import SplitTextHeading from '../SplitText/SplitTextHeading'
import './FaqSection.css'

const FAQ_ITEMS = [
  {
    id: 'services',
    question: 'What types of SEO and digital marketing services do you offer?',
    answer:
      'We provide high-authority guest posting, white-hat link building, technical SEO audits, content marketing, local SEO, and ROI-focused paid search campaigns.',
  },
  {
    id: 'custom-plans',
    question: 'Can you create custom guest posting & link building plans?',
    answer:
      'Yes! We tailor every campaign around your niche, target keywords, and domain authority goals—and you only pay when you are satisfied with the results.',
  },
  {
    id: 'business-size',
    question: 'Do you work with startups as well as established brands?',
    answer:
      'Absolutely. Whether you are a growing startup looking for your first page-one rankings or an enterprise scaling organic revenue, we build strategies to fit your stage.',
  },
  {
    id: 'white-hat',
    question: 'How do you ensure white-hat, Google-safe backlinks?',
    answer:
      'Every placement is manually vetted on real, high-traffic websites with genuine editorial standards—no PBNs, no automated spam, and natural anchor text distribution.',
  },
]

export default function FaqSection({ onNavigate }) {
  const [openId, setOpenId] = useState('custom-plans')

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <section className="faq-section" aria-labelledby="faq-heading">
      <div className="faq-section__grid">
        <div className="faq-section__media" data-aos="fade-up">
          <img
            src={heroOffice}
            alt="SEO and digital marketing team collaborating"
            className="faq-section__image"
          />

          <div className="faq-section__floating-card">
            <p className="faq-section__floating-text">
              Explore common queries about working with AdsVangers. Still unsure?
            </p>
            <p className="faq-section__floating-cta">
              <button
                type="button"
                className="faq-section__contact-btn"
                onClick={() => onNavigate?.('contact')}
              >
                Contact us
              </button>{' '}
              — we’re happy to help.
            </p>
          </div>
        </div>

        <div className="faq-section__content" data-aos="fade-up">
          <div className="faq-section__eyebrow">
            <span className="faq-section__eyebrow-text">FREQUENTLY ASKED QUESTIONS</span>
            <span className="faq-section__eyebrow-line" aria-hidden="true" />
          </div>

          <SplitTextHeading
            as="h2"
            id="faq-heading"
            className="faq-section__title"
            text="Discover Our Complete SEO & Marketing Solutions"
          />

          <div className="faq-section__list">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id
              return (
                <div
                  key={item.id}
                  className={`faq-section__item ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="faq-section__question"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(item.id)}
                  >
                    <span>{item.question}</span>
                    <span className="faq-section__icon" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  {isOpen && <p className="faq-section__answer">{item.answer}</p>}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
