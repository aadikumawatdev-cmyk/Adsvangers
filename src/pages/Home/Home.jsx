
import BestServices from '../../components/BestServices/BestServices'
import Hero from '../../components/Hero/Hero'
import TrustedSupport from '../../components/TrustedSupport/TrustedSupport'
import './Home.css'

export default function Home({ onNavigate }) {
  return (
    <main className="home-page">
      <Hero onNavigate={onNavigate} />
      <TrustedSupport onNavigate={onNavigate} />
      <BestServices />
    </main>
  )
}
