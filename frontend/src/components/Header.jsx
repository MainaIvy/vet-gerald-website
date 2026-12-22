import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Menu, X, MessageCircle, Phone } from 'lucide-react'
import LogoMark from '../assets/vet-gerald-mark.svg'

const WHATSAPP_NUMBER = '254796000868'
const PHONE_NUMBER = '+254796000868'

// Landing sections, in page order. Ids must match the section ids in Landing.jsx.
const SECTION_IDS = ['hero', 'about', 'services', 'house-calls', 'shop-teaser', 'contact']

const waMessage = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`

export default function Header({ currentPage }) {
  const navigate = useNavigate()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [mobileMenuOpen])

  // Scroll-spy: highlight the nav link of the section occupying the most of the
  // viewport below the sticky header. Edge cases: very top -> first section,
  // very bottom (max scroll) -> last section. Updated on rAF-throttled scroll.
  useEffect(() => {
    if (currentPage !== 'landing') return
    let raf = null
    const update = () => {
      raf = null
      const headerH = document.querySelector('.sticky-header')?.getBoundingClientRect().height ?? 65
      const vh = window.innerHeight
      const maxScroll = document.documentElement.scrollHeight - vh
      if (window.scrollY <= 2) { setActiveSection('hero'); return }
      if (window.scrollY >= maxScroll - 2) { setActiveSection('contact'); return }
      let best = null
      let bestArea = 0
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id)
        if (!el) continue
        const r = el.getBoundingClientRect()
        const area = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, headerH))
        if (area > bestArea) { bestArea = area; best = id }
      }
      if (best) setActiveSection(best)
    }
    const onScroll = () => { if (!raf) raf = window.requestAnimationFrame(update) }
    update()
    const t = setTimeout(update, 300)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      clearTimeout(t)
      if (raf) window.cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [currentPage])

  useEffect(() => {
    if (currentPage !== 'landing') return
    const fab = document.querySelector('.fab-whatsapp')
    if (!fab) return
    const update = () => {
      const footer = document.querySelector('footer')
      if (!footer) return
      const fr = footer.getBoundingClientRect()
      fab.classList.toggle('hidden-by-footer', fr.top < window.innerHeight - 40)
    }
    update()
    const onScroll = () => update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [currentPage])

  // On the shop page, nav links go back to the landing page and scroll to the section.
  // On the landing page, they're plain hash links.
  const linkFor = (section) => {
    if (currentPage === 'shop') {
      return `/#${section}`
    }
    return `#${section}`
  }

  const isActive = (section) => {
    if (currentPage === 'shop') return false
    return activeSection === section
  }

  const handleNavClick = (section, e) => {
    e.preventDefault()
    if (currentPage === 'shop') {
      navigate(`/#${section}`)
      setMobileMenuOpen(false)
      return
    }
    const el = document.getElementById(section)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
    setMobileMenuOpen(false)
  }

  const closeMobileMenu = () => setMobileMenuOpen(false)

  return (
    <>
      {/* Floating WhatsApp (desktop only) */}
      <div className="fab-whatsapp hidden md:block">
        <a
          href={waMessage('Hi Vet Gerald, The Animal Dr, I have a question.')}
          target="_blank"
          rel="noreferrer"
          className="fab-btn"
          aria-label="WhatsApp Vet Gerald"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="fab-text">WhatsApp</span>
        </a>
      </div>

      {/* Sticky Action Bar (mobile only) */}
      <div className="block md:hidden sticky-action-bar">
        <a
          href={`tel:${PHONE_NUMBER}`}
          className="action-btn action-btn-call"
          aria-label="Call Now"
        >
          <Phone className="w-5 h-5" aria-hidden="true" />
          <span>Call</span>
        </a>
        <a
          href={waMessage('Hello Vet Gerald, I need help with my pet.')}
          className="action-btn action-btn-whatsapp"
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp Vet Gerald"
        >
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="mobile-menu-overlay visible" onClick={closeMobileMenu} />
      )}

      {/* Mobile Menu */}
      <aside className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <button onClick={closeMobileMenu} className="absolute top-4 right-4 flex items-center justify-center w-11 h-11 text-[#5A544D] hover:text-[#23221F]" aria-label="Close menu">
          <X className="w-6 h-6" />
        </button>
        <nav className="space-y-4 mt-8">
          {[
            { section: 'hero', label: 'Home' },
            { section: 'about', label: 'Meet Vet Gerald' },
            { section: 'services', label: 'Services' },
            { section: 'house-calls', label: 'House Calls' },
            { section: 'shop-teaser', label: "Gerry's Pet Shop" },
            { section: 'contact', label: 'Contact' },
          ].map((item) => (
            <button
              key={item.section}
              onClick={(e) => {
                if (item.section === 'shop') {
                  e.preventDefault()
                  navigate('/shop')
                  closeMobileMenu()
                } else {
                  handleNavClick(item.section, e)
                }
              }}
              className={`w-full text-left py-3 px-2 text-lg font-medium transition ${isActive(item.section) ? 'text-[#23221F]' : 'text-[#5A544D] hover:text-[#23221F]'} min-h-[44px]`}
            >
              {item.label}
            </button>
          ))}
          <a
            href={`tel:${PHONE_NUMBER}`}
            className="block w-full text-center py-4 px-4 text-lg font-bold text-white bg-[#23221F] rounded-xl mt-4 min-h-[48px] flex items-center justify-center gap-2"
            aria-label="Call Now from menu"
          >
            <Phone className="w-5 h-5" aria-hidden="true" />
            Call Now
          </a>
        </nav>
      </aside>

      {/* Floating WhatsApp (desktop only) */}
      <div className="fab-whatsapp hidden md:block">
        <a
          href={waMessage('Hi Vet Gerald, The Animal Dr, I have a question.')}
          target="_blank"
          rel="noreferrer"
          className="fab-btn"
          aria-label="WhatsApp Vet Gerald"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="fab-text">WhatsApp</span>
        </a>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="mobile-menu-overlay visible" onClick={closeMobileMenu} />
      )}

      {/* Mobile Menu */}
      <aside className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <button onClick={closeMobileMenu} className="absolute top-4 right-4 flex items-center justify-center w-11 h-11 text-[#5A544D] hover:text-[#23221F]" aria-label="Close menu">
          <X className="w-6 h-6" />
        </button>
        <nav className="space-y-4 mt-8">
          {[
            { section: 'hero', label: 'Home' },
            { section: 'about', label: 'Meet Vet Gerald' },
            { section: 'services', label: 'Services' },
            { section: 'house-calls', label: 'House Calls' },
            { section: 'shop-teaser', label: "Gerry's Pet Shop" },
            { section: 'contact', label: 'Contact' },
          ].map((item) => (
            <button
              key={item.section}
              onClick={(e) => {
                if (item.section === 'shop') {
                  e.preventDefault()
                  navigate('/shop')
                  closeMobileMenu()
                } else {
                  handleNavClick(item.section, e)
                }
              }}
              className={`w-full text-left py-3 px-2 text-lg font-medium transition ${isActive(item.section) ? 'text-[#23221F]' : 'text-[#5A544D] hover:text-[#23221F]'} min-h-[44px]`}
            >
              {item.label}
            </button>
          ))}
          <a
            href={`tel:${PHONE_NUMBER}`}
            className="block w-full text-center py-4 px-4 text-lg font-bold text-white bg-[#23221F] rounded-xl mt-4 min-h-[48px] flex items-center justify-center gap-2"
            aria-label="Call Now from menu"
          >
            <Phone className="w-5 h-5" aria-hidden="true" />
            Call Now
          </a>
        </nav>
      </aside>

      {/* Sticky Header */}
      <header className="sticky-header">
        <nav className="header-nav" aria-label="Main navigation">
          <Link to="/" className="flex items-center gap-3 shrink-0 min-h-[44px]" aria-label="Vet Gerald, The Animal Dr at your service - Home">
            <img src={LogoMark} alt="Vet Gerald logo" className="w-9 h-9 shrink-0" />
            <span className="header-brand-text">
              <span className="header-brand-name">Vet Gerald</span>
              <span className="header-brand-tagline">The Animal Dr at your service</span>
            </span>
          </Link>

          <div className="header-right flex-shrink-0">
          <div className="header-nav-links">
            <a
              href={linkFor('hero')}
              className={`nav-link ${isActive('hero') ? 'active' : ''}`}
              onClick={(e) => handleNavClick('hero', e)}
            >
              Home
            </a>
            <a
              href={linkFor('about')}
              className={`nav-link ${isActive('about') ? 'active' : ''}`}
              onClick={(e) => handleNavClick('about', e)}
            >
              Meet Vet Gerald
            </a>
            <a
              href={linkFor('services')}
              className={`nav-link ${isActive('services') ? 'active' : ''}`}
              onClick={(e) => handleNavClick('services', e)}
            >
              Services
            </a>
            <a
              href={linkFor('house-calls')}
              className={`nav-link ${isActive('house-calls') ? 'active' : ''}`}
              onClick={(e) => handleNavClick('house-calls', e)}
            >
              House Calls
            </a>
            <a
              href={linkFor('shop-teaser')}
              className={`nav-link ${isActive('shop-teaser') ? 'active' : ''}`}
              onClick={(e) => handleNavClick('shop-teaser', e)}
            >
              Gerry's Pet Shop
            </a>
            <a
              href={linkFor('contact')}
              className={`nav-link ${isActive('contact') ? 'active' : ''}`}
              onClick={(e) => handleNavClick('contact', e)}
            >
              Contact
            </a>
          </div>

              <a
                href={waMessage('Hi Vet Gerald, I\u2019d like to book a house call.')}
                className="header-whatsapp-btn inline-flex items-center gap-2 btn-primary px-5 text-sm font-bold shadow-sm whitespace-nowrap"
                target="_blank"
                rel="noreferrer"
              >
            <MessageCircle className="w-4 h-4" /> Book on WhatsApp
          </a>

          <button
            className="header-hamburger text-[#5A544D] hover:text-[#23221F]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          </div>
        </nav>
      </header>
    </>
  )
}