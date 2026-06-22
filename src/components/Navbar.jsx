import { useState, useEffect } from 'react'
import { navLinks, profile } from '../constants/data'
import { HiMenu, HiX } from 'react-icons/hi'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 z-40 w-full transition-all duration-300 ${
        scrolled ? 'glass py-3' : 'py-5'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6">
        <a href="#hero" className="font-display text-lg font-bold tracking-wide">
          <span className="gradient-text">AUHS</span>
          <span className="text-slatey">.dev</span>
        </a>

        {/* desktop */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className="text-sm text-slatey transition-colors hover:text-cyan"
              >
                {l.label}
              </a>
            </li>
          ))}
          <a
            href={profile.resume}
            download
            className="rounded-full border border-cyan/40 px-4 py-1.5 text-sm text-cyan transition-all hover:bg-cyan/10 hover:shadow-glow"
          >
            Resume
          </a>
        </ul>

        {/* mobile toggle */}
        <button
          className="text-2xl text-cyan md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="menu"
        >
          {open ? <HiX /> : <HiMenu />}
        </button>
      </nav>

      {/* mobile menu */}
      {open && (
        <ul className="glass mx-6 mt-3 flex flex-col gap-4 rounded-2xl p-6 md:hidden">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className="text-slatey hover:text-cyan"
              >
                {l.label}
              </a>
            </li>
          ))}
          <a href={profile.resume} download className="text-cyan">
            Download Resume
          </a>
        </ul>
      )}
    </header>
  )
}
