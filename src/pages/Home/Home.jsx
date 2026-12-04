
import BestServices from '../../components/BestServices/BestServices'
import Hero from '../../components/Hero/Hero'
import TrustedSupport from '../../components/TrustedSupport/TrustedSupport'
import './Home.css'

export default function Home({ onNavigate }) {
  return (
    <section className="home-page" aria-label="Home Page">
      <Hero onNavigate={onNavigate} />
      <TrustedSupport onNavigate={onNavigate} />
      <BestServices />
    </section>
  )
}
