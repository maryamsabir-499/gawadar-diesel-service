import { useEffect, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Services from './pages/Services'
import ServiceDetail from './pages/ServiceDetail'
import About from './pages/About'
import Contact from './pages/Contact'
import { pages, services } from './data'
import { slug } from './details'

const readPage = () => {
  const hash = window.location.hash.slice(1)
  if (hash.startsWith('service/')) {
    const name = Object.keys(services).find((n) => `service/${slug(n)}` === hash)
    if (name) return { page: 'services', service: name }
  }
  return { page: pages[hash] ? hash : 'home', service: null }
}

export default function App() {
  const [{ page, service }, setRoute] = useState(readPage)

  useEffect(() => {
    const change = () => {
      setRoute(readPage())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])

  return (
    <main className="flex min-h-screen flex-col bg-[#07102a] text-white">
      <Header page={page} />
      <div className="flex-1">
        {service && <ServiceDetail name={service} />}
        {!service && page === 'home' && <Home />}
        {!service && page === 'services' && <Services />}
        {page === 'about' && <About />}
        {page === 'contact' && <Contact />}
      </div>
      <Footer />
    </main>
  )
}