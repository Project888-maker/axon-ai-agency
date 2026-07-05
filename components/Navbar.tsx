'use client'
import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      scrolled ? 'backdrop-blur-md bg-axon-bg/80 border-b border-axon-gold/10' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between py-5">
        <span className="font-grotesk font-bold text-xl tracking-[0.25em] text-axon-gold">AXON</span>
        <div className="hidden md:flex items-center gap-10">
          {['Services', 'Work', 'About', 'Contact'].map(link => (
            <a key={link} href={`#${link.toLowerCase()}`}
              className="font-inter text-sm text-axon-parchment/70 hover:text-axon-gold transition-colors duration-300">
              {link}
            </a>
          ))}
        </div>
        <a href="#contact"
          className="hidden md:block font-grotesk font-medium text-sm px-5 py-2.5 border border-axon-gold/50 text-axon-gold hover:bg-axon-gold hover:text-axon-bg transition-all duration-300 tracking-wider">
          Book a Call
        </a>
        <button onClick={() => setOpen(!open)} className="md:hidden text-axon-parchment">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-axon-bg/95 backdrop-blur-md border-t border-axon-gold/10 px-6 py-6 flex flex-col gap-5">
          {['Services', 'Work', 'About', 'Contact'].map(link => (
            <a key={link} href={`#${link.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="font-inter text-axon-parchment/70 hover:text-axon-gold transition-colors">
              {link}
            </a>
          ))}
          <a href="#contact"
            className="font-grotesk font-medium text-sm px-5 py-3 border border-axon-gold/50 text-axon-gold text-center tracking-wider">
            Book a Call
          </a>
        </div>
      )}
    </nav>
  )
}