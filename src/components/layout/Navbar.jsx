import { useEffect, useState } from 'react'
import { mapUrl } from '../../site.js'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 24)

    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    return () => window.removeEventListener('scroll', updateHeader)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <a className="wordmark" href="#home" onClick={closeMenu} aria-label="NileTreatz home">
        <span>NileTreatz</span>
        <small>RESTAURANT · KAMPALA</small>
      </a>
      <button
        className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
      </button>
      <nav
        className={`primary-navigation${menuOpen ? ' is-open' : ''}`}
        id="primary-navigation"
        aria-label="Main navigation"
      >
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#our-food" onClick={closeMenu}>Our Food</a>
        <a href="#catering" onClick={closeMenu}>Catering</a>
        <a href="#visit-us" onClick={closeMenu}>Visit Us</a>
        <a className="nav-cta" href={mapUrl} target="_blank" rel="noreferrer">
          Find NileTreatz <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  )
}

export default Navbar