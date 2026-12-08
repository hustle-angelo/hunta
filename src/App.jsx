import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Featured from './components/Featured'
import Menu from './components/Menu'
import PartyTrays from './components/PartyTrays'
import NomadSpirits from './components/NomadSpirits'
import Footer from './components/Footer'
import './App.css'

function App() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.reveal'))
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (reduceMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Featured />
        <Menu />
        <PartyTrays />
        <NomadSpirits />
      </main>
      <Footer />
    </>
  )
}

export default App
