import { useEffect, useRef } from 'react'
import logo from '../assets/logo.js'

const CONTACT = 'info@boxst.co.za'

export default function Navbar() {
  const navRef = useRef(null)

  useEffect(() => {
    const handler = () => {
      if (navRef.current) {
        navRef.current.style.boxShadow =
          window.scrollY > 40 ? '0 2px 20px rgba(0,0,0,0.08)' : 'none'
      }
    }
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-15 py-3.5 bg-white/95 backdrop-blur-md border-b border-pink/10 transition-shadow duration-300"
      style={{ padding: '14px 60px' }}
    >
      <a href="#" aria-label="BOXST Home">
        <img src={logo} alt="BOXST" className="h-11 w-auto block" />
      </a>

      <ul className="hidden md:flex items-center gap-9 list-none m-0 p-0">
        {['services', 'products', 'about', 'contact'].map((section) => (
          <li key={section}>
            <a
              href={`#${section}`}
              className="text-sm font-medium text-mid no-underline tracking-wide hover:text-pink transition-colors duration-200 font-sans capitalize"
            >
              {section}
            </a>
          </li>
        ))}
        <li>
          <a
            href={`mailto:${CONTACT}`}
            className="bg-pink text-white text-sm font-semibold px-6 py-2.5 rounded-sm no-underline hover:bg-pink-dark transition-colors duration-200 font-sans"
          >
            Get a Quote
          </a>
        </li>
      </ul>
    </nav>
  )
}
