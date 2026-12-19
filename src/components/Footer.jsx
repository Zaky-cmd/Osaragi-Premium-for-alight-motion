import { Link } from 'react-router-dom'
import { Sparkles } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative border-t border-white/5 bg-[#070812]/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-10 md:grid-cols-3 md:items-start">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5 group">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 border border-primary/30 text-primary">
                <Sparkles className="h-5 w-5" />
              </span>
              <div className="leading-none">
                <span className="block font-display font-bold text-lg tracking-tight text-white">
                  OSARAGI <span className="text-gradient">PREM</span>
                </span>
                <span className="block text-[10px] tracking-[0.22em] text-muted uppercase mt-0.5">Premium Made Simple</span>
              </div>
            </Link>
            <p className="mt-4 text-sm text-muted leading-relaxed max-w-sm">
              A simple, secure, and premium-feeling activation experience. Built to make your creative workflow feel effortless.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 md:col-span-2 md:grid-cols-3">
            <div>
              <h3 className="text-sm font-semibold text-white mb-3">Product</h3>
              <ul className="space-y-2.5 text-sm text-muted">
                <li><Link to="/#how-it-works" className="hover:text-white transition-colors">How it works</Link></li>
                <li><Link to="/#features" className="hover:text-white transition-colors">Features</Link></li>
                <li><Link to="/#faq" className="hover:text-white transition-colors">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white mb-3">Activation</h3>
              <ul className="space-y-2.5 text-sm text-muted">
                <li><Link to="/activate" className="hover:text-white transition-colors">Start activation</Link></li>
                <li><a href="https://satriam.satriadeveloperz.workers.dev/docs" target="_blank" rel="noreferrer noopener" className="hover:text-white transition-colors">API reference</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white mb-3">Note</h3>
              <p className="text-sm text-muted leading-relaxed">
                OSARAGI PREM is an independent service interface. Activation is powered by the Satria Developer API.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-muted">
            © {year} OSARAGI PREM. All rights reserved.
          </p>
          <p className="text-xs text-muted">
            Made with care for creators.
          </p>
        </div>
      </div>
    </footer>
  )
}
