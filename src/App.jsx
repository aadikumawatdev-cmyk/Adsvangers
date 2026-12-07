
import { useEffect, useState } from 'react'
import Home from './pages/Home/Home'
import About from './pages/About/About'
import Contact from './pages/Contact/Contact'
import Services from './pages/Services/Services'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import './App.css'

function getPageFromPath() {
  const path = window.location.pathname.toLowerCase()

  if (path === '/about') return 'about'
  if (path === '/services') return 'services'
  if (path === '/contact') return 'contact'

  return 'home'
}

function App() {
  const [activePage, setActivePage] = useState(getPageFromPath)

  useEffect(() => {
    function handlePopState() {
      setActivePage(getPageFromPath())
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    window.addEventListener('popstate', handlePopState)

    return () => {
      window.removeEventListener('popstate', handlePopState)
    }
  }, [])

  function handleNavigate(page) {
    const targetPath = page === 'home' ? '/' : `/${page}`
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath)
    }
    setActivePage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function renderPage() {
    if (activePage === 'home') {
      return <Home onNavigate={handleNavigate} />
    }

    if (activePage === 'services') {
      return <Services onNavigate={handleNavigate} />
    }

    if (activePage === 'contact') {
      return <Contact />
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

      <Footer />
    </div>
  )
}

export default App
