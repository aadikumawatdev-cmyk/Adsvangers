
import { useEffect, useState } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import AboutExpertise from '../../components/AboutExpertise/AboutExpertise'
import BestServices from '../../components/BestServices/BestServices'
import ClientReviews from '../../components/ClientReviews/ClientReviews'
import FaqSection from '../../components/FaqSection/FaqSection'
import FeaturedProjects, {
  FEATURED_PROJECTS,
} from '../../components/FeaturedProjects/FeaturedProjects'
import Hero from '../../components/Hero/Hero'
import HowWeWork from '../../components/HowWeWork/HowWeWork'
import TrustedSupport from '../../components/TrustedSupport/TrustedSupport'
import AuthorityContentHub from '../ProjectDetails/AuthorityContentHub'
import HighDrGuestPosting from '../ProjectDetails/HighDrGuestPosting'
import LocalPackDomination from '../ProjectDetails/LocalPackDomination'
import OrganicTrafficGrowth from '../ProjectDetails/OrganicTrafficGrowth'
import RoasPaidSearch from '../ProjectDetails/RoasPaidSearch'
import TechnicalSeoAudit from '../ProjectDetails/TechnicalSeoAudit'
import './Home.css'

const PROJECT_PAGES = {
  'organic-traffic-growth': OrganicTrafficGrowth,
  'high-dr-guest-posting': HighDrGuestPosting,
  'authority-content-hub': AuthorityContentHub,
  'roas-paid-search': RoasPaidSearch,
  'local-pack-domination': LocalPackDomination,
  'technical-seo-audit': TechnicalSeoAudit,
}

function getProjectIdFromPath() {
  const match = window.location.pathname.match(/^\/projects\/([^/]+)\/?$/)
  if (match && PROJECT_PAGES[match[1]]) {
    return match[1]
  }
  return null
}

export default function Home({ onNavigate }) {
  const [selectedProjectId, setSelectedProjectId] = useState(getProjectIdFromPath)

  useEffect(() => {
    AOS.init({
      duration: 750,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
    })

    const handlePopState = () => {
      setSelectedProjectId(getProjectIdFromPath())
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const handleSelectProject = (project) => {
    if (!project?.id) return
    window.history.pushState({}, '', `/projects/${project.id}`)
    setSelectedProjectId(project.id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleBackHome = () => {
    window.history.pushState({}, '', '/')
    setSelectedProjectId(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (selectedProjectId && PROJECT_PAGES[selectedProjectId]) {
    const PageComponent = PROJECT_PAGES[selectedProjectId]
    const currentIndex = FEATURED_PROJECTS.findIndex((p) => p.id === selectedProjectId)
    const prevProject =
      FEATURED_PROJECTS[(currentIndex - 1 + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length]
    const nextProject = FEATURED_PROJECTS[(currentIndex + 1) % FEATURED_PROJECTS.length]

    return (
      <section className="home-page" aria-label="Project Details">
        <PageComponent
          prevProject={prevProject}
          nextProject={nextProject}
          onSelectProject={handleSelectProject}
          onBackHome={handleBackHome}
        />
      </section>
    )
  }

  return (
    <section className="home-page" aria-label="Home Page">
      <Hero onNavigate={onNavigate} />
      <TrustedSupport onNavigate={onNavigate} />
      <BestServices />
      <AboutExpertise />
      <HowWeWork />
      <FeaturedProjects onSelectProject={handleSelectProject} />
      <ClientReviews />
      <FaqSection onNavigate={onNavigate} />
    </section>
  )
}
