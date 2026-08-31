import { useEffect, useState } from 'react'
import { profile } from '../data/portfolio'

const LINKS = [
  { id: 'home', label: '~/' },
  { id: 'about', label: '~/about' },
  { id: 'skills', label: '~/skills' },
  { id: 'experience', label: '~/experience' },
  { id: 'projects', label: '~/projects' },
  { id: 'blog', label: '~/blog' },
  { id: 'contact', label: '~/contact' },
]

export default function Navbar() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const go = (id) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-void/80 backdrop-blur-md border-b border-line' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <button
          onClick={() => go('home')}
          className="font-mono text-sm text-ink flex items-center gap-2 group"
        >
          <span className="w-2 h-2 rounded-full bg-mint shadow-glow-mint animate-pulse2" />
          <span className="font-semibold tracking-tight">sahil<span className="text-signal">.</span>dev</span>
        </button>

        <ul className="hidden md:flex items-center gap-1 font-mono text-xs">
          {LINKS.map((l) => (
            <li key={l.id}>
              <button
                onClick={() => go(l.id)}
                className={`px-3 py-2 rounded-md transition-colors ${
                  active === l.id ? 'text-signal bg-signal/10' : 'text-muted hover:text-ink'
                }`}
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <div className="flex items-center rounded-md border border-line overflow-hidden font-mono text-xs">
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-2 text-ink hover:text-mint hover:bg-mint/10 transition-all"
            >
              ↗ View Resume
            </a>
            <span className="w-px self-stretch bg-line" />
            <a
              href={profile.resumeUrl}
              download
              aria-label="Download résumé PDF"
              className="px-3 py-2 text-muted hover:text-mint hover:bg-mint/10 transition-all"
            >
              ↓
            </a>
          </div>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              go('contact')
            }}
            className="inline-flex items-center gap-2 font-mono text-xs px-4 py-2 rounded-md border border-signal/40 text-signal hover:bg-signal/10 hover:shadow-glow-blue transition-all"
          >
            say_hello()
          </a>
        </div>

        <button
          className="md:hidden text-ink"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <div className="w-6 flex flex-col gap-1.5">
            <span className={`h-px bg-ink transition-transform ${open ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`h-px bg-ink transition-opacity ${open ? 'opacity-0' : ''}`} />
            <span className={`h-px bg-ink transition-transform ${open ? '-translate-y-2 -rotate-45' : ''}`} />
          </div>
        </button>
      </nav>

      {open && (
        <ul className="md:hidden flex flex-col gap-1 px-6 pb-6 font-mono text-sm bg-void/95 backdrop-blur-md border-b border-line">
          {LINKS.map((l) => (
            <li key={l.id}>
              <button
                onClick={() => go(l.id)}
                className={`w-full text-left px-3 py-2.5 rounded-md ${
                  active === l.id ? 'text-signal bg-signal/10' : 'text-muted'
                }`}
              >
                {l.label}
              </button>
            </li>
          ))}
          <li className="pt-2 mt-2 border-t border-line flex gap-2">
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="flex-1 text-center px-3 py-2.5 rounded-md border border-line text-mint"
            >
              ↗ View Resume
            </a>
            <a
              href={profile.resumeUrl}
              download
              className="flex-1 text-center px-3 py-2.5 rounded-md border border-line text-mint"
            >
              ↓ Download
            </a>
          </li>
        </ul>
      )}
    </header>
  )
}
