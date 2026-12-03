import { useEffect, useState } from 'react'
import Home from './pages/Home/Home'
import About from './pages/About/About'
import Contact from './pages/Contact/Contact'
import Footer from './components/Footer/Footer'
import './App.css'

function getPageFromHash() {
  const hash = window.location.hash
  if (hash === '#home') return 'home'
  if (hash === '#contact') return 'contact'
  return 'about'
}

function App() {
  const [activePage, setActivePage] = useState(getPageFromHash)

  useEffect(() => {
    function handleHashChange() {
      setActivePage(getPageFromHash())
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  function renderPage() {
    if (activePage === 'home') return <Home />
    if (activePage === 'contact') return <Contact />
    return <About />
  }

  return (
    <div className="page-shell">
      <main className="page-main">{renderPage()}</main>
      <Footer />
    </div>
  )
}

export default App
