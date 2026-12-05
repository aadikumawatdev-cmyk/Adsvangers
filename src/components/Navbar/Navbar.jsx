import { useEffect, useRef, useState } from 'react'
import brandLogo from '../../images/Brand_logo.png'
import Button from '../Button/Button'
import { ChevronDownIcon } from '../Icons/Icons'
import TopPromoBar from './TopPromoBar'
import './Navbar.css'

const NAV_ITEMS = [
  {
    label: 'Home',
    page: 'home',
    href: '#home',
    // children: [
    //   { label: 'Home One', page: 'home', href: '#home-1' },
    //   { label: 'Home Two', page: 'home', href: '#home-2' },
    //   { label: 'Home Three', page: 'home', href: '#home-3' },
    // ],
  },
  { label: 'About', page: 'about', href: '#about' },
  {
    label: 'Services',
    page: 'services',
    href: '#services',
    children: [
      { label: 'All Services', page: 'services', href: '#services-all' },
      { label: 'Service Details', page: 'services', href: '#services-details' },
    ],
  },
  {
    label: 'Pages',
    page: 'about',
    href: '#pages',
    children: [
      { label: 'About Us', page: 'about', href: '#about' },
      { label: 'Services', page: 'services', href: '#services' },
      { label: 'Blog', page: 'blog', href: '#blog' },
      { label: 'Contact', page: 'contact', href: '#contact' },
    ],
  },
  {
    label: 'Blog',
    page: 'blog',
    href: '#blog',
    children: [
      { label: 'Blog Grid', page: 'blog', href: '#blog-grid' },
      { label: 'Blog Details', page: 'blog', href: '#blog-details' },
    ],
  },
  { label: 'Contact', page: 'contact', href: '#contact' },
]

export default function Navbar({ activePage = 'home', onNavigate }) {
  const [openDropdown, setOpenDropdown] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState(null)
  const [isScrolled, setIsScrolled] = useState(false)
  const headerRef = useRef(null)

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 20)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    function handleOutsideClick(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setOpenDropdown(null)
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setOpenDropdown(null)
        setMobileOpen(false)
      }
    }

    function handleResize() {
      if (window.innerWidth > 1024) {
        setMobileOpen(false)
        setMobileExpanded(null)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleResize)
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const handleSelectPage = (event, page) => {
    if (page === 'home' && window.location.pathname !== '/') {
      window.history.pushState({}, '', '/')
      window.dispatchEvent(new PopStateEvent('popstate'))
    }
    if (onNavigate && page) {
      event.preventDefault()
      onNavigate(page)
    }
    setOpenDropdown(null)
    setMobileOpen(false)
  }

  const toggleMobileSection = (label) => {
    setMobileExpanded((prev) => (prev === label ? null : label))
  }

  return (
    <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`} ref={headerRef}>
      <TopPromoBar onNavigate={onNavigate} />
      <div className="navbar__container">
        <a
          href="#home"
          className="navbar__brand"
          aria-label="AdsVangers Home"
          onClick={(event) => handleSelectPage(event, 'home')}
        >
          <img src={brandLogo} alt="AdsVangers" className="navbar__logo" />
        </a>

        <nav className="navbar__nav" aria-label="Main navigation">
          <ul className="navbar__menu">
            {NAV_ITEMS.map((item) => {
              const hasChildren = Boolean(item.children?.length)
              const isOpen = openDropdown === item.label

              return (
                <li
                  key={item.label}
                  className={`navbar__item ${hasChildren ? 'navbar__item--has-dropdown' : ''} ${isOpen ? 'is-open' : ''}`}
                  onMouseEnter={() => hasChildren && setOpenDropdown(item.label)}
                  onMouseLeave={() => hasChildren && setOpenDropdown(null)}
                >
                  <a
                    href={item.href}
                    className="navbar__link"
                    aria-current={!hasChildren && activePage === item.page ? 'page' : undefined}
                    aria-expanded={hasChildren ? isOpen : undefined}
                    onClick={(event) => {
                      if (hasChildren) {
                        event.preventDefault()
                        setOpenDropdown(isOpen ? null : item.label)
                      } else {
                        handleSelectPage(event, item.page)
                      }
                    }}
                  >
                    <span>{item.label}</span>
                    {hasChildren && <ChevronDownIcon className="navbar__chevron" />}
                  </a>

                  {hasChildren && (
                    <ul className="navbar__dropdown" role="menu">
                      {item.children.map((child) => (
                        <li key={child.label} role="none">
                          <a
                            href={child.href}
                            className="navbar__dropdown-link"
                            role="menuitem"
                            onClick={(event) => handleSelectPage(event, child.page)}
                          >
                            {child.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="navbar__actions">
          <Button
            href="#contact"
            className="navbar__cta"
            onClick={(event) => handleSelectPage(event, 'contact')}
          >
            Get Started
          </Button>

          <a
            href="#menu"
            className={`navbar__toggle ${mobileOpen ? 'is-active' : ''}`}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={(event) => {
              event.preventDefault()
              setMobileOpen((prev) => !prev)
            }}
          >
            <span />
            <span />
            <span />
          </a>
        </div>
      </div>

      {mobileOpen && (
        <div className="navbar__mobile">
          <ul className="navbar__mobile-list">
            {NAV_ITEMS.map((item) => {
              const hasChildren = Boolean(item.children?.length)
              const isExpanded = mobileExpanded === item.label

              return (
                <li key={item.label} className="navbar__mobile-item">
                  {hasChildren ? (
                    <>
                      <a
                        href={item.href}
                        className="navbar__mobile-link"
                        aria-expanded={isExpanded}
                        onClick={(event) => {
                          event.preventDefault()
                          toggleMobileSection(item.label)
                        }}
                      >
                        <span>{item.label}</span>
                        <ChevronDownIcon
                          className={`navbar__chevron ${isExpanded ? 'is-rotated' : ''}`}
                        />
                      </a>
                      {isExpanded && (
                        <ul className="navbar__mobile-sublist">
                          {item.children.map((child) => (
                            <li key={child.label}>
                              <a
                                href={child.href}
                                className="navbar__mobile-sublink"
                                onClick={(event) => handleSelectPage(event, child.page)}
                              >
                                {child.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <a
                      href={item.href}
                      className="navbar__mobile-link"
                      onClick={(event) => handleSelectPage(event, item.page)}
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              )
            })}
          </ul>

          <div className="navbar__mobile-footer">
            <Button
              href="#contact"
              className="navbar__cta navbar__cta--mobile"
              onClick={(event) => handleSelectPage(event, 'contact')}
            >
              Get Started
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
