import { useRef } from 'react'
import { Download, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'
import { useCms } from '../context/CmsContext'

export function Footer({ onNavigatePage, onOpenCerts, onSecretAdminTrigger }) {
  const { cms, trackEvent } = useCms()
  const b = cms.business
  const clicksRef = useRef({ count: 0, timer: null })

  // Hidden triple-click trigger on copyright bar to open /admin
  const handleSecretTap = () => {
    clicksRef.current.count += 1
    clearTimeout(clicksRef.current.timer)
    if (clicksRef.current.count >= 3) {
      clicksRef.current.count = 0
      onSecretAdminTrigger?.()
      return
    }
    clicksRef.current.timer = setTimeout(() => {
      clicksRef.current.count = 0
    }, 900)
  }

  return (
    <footer
      data-track-section="Footer"
      className="border-t border-black/10 bg-white text-[#111111] pt-8 sm:pt-12 pb-20 sm:pb-16 px-3.5 sm:px-8"
    >
      <div className="mx-auto max-w-[1240px] space-y-6 sm:space-y-10">
        <div className="grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 bg-[#fafaf9] p-1">
                <img
                  src="/assets/brand/a1-almino-logo.png"
                  alt={b.brandName}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <div className="font-display text-base font-bold text-[#111111]">
                  {b.legalName}
                </div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#5b5b58]">
                  {b.brandName} · Prop: {b.founder?.name || b.proprietor}
                </div>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#5b5b58] leading-relaxed max-w-md">
              {b.tagline}. Quality Management System certified {b.isoStandard} ({b.isoCertNo}).
            </p>
            <div className="pt-1">
              <a
                href={b.catalogPdfUrl || '/catalog/A1-Almino-Catalog.pdf'}
                download="A1-Almino-Catalog.pdf"
                onClick={() => trackEvent('action', 'catalogDownloads')}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#e44620] hover:underline underline-offset-4"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download Product Catalog (PDF)</span>
              </a>
            </div>
          </div>

          {/* Pages Links */}
          <div className="lg:col-span-3 space-y-3">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#5b5b58]">
              Pages
            </div>
            <ul className="space-y-2 text-sm font-semibold">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage?.('home')}
                  className="hover:text-[#e44620] transition"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage?.('products')}
                  className="hover:text-[#e44620] transition"
                >
                  Products (uPVC &amp; Aluminium)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage?.('contact')}
                  className="hover:text-[#e44620] transition"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCerts}
                  className="inline-flex items-center gap-1.5 text-[#16794c] hover:underline underline-offset-4"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>ISO &amp; Registrations</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Showroom Details */}
          <div className="lg:col-span-4 space-y-3 text-xs sm:text-sm">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#5b5b58]">
              Showroom &amp; Contact
            </div>
            <a
              href={b.mapsUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackEvent('action', 'mapClicks')}
              className="flex items-start gap-2 text-[#5b5b58] hover:text-[#e44620] transition"
            >
              <MapPin className="h-4 w-4 text-[#e44620] shrink-0 mt-0.5" />
              <span>
                {b.addressLine1}, {b.addressLine2}, {b.cityPin} (Map ↗)
              </span>
            </a>

            <div className="space-y-1.5">
              {(b.phones || []).map((ph, idx) => (
                <a
                  key={idx}
                  href={`tel:${ph.raw}`}
                  onClick={() => trackEvent('action', 'callClicks')}
                  className="flex items-center gap-2 font-semibold text-[#111111] hover:text-[#e44620]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#16794c]" />
                  <span>
                    {ph.display} <span className="text-xs text-[#5b5b58]">({ph.label})</span>
                  </span>
                </a>
              ))}
              <a
                href={`mailto:${b.email}`}
                className="flex items-center gap-2 font-semibold text-[#111111] hover:text-[#e44620]"
              >
                <Mail className="h-3.5 w-3.5 text-[#e44620]" />
                <span>{b.email}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-black/10 pt-6 flex flex-wrap items-center justify-between gap-4 text-[11px] uppercase tracking-[0.14em] text-[#5b5b58]">
          <span onClick={handleSecretTap} className="cursor-default select-none">
            © {new Date().getFullYear()} {b.legalName} ({b.brandName})
          </span>
          <span>
            {b.isoStandard} · TM {b.trademarkNo} · IEC {b.iecCode}
          </span>
        </div>
      </div>
    </footer>
  )
}
