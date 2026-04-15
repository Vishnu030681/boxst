import { useEffect } from 'react'
import Navbar   from './components/Navbar.jsx'
import Hero     from './components/Hero.jsx'
import Marquee  from './components/Marquee.jsx'
import Services from './components/Services.jsx'
import About    from './components/About.jsx'
import Products from './components/Products.jsx'
import Contact  from './components/Contact.jsx'
import Footer   from './components/Footer.jsx'

// Scroll-reveal: watches .reveal elements and adds .visible when in viewport
function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), i * 80)
          }
        })
      },
      { threshold: 0.1 }
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

export default function App() {
  useScrollReveal()

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Marquee />
      <Services />
      <About />
      <Products />
      <Contact />
      <Footer />
    </div>
  )
}
