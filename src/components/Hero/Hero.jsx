import { useState } from 'react'
import avatar1 from '../../images/avatar-1.jpg'
import avatar2 from '../../images/avatar-2.jpg'
import avatar3 from '../../images/avatar-3.jpg'
import avatar4 from '../../images/avatar-4.jpg'
import heroOffice from '../../images/hero-marketing-new.jpg'
import Button from '../Button/Button'
import SplitTextHeading from '../SplitText/SplitTextHeading'
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  PlayIcon,
  TwitterIcon,
} from '../Icons/Icons'
import './Hero.css'

const SOCIAL_LINKS = [
  { label: 'Facebook', href: 'https://facebook.com', Icon: FacebookIcon },
  { label: 'Twitter', href: 'https://x.com', Icon: TwitterIcon },
  { label: 'Instagram', href: 'https://instagram.com', Icon: InstagramIcon },
  { label: 'LinkedIn', href: 'https://linkedin.com', Icon: LinkedInIcon },
]

const AVATARS = [
  { src: avatar1, alt: 'Client 1' },
  { src: avatar2, alt: 'Client 2' },
  { src: avatar3, alt: 'Client 3' },
  { src: avatar4, alt: 'Client 4' },
]

export default function Hero({ onNavigate }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0, rx: 0, ry: 0 })

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({
      x: px * 16,
      y: py * 16,
      rx: -py * 8,
      ry: px * 8,
    })
  }

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0, rx: 0, ry: 0 })
  }

  const handleServicesClick = (event) => {
    if (onNavigate) {
      event.preventDefault()
      onNavigate('services')
    }
  }

  return (
    <section className="hero" id="home">
      <div className="hero__container">
        <div className="hero__content">
          <div className="hero__eyebrow">
            <span className="hero__eyebrow-line" aria-hidden="true" />
            <span className="hero__eyebrow-text">Invest in Digital Ads in the smart way!
            </span>
          </div>

          <SplitTextHeading
            as="h1"
            className="hero__title"
            text="Making Premium Guest Posting Easy for Everyone"
          />

          <p className="hero__description">
            Get Backlinks From Top Rated Websites!!!
            <br />
            Only Pay If You Are Satisfied With The Results
          </p>

          <div className="hero__cta-wrap">
            <Button href="#services" onClick={handleServicesClick}>
              View All Services
            </Button>
          </div>

          <div className="hero__stats">
            <div className="hero__stats-top">
              <div className="hero__avatars">
                {AVATARS.map((avatar) => (
                  <img
                    key={avatar.alt}
                    src={avatar.src}
                    alt={avatar.alt}
                    className="hero__avatar"
                  />
                ))}
              </div>
              <div>
                <span className="hero__stats-count">870k+</span>
                <span className="hero__stats-label">Brands Transformed</span>
              </div>
            </div>

            <p className="hero__stats-note">
              #1 &amp; Certified Award SEO Solution &amp; Services The World.
            </p>
          </div>
        </div>

        <div className="hero__media">
          <div
            className="hero__image-wrap"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <img
              src={heroOffice}
              alt="Software engineer working at desk"
              className="hero__image"
              style={{
                transform: `perspective(900px) translate3d(${tilt.x}px, ${tilt.y}px, 0) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(1.03)`,
              }}
            />

            <div className="hero__video-badge" aria-hidden="true">
              <svg
                className="hero__badge-ring"
                viewBox="0 0 100 100"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="heroBadgePath"
                    d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <text className="hero__badge-text">
                  <textPath href="#heroBadgePath">
                    SUSTAINABLE GROWTH AND SUCCESS •
                  </textPath>
                </text>
              </svg>

              <span className="hero__play-circle">
                <PlayIcon />
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero__social" aria-label="Social media links">
        {SOCIAL_LINKS.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="hero__social-link"
            aria-label={label}
          >
            <Icon />
          </a>
        ))}
        <span className="hero__follow-text">Follow Us</span>
      </div>
    </section>
  )
}
