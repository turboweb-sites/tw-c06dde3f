import { useState, useEffect } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import { useLocation } from 'wouter'

const navLinks = [
  { label: 'About', href: '/#about', type: 'anchor' },
  { label: 'Services', href: '/#services', type: 'anchor' },
  { label: 'Gallery', href: '/#gallery', type: 'anchor' },
  { label: 'Pricing', href: '/#pricing', type: 'anchor' },
  { label: 'Reviews', href: '/reviews', type: 'page' },
  { label: 'Contact', href: '/#contact', type: 'anchor' },
]

const LOGO_URL = 'https://pub-166557a34b174b9a90d5376150b1d05a.r2.dev/assets/c06dde3f-b841-4ea6-b99b-7e3d31d9945d/3c832774-8c95-4505-9629-eee4adb7b9e4/Gemini_Generated_Image_7v1je47v1je47v1j_removebg_preview_1772506388451_td1jh4.webp'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [location, setLocation] = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (link: typeof navLinks[0]) => {
    setMenuOpen(false)

    if (link.type === 'page') {
      setLocation(link.href)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    const sectionId = link.href.replace('/#', '')

    if (location !== '/') {
      setLocation('/')
      setTimeout(() => {
        const el = document.getElementById(sectionId)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 150)
    } else {
      const el = document.getElementById(sectionId)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleLogoClick = () => {
    setMenuOpen(false)
    if (location !== '/') {
      setLocation('/')
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleBookClick = () => {
    setMenuOpen(false)
    if (location !== '/') {
      setLocation('/')
      setTimeout(() => {
        const el = document.getElementById('contact')
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 150)
    } else {
      const el = document.getElementById('contact')
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-dark-950/95 backdrop-blur-md shadow-lg shadow-black/20 py-2' : 'bg-transparent py-3'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <button onClick={handleLogoClick} className="flex items-center gap-3 group">
          <img
            src={LOGO_URL}
            alt="KG Mobile Polishing"
            className="h-14 w-14 object-contain rounded-full"
          />
          <div className="hidden sm:block">
            <span className="text-lg font-display font-bold text-white tracking-wide leading-tight block">KG Mobile</span>
            <span className="text-sm font-display font-light text-brand-400 leading-tight block">Polishing & Coatings</span>
          </div>
        </button>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map(link => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link)}
              className={`text-sm font-medium transition-colors duration-300 uppercase tracking-widest ${
                link.type === 'page' && location === link.href
                  ? 'text-brand-400'
                  : 'text-dark-300 hover:text-brand-400'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a href="tel:+13105551234" className="flex items-center gap-2 text-dark-300 hover:text-white transition-colors">
            <Phone className="w-4 h-4 text-brand-500" />
            <span className="text-sm font-medium">(310) 555-1234</span>
          </a>
          <button onClick={handleBookClick} className="gold-gradient text-dark-950 px-6 py-2.5 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity duration-300">
            Book Now
          </button>
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden text-white p-2">
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-dark-900/98 backdrop-blur-lg border-t border-dark-800 mt-2">
          <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col gap-4">
            {navLinks.map(link => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link)}
                className={`text-left text-lg font-medium py-2 border-b border-dark-800 transition-colors ${
                  link.type === 'page' && location === link.href
                    ? 'text-brand-400'
                    : 'text-dark-200 hover:text-brand-400'
                }`}
              >
                {link.label}
              </button>
            ))}
            <a href="tel:+13105551234" className="flex items-center gap-2 text-brand-400 py-2">
              <Phone className="w-5 h-5" />
              <span className="font-medium">(310) 555-1234</span>
            </a>
            <button onClick={handleBookClick} className="gold-gradient text-dark-950 px-6 py-3 rounded-full text-center font-semibold mt-2">
              Book Now
            </button>
          </div>
        </div>
      )}
    </header>
  )
}