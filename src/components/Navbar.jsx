import { useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { useCms } from '../context/CmsContext'

const DEFAULT_PAGES = [
  { id: 'home', label: 'Home', page: 'home' },
  { id: 'products', label: 'Products', page: 'products' },
  { id: 'contact', label: 'Contact Us', page: 'contact' },
]

export function Navbar({ currentPage, onNavigatePage }) {
  const { cms, trackEvent } = useCms()
  const b = cms.business
  const navTabs = b.navTabs?.length ? b.navTabs : DEFAULT_PAGES
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleTabClick = (tab) => {
    setMobileOpen(false)
    if (tab.externalUrl) {
      window.open(tab.externalUrl, '_blank', 'noreferrer')
      return
    }
    onNavigatePage?.(tab.page || 'home', tab.cat ? { cat: tab.cat, type: tab.type || 'all' } : {})
  }

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-2 sm:gap-4 px-3 sm:px-8 py-2.5 sm:py-3">
        {/* Brand Emblem & Name */}
        <button
          type="button"
          onClick={() => handleTabClick({ page: 'home' })}
          className="flex items-center gap-2 sm:gap-3 text-left group min-w-0 flex-1 md:flex-initial md:shrink-0"
        >
          <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl border border-black/10 bg-[#fafaf9] p-1 shadow-xs transition-transform group-hover:scale-105">
            <img
              src="/assets/brand/a1-almino-logo.png"
              alt={b.brandName}
              className="h-full w-full object-contain"
            />
          </div>
          <div className="min-w-0 leading-tight">
            <span className="font-display block truncate text-xs sm:text-base font-bold tracking-tight text-[#111111]">
              {b.legalName}
            </span>
            <span className="font-mono-tech block truncate text-[9px] sm:text-[10px] uppercase tracking-[0.1em] sm:tracking-[0.16em] text-[#5b5b58]">
              {b.brandName} · Bariatu, Ranchi
            </span>
          </div>
        </button>

        {/* Desktop Multi-Page Navigation */}
        <nav className="hidden md:flex items-center gap-1.5 rounded-full border border-black/10 bg-[#f3f2ef] p-1">
          {navTabs.map((p) => {
            const active = !p.cat && currentPage === (p.page || p.id)
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handleTabClick(p)}
                className={`rounded-full px-5 py-2 text-xs font-bold uppercase tracking-[0.12em] transition ${
                  active
                    ? 'bg-[#111111] text-white shadow-xs'
                    : 'text-[#5b5b58] hover:text-[#111111]'
                }`}
              >
                {p.label}
              </button>
            )
          })}
        </nav>

        {/* Header CTA: Download Catalog (Replaces top WhatsApp button) */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <a
            href={b.catalogPdfUrl || '/catalog/A1-Almino-Catalog.pdf'}
            download="A1-Almino-Catalog.pdf"
            onClick={() => trackEvent('action', 'catalogDownloads')}
            className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#e44620] px-3 sm:px-5 py-2 sm:py-2.5 text-[10px] sm:text-xs font-bold uppercase tracking-[0.08em] text-white shadow-sm transition hover:bg-[#c83916] shrink-0"
          >
            <Download className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden sm:inline">Download Catalog</span>
            <span className="sm:hidden">Catalog</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu"
            className="md:hidden flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/15 bg-[#f3f2ef] text-[#111111]"
          >
            {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {/* Clean Mobile Page Switcher */}
      {mobileOpen && (
        <div className="md:hidden border-t border-black/10 bg-white px-4 py-4 space-y-2 shadow-lg">
          {navTabs.map((p) => {
            const active = !p.cat && currentPage === (p.page || p.id)
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handleTabClick(p)}
                className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-bold uppercase tracking-wider ${
                  active ? 'bg-[#111111] text-white' : 'bg-[#f3f2ef] text-[#111111]'
                }`}
              >
                <span>{p.label}</span>
                {active && <span className="text-[10px] text-[#e44620]">● Active</span>}
              </button>
            )
          })}
        </div>
      )}
    </header>
  )
}
