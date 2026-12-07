
import { useEffect, useState } from 'react'
import Home from './pages/Home/Home'
import About from './pages/About/About'
import Contact from './pages/Contact/Contact'
import Terms from './pages/Terms/Terms'
import Privacy from './pages/Privacy/Privacy'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import './App.css'

function getPageFromHash() {
  const hash = window.location.hash

  if (hash === '#home') return 'home'
  if (hash === '#about') return 'about'
  if (hash === '#contact') return 'contact'
  if (hash === '#terms') return 'terms'
  if (hash === '#privacy') return 'privacy'

  return 'home'
}

function App() {
  const [activePage, setActivePage] = useState(getPageFromHash)

  useEffect(() => {
    function handleHashChange() {
      setActivePage(getPageFromHash())
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    window.addEventListener('hashchange', handleHashChange)

    return () => {
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [])

  function handleNavigate(page) {
    window.location.hash = page
    setActivePage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function renderPage() {
    if (activePage === 'home') {
      return <Home onNavigate={handleNavigate} />
    }

    if (activePage === 'contact') {
      return <Contact />
    }

    if (activePage === 'terms') {
      return <Terms onNavigate={handleNavigate} />
    }

    if (activePage === 'privacy') {
      return <Privacy onNavigate={handleNavigate} />
    }

    return <About />
  }

  return (
    <div className="page-shell">
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
      />

      <main className="page-main">
        {renderPage()}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  )
}

export default App
