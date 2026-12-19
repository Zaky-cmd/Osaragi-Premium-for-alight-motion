import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, Sparkles } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: 'Home', to: '/', type: 'route' },
  { label: 'How It Works', to: '/#how-it-works', type: 'hash' },
  { label: 'FAQ', to: '/#faq', type: 'hash' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname, location.hash])

  // Handle hash scrolling when landing on home with a hash
  useEffect(() => {
    if (location.pathname === '/' && location.hash) {
      const id = location.hash.replace('#', '')
      // small delay to let page render
      const t = setTimeout(() => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 60)
      return () => clearTimeout(t)
    }
  }, [location.pathname, location.hash])

  const handleHashClick = (e, hash) => {
    if (location.pathname === '/') {
      e.preventDefault()
      const id = hash.replace('#', '')
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        window.history.pushState(null, '', `/#${id}`)
      }
      setOpen(false)
    }
  }

  return (
    <header
      className={[
        'fixed top-0 inset-x-0 z-50 transition-all duration-300',
        scrolled ? 'bg-[#080910]/80 backdrop-blur-xl border-b border-white/5' : 'bg-transparent',
      ].join(' ')}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 sm:h-[4.5rem] flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group focus-ring rounded-lg" aria-label="OSARAGI PREM home">
          <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 border border-primary/30 text-primary group-hover:shadow-glowSm transition-shadow">
            <Sparkles className="h-5 w-5" />
          </span>
          <div className="leading-none">
            <span className="block font-display font-bold text-[17px] sm:text-lg tracking-tight text-white">
              OSARAGI <span className="text-gradient">PREM</span>
            </span>
            <span className="block text-[10px] tracking-[0.22em] text-muted uppercase mt-0.5">Premium Made Simple</span>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {navLinks.map((item) => (
              <li key={item.label}>
                {item.type === 'hash' ? (
                  <Link
                    to={item.to}
                    onClick={(e) => handleHashClick(e, item.to.replace('/', ''))}
                    className="text-sm text-muted hover:text-white transition-colors focus-ring rounded-md px-1 py-1"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      [
                        'text-sm transition-colors focus-ring rounded-md px-1 py-1',
                        isActive ? 'text-white' : 'text-muted hover:text-white',
                      ].join(' ')
                    }
                  >
                    {item.label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
          <Link
            to="/activate"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-4 py-2.5 text-sm font-semibold text-white shadow-glowSm hover:shadow-glow transition-all focus-ring"
          >
            <Sparkles className="h-4 w-4" />
            Activate
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-lg text-muted hover:text-white hover:bg-white/5 transition-colors focus-ring"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-white/5 bg-[#0B0D18]/95 backdrop-blur-xl overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={(e) => item.type === 'hash' && handleHashClick(e, item.to.replace('/', ''))}
                  className="block rounded-lg px-3 py-3 text-sm text-muted hover:text-white hover:bg-white/5 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/activate"
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-4 py-3 text-sm font-semibold text-white"
              >
                <Sparkles className="h-4 w-4" />
                Activate Premium
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
