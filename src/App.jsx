
import { useEffect, useState } from 'react'
import Home from './pages/Home/Home'
import About from './pages/About/About'
import Contact from './pages/Contact/Contact'
import Services from './pages/Services/Services'
import Blog from './pages/Blog/Blog'
import PressRelease from './pages/PressRelease/PressRelease'
import Admin from './pages/Admin/Admin'
import NotFound from './pages/NotFound/NotFound'
import GuestPost from './pages/GuestPost/GuestPost'
import Terms from './pages/Terms/Terms'
import Privacy from './pages/Privacy/Privacy'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import './App.css'

function getPageFromPath() {
  const path = window.location.pathname.toLowerCase()
  const hash = window.location.hash.toLowerCase()

  if (path === '/about' || hash === '#about') return 'about'
  if (path === '/services' || hash === '#services') return 'services'
  if (path === '/blog' || hash === '#blog') return 'blog'
  if (path === '/press-release' || hash === '#press-release') return 'press-release'
  if (path === '/admin' || hash === '#admin') return 'admin'
  if (path === '/guest-post' || hash === '#guest-post') return 'guest-post'
  if (path === '/contact' || hash === '#contact') return 'contact'
  if (path === '/terms' || hash === '#terms') return 'terms'
  if (path === '/privacy' || hash === '#privacy') return 'privacy'

  if (path === '/' || path === '' || path === '/home' || path.startsWith('/projects/')) return 'home'

  return '404'
}

function App() {
  const [activePage, setActivePage] = useState(getPageFromPath)

  useEffect(() => {
    if (activePage === '404' && window.location.pathname !== '/404') {
      window.history.replaceState({}, '', '/404')
    }
  }, [activePage])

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

    if (activePage === 'about') {
      return <About />
    }

    if (activePage === 'services') {
      return <Services onNavigate={handleNavigate} />
    }

    if (activePage === 'blog') {
      return <Blog onNavigate={handleNavigate} />
    }

    if (activePage === 'press-release') {
      return <PressRelease onNavigate={handleNavigate} />
    }

    if (activePage === 'admin') {
      return <Admin onNavigate={handleNavigate} />
    }

    if (activePage === 'guest-post') {
      return <GuestPost onNavigate={handleNavigate} />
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

    if (activePage === '404') {
      return <NotFound onNavigate={handleNavigate} />
    }

    return <Home onNavigate={handleNavigate} />
  }

  return (
    <div className="page-shell">
      {activePage !== 'admin' && (
        <Navbar
          activePage={activePage}
          onNavigate={handleNavigate}
        />
      )}

      <main className="page-main">
        {renderPage()}
      </main>

      {activePage !== 'admin' && <Footer onNavigate={handleNavigate} />}
    </div>
  )
}

export default App
