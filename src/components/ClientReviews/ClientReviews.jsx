import { useRef, useState } from 'react'
import avatar1 from '../../images/avatar-1.jpg'
import avatar2 from '../../images/avatar-2.jpg'
import avatar3 from '../../images/avatar-3.jpg'
import avatar4 from '../../images/avatar-4.jpg'
import SplitTextHeading from '../SplitText/SplitTextHeading'
import './ClientReviews.css'

const REVIEWS = [
  {
    id: 1,
    name: 'Michel Carlos',
    role: 'SaaS Marketing Lead',
    avatar: avatar1,
    quote:
      'Their guest posting and white-hat link building doubled our domain authority in four months. Our organic keywords now outrank our biggest competitors.',
  },
  {
    id: 2,
    name: 'Sarah Jenkins',
    role: 'E-Commerce Founder',
    avatar: avatar2,
    quote:
      'We saw a 240% jump in organic traffic after their technical SEO audit. Every backlink placement was on a real, high-traffic industry site.',
  },
  {
    id: 3,
    name: 'David Miller',
    role: 'Head of Growth',
    avatar: avatar3,
    quote:
      'Their pay-for-results mindset gave us complete confidence. Our Google Ads ROAS hit 4.8x while organic leads kept compounding every week.',
  },
  {
    id: 4,
    name: 'Elena Rostova',
    role: 'Digital Brand Director',
    avatar: avatar4,
    quote:
      'From content clusters to local pack optimization, their team delivered transparent reporting and measurable revenue growth from day one.',
  },
  {
    id: 5,
    name: 'Marcus Vance',
    role: 'B2B Agency Owner',
    avatar: avatar1,
    quote:
      'Consistent editorial placements on DR 70+ publications helped our clients rank on page one faster than any other SEO partner we have used.',
  },
]

function Stars({ count = 5 }) {
  return (
    <div className="client-reviews__stars" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, idx) => (
        <span key={idx} className="client-reviews__star" aria-hidden="true">
          &#9733;
        </span>
      ))}
    </div>
  )
}

export default function ClientReviews() {
  const trackRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)
  const dragState = useRef({ startX: 0, scrollLeft: 0 })

  const handleMouseDown = (e) => {
    const el = trackRef.current
    if (!el) return
    setIsDragging(true)
    dragState.current = {
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
    }
  }

  const handleMouseMove = (e) => {
    if (!isDragging || !trackRef.current) return
    e.preventDefault()
    const x = e.pageX - trackRef.current.offsetLeft
    const walk = (x - dragState.current.startX) * 1.4
    trackRef.current.scrollLeft = dragState.current.scrollLeft - walk
  }

  const stopDragging = () => {
    setIsDragging(false)
  }

  return (
    <section className="client-reviews" aria-labelledby="client-reviews-heading">
      <div className="client-reviews__container">
        <div className="client-reviews__header" data-aos="fade-up">
          <div className="client-reviews__heading-wrap">
            <div className="client-reviews__eyebrow">
              <span className="client-reviews__eyebrow-text">OUR CLIENT’S</span>
              <span className="client-reviews__eyebrow-line" aria-hidden="true" />
            </div>

            <SplitTextHeading
              as="h2"
              id="client-reviews-heading"
              className="client-reviews__title"
              text="Here’s What Customer our clients say"
            />
          </div>

          <div className="client-reviews__rating-summary">
            <span className="client-reviews__score">4.9</span>
            <Stars />
            <span className="client-reviews__count">Based on 150 reviews</span>
          </div>
        </div>

        <div className="client-reviews__body">
          <aside className="client-reviews__summary-card" aria-label="Client retention and Trustpilot rating" data-aos="fade-up">
            <div>
              <h3 className="client-reviews__summary-title">Success stories</h3>
              <span className="client-reviews__summary-stat">98%</span>
              <p className="client-reviews__summary-label">Client Retention Rate</p>
            </div>

            <div className="client-reviews__summary-divider" aria-hidden="true" />

            <div className="client-reviews__trustpilot">
              <div className="client-reviews__tp-brand">
                <span className="client-reviews__tp-star" aria-hidden="true">
                  &#9733;
                </span>
                <span>Trustpilot</span>
              </div>

              <div className="client-reviews__tp-bottom">
                <div className="client-reviews__avatars">
                  <img src={avatar1} alt="Client 1" className="client-reviews__mini-avatar" />
                  <img src={avatar2} alt="Client 2" className="client-reviews__mini-avatar" />
                  <img src={avatar3} alt="Client 3" className="client-reviews__mini-avatar" />
                  <img src={avatar4} alt="Client 4" className="client-reviews__mini-avatar" />
                </div>

                <div>
                  <Stars />
                  <span className="client-reviews__tp-reviews">450+ reviews</span>
                </div>
              </div>
            </div>
          </aside>

          <div className="client-reviews__slider-wrap" data-aos="fade-up">
            <div
              ref={trackRef}
              className={`client-reviews__viewport ${isDragging ? 'is-dragging' : ''}`}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={stopDragging}
              onMouseLeave={stopDragging}
            >
              <div className="client-reviews__track">
                {REVIEWS.map((review) => (
                  <div key={review.id} className="client-reviews__slide">
                    <article className="client-reviews__card">
                      <Stars />
                      <p className="client-reviews__quote">{review.quote}</p>
                      <div className="client-reviews__author">
                        <img
                          src={review.avatar}
                          alt={review.name}
                          className="client-reviews__author-img"
                          draggable={false}
                        />
                        <div>
                          <h3 className="client-reviews__author-name">{review.name}</h3>
                          <span className="client-reviews__author-role">{review.role}</span>
                        </div>
                      </div>
                    </article>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
