import { useEffect, useRef, useState } from 'react'
import { BRAND, CONTACT, NAV_LINKS } from '../data'
import { ArrowRight, Close, MenuIcon, Phone, Sun } from './Icons'
import './Navbar.css'

const SECTION_IDS = NAV_LINKS.map((link) => link.id)

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const headerRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18)

      const navHeight = headerRef.current?.offsetHeight ?? 76
      let current = ''

      SECTION_IDS.forEach((id) => {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= navHeight + 130) {
          current = id
        }
      })

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4
      if (atBottom) current = SECTION_IDS[SECTION_IDS.length - 1]

      setActive(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  useEffect(() => {
    if (!open) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.body.classList.add('is-locked')
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.classList.remove('is-locked')
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  useEffect(() => {
    const media = window.matchMedia('(min-width: 901px)')
    const onChange = (event) => {
      if (event.matches) setOpen(false)
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  const closeMenu = () => setOpen(false)

  return (
    <header
      ref={headerRef}
      className={`site-nav${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}
    >
      <div className="container site-nav__inner">
        <a className="brand" href="#top" aria-label={`${BRAND.name} — back to top`}>
          <span className="brand__mark" aria-hidden="true">
            <Sun size={24} />
          </span>
          <span className="brand__words">
            <strong>{BRAND.name}</strong>
            <small>Lutong Pamana</small>
          </span>
        </a>

        <nav className="site-nav__links" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              className={`site-nav__link${active === link.id ? ' is-active' : ''}`}
              href={link.href}
              aria-current={active === link.id ? 'true' : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="site-nav__actions">
          <a className="btn btn--primary btn--sm site-nav__cta" href="#party-trays">
            Order Party Tray
            <ArrowRight size={15} />
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <Close size={22} /> : <MenuIcon size={23} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="mobile-nav" id="mobile-navigation">
          <nav className="container mobile-nav__inner" aria-label="Mobile navigation">
            <div className="mobile-nav__links">
              {NAV_LINKS.map((link, index) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={closeMenu}
                  className={active === link.id ? 'is-active' : undefined}
                >
                  <span className="mobile-nav__index">0{index + 1}</span>
                  {link.label}
                  <ArrowRight size={20} />
                </a>
              ))}
            </div>

            <a
              className="btn btn--primary mobile-nav__cta"
              href="#party-trays"
              onClick={closeMenu}
            >
              Order Party Tray
              <ArrowRight size={16} />
            </a>

            <div className="mobile-nav__foot">
              <span>Open daily · {CONTACT.hours[1].time}</span>
              <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>
                <Phone size={16} />
                {CONTACT.phoneDisplay}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
