import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Products', href: '/products' },
    { label: 'Why Us', href: '/#why-us' },
    { label: 'Contact', href: '/contact' },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'navbar-glass shadow-sm' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-5 lg:px-10 flex items-center justify-between h-[70px]">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-full bg-brand-dark flex items-center justify-center shadow">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M10 2C10 2 4 6 4 11C4 14.3137 6.68629 17 10 17C13.3137 17 16 14.3137 16 11C16 6 10 2 10 2Z" fill="#E8F5E9"/>
              <path d="M10 5C10 5 7 8 7 11C7 12.6569 8.34315 14 10 14C11.6569 14 13 12.6569 13 11C13 8 10 5 10 5Z" fill="#4CAF50"/>
            </svg>
          </div>
          <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 900, fontSize: '1.18rem', letterSpacing: '0.04em' }}
            className={`${scrolled ? 'text-brand-text' : 'text-white'} group-hover:text-brand-green transition-colors`}>
            PURE ORIGINS
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <Link key={l.href} href={l.href}
              className={`text-sm font-medium transition-colors hover:text-brand-green ${scrolled ? 'text-brand-text' : 'text-white/90'}`}
              style={{ fontFamily: 'Poppins, sans-serif' }}>
              {l.label}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/contact" className="btn-primary text-sm py-[10px] px-6">
            Enquire Now
          </Link>
        </div>

        {/* Hamburger */}
        <button className="md:hidden flex flex-col gap-[5px] p-2" onClick={() => setMobileOpen(!mobileOpen)}>
          <span className={`block h-[2px] w-6 transition-all ${scrolled ? 'bg-brand-text' : 'bg-white'}`}/>
          <span className={`block h-[2px] w-6 transition-all ${scrolled ? 'bg-brand-text' : 'bg-white'}`}/>
          <span className={`block h-[2px] w-4 transition-all ${scrolled ? 'bg-brand-text' : 'bg-white'}`}/>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden navbar-glass border-t border-brand-light px-5 py-4 flex flex-col gap-4">
          {links.map(l => (
            <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)}
              className="text-brand-text font-medium text-sm hover:text-brand-green transition-colors"
              style={{ fontFamily: 'Poppins, sans-serif' }}>
              {l.label}
            </Link>
          ))}
          <Link href="/contact" onClick={() => setMobileOpen(false)} className="btn-primary text-sm text-center mt-2">
            Enquire Now
          </Link>
        </div>
      )}
    </nav>
  )
}
