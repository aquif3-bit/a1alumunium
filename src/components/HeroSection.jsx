import { ArrowUpRight, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react'
import { getWhatsAppUrl } from '../data/a1Data'
import { useCms } from '../context/CmsContext'

export function HeroSection({ introDone, onQuoteClick, onCertClick }) {
  const { cms, trackEvent } = useCms()
  const b = cms.business

  const riseClass = () =>
    `transition-all duration-700 ${
      introDone ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
    }`

  return (
    <section
      id="top"
      data-track-section="Hero"
      className="relative -mt-[76px] min-h-[100svh] flex items-end bg-black overflow-hidden border-b border-[#1e1e1e]"
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/assets/acp/acp-3d-copper-star.jpg"
        className={`absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-[1900ms] ${
          introDone ? 'scale-100' : 'scale-[1.16]'
        }`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.76, 0, 0.18, 1)' }}
      >
        <source src="/assets/video/upvc-welding-machine.mp4" type="video/mp4" />
      </video>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-black/55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#050505]/95 via-[#050505]/55 to-transparent"
      />
      <div aria-hidden="true" className="absolute inset-0 film-grain pointer-events-none" />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] min-w-0 px-5 sm:px-8 lg:px-12 pb-12 pt-28 sm:pb-16 lg:pb-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8 min-w-0 space-y-5">
            <a
              href={b.mapsUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackEvent('action', 'mapClicks')}
              className={`micro-label text-[#c4c4c4] inline-flex items-center gap-2.5 hover:text-white underline underline-offset-4 ${riseClass()}`}
              style={{ transitionDelay: '80ms' }}
            >
              <span className="h-2 w-2 rounded-full status-dot-live shrink-0" />
              <MapPin className="h-3.5 w-3.5 text-[#7bc795] shrink-0" />
              {b.shortLocation} · {b.isoStandard} (Map ↗)
            </a>

            <h1
              className={`font-anton chrome-hero text-[clamp(2.45rem,9.5vw,7.6rem)] leading-[0.89] tracking-[0.005em] break-words ${riseClass()}`}
              style={{ transitionDelay: '170ms' }}
            >
              {b.heroLine1 || b.legalName}
              <span className="block text-[0.72em] opacity-90">
                {b.heroLine2 || 'PRECISION IN RANCHI'}
              </span>
            </h1>

            <p
              className={`max-w-xl text-base sm:text-[17px] leading-[1.6] text-[#f2f2f2]/85 ${riseClass()}`}
              style={{ transitionDelay: '260ms' }}
            >
              {b.heroSubcopy}
            </p>

            <div
              className={`flex flex-wrap items-center gap-3 pt-2 ${riseClass()}`}
              style={{ transitionDelay: '350ms' }}
            >
              <button
                type="button"
                onClick={() => onQuoteClick?.()}
                className="btn-noir btn-noir-solid px-6 py-3.5 text-xs sm:text-[13px] w-full sm:w-auto"
              >
                Request Factory Quote
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <a
                href={getWhatsAppUrl('uPVC, ACP panels, hardware and machines', b)}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackEvent('action', 'whatsappClicks')}
                className="btn-noir btn-noir-ghost px-6 py-3.5 text-xs sm:text-[13px] w-full sm:w-auto border-[#7bc795]/45 text-[#7bc795]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Inquiry
              </a>
              <a
                href={`tel:${b.mobilePhone}`}
                onClick={() => trackEvent('action', 'callClicks')}
                className="btn-noir btn-noir-ghost px-6 py-3.5 text-xs sm:text-[13px] w-full sm:w-auto"
              >
                <Phone className="h-3.5 w-3.5" />
                {b.mobilePhoneFormatted}
              </a>
            </div>

            <div className={`pt-2 ${riseClass()}`} style={{ transitionDelay: '440ms' }}>
              <button
                type="button"
                onClick={onCertClick}
                className="inline-flex max-w-full items-center gap-3.5 rounded-full border border-white/15 bg-black/55 px-4 py-2.5 text-left backdrop-blur-md transition hover:border-white/40"
              >
                <span className="font-anton text-2xl sm:text-[26px] leading-none text-white tabular-nums">
                  ISO
                </span>
                <span className="h-6 w-px bg-white/15 shrink-0" />
                <span className="min-w-0">
                  <span className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#e6e6e6]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#7bc795] shrink-0" />
                    Certified {b.isoStandard} · View Credentials
                  </span>
                  <span className="block truncate text-[11px] text-[#8a8a8a] mt-0.5">
                    TM {b.trademarkNo} · IEC {b.iecCode} · {b.shortLocation}
                  </span>
                </span>
              </button>
            </div>
          </div>

          <div
            className={`lg:col-span-4 hidden md:block ${riseClass()}`}
            style={{ transitionDelay: '400ms' }}
          >
            <div className="rounded-lg border border-white/15 bg-[#0d0d0d]/85 p-4 backdrop-blur-md">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a8a8a] mb-3">
                <span>Featured Cross-Section</span>
                <span className="text-[#7bc795]">● In Stock</span>
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded border border-[#1e1e1e] bg-white/[0.04] flex items-center justify-center p-2">
                <img
                  src="/assets/profiles/upvc-cutaway-dgu.png"
                  alt={`${b.brandName} Multi-Chamber uPVC Profile`}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="font-semibold text-[#ededed]">Multi-Chamber uPVC + GI Core</span>
                <a href="#catalog" className="text-[#c4c4c4] underline underline-offset-4 hover:text-white">
                  Specs →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
