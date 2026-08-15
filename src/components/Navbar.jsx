import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { useScrollSpy } from '../hooks/useScrollSpy'

const navLinks = [
  { href: '#about', label: 'About Me', id: 'about' },
  { href: '#skills', label: 'Skills & Methodology', id: 'skills' },
  { href: '#projects', label: 'Self-Assessed Projects', id: 'projects' },
  { href: '#certifications', label: 'Certifications & Assessments', id: 'certifications' },
  { href: '#contact', label: 'Get in touch', id: 'contact' },
]

const sectionIds = navLinks.map((link) => link.id)

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const activeId = useScrollSpy(sectionIds)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLinkClick = () => setMenuOpen(false)

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-500 glass-nav ${
        scrolled ? 'glass-nav-scrolled' : ''
      }`}
    >
      {/* gradient accent line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-pink/40 to-transparent"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#hero"
          onClick={handleLinkClick}
          className="group flex items-center gap-2 shrink-0"
        >
          <span className="flex items-center justify-center w-8 h-8 rounded-full border border-accent-pink/40 text-accent-pink text-xs font-serif transition-all group-hover:bg-accent-pink/10 group-hover:shadow-glow">
            S
          </span>
          <span className="hidden sm:block font-serif text-sm tracking-[0.25em] text-text-light uppercase transition-colors group-hover:text-accent-pink">
            Your Name
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden lg:block nav-pill-track">
          <ul className="flex flex-wrap items-center gap-0.5 text-xs xl:text-sm">
            {navLinks.map((link, index) => (
              <li key={link.id} className="flex items-center">
                {index > 0 && (
                  <span className="text-text-muted/40 mx-1.5 select-none" aria-hidden="true">
                    |
                  </span>
                )}
                <a
                  href={link.href}
                  className={`relative px-3 py-2 rounded-full whitespace-nowrap transition-all duration-300 ${
                    activeId === link.id
                      ? 'bg-accent-green text-text-light shadow-glow-green scale-[1.02]'
                      : 'text-text-muted hover:text-text-light hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA + mobile toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden md:inline-flex px-4 py-2 text-xs font-medium rounded-full border border-accent-pink/40 text-accent-pink transition-all hover:bg-accent-pink/10 hover:shadow-glow"
          >
            Contact
          </a>
          <button
            type="button"
            className="lg:hidden p-2 rounded-lg text-text-light border border-white/10 hover:bg-white/5 transition-colors"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="border-t border-white/5 bg-surface/95 backdrop-blur-xl px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                onClick={handleLinkClick}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all duration-300 ${
                  activeId === link.id
                    ? 'bg-accent-green/90 text-text-light shadow-glow-green'
                    : 'text-text-muted hover:text-text-light hover:bg-white/5'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    activeId === link.id ? 'bg-text-light' : 'bg-accent-pink/50'
                  }`}
                  aria-hidden="true"
                />
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
