import { useEffect, useState } from 'react'
import {
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  CheckCircle2,
  Download,
  MapPin,
  ShieldCheck,
  Sparkles,
  ZoomIn,
} from 'lucide-react'
import { useCms } from '../context/CmsContext'

function shuffleArray(arr) {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function HomePage({ onNavigatePage, onOpenCategory, onOpenMedia, onOpenCerts }) {
  const { cms, trackEvent } = useCms()
  const b = cms.business
  const founder = b.founder || {}
  const gallery = cms.movingGallery || []

  // Auto-shuffle spotlight order gently every 6.5s so products feel alive & dynamic
  const [shuffled, setShuffled] = useState(gallery)
  useEffect(() => {
    setShuffled(gallery)
  }, [gallery])

  useEffect(() => {
    const timer = setInterval(() => {
      setShuffled((prev) => shuffleArray(prev))
    }, 6500)
    return () => clearInterval(timer)
  }, [])

  const firstHalf = shuffled.slice(0, Math.ceil(shuffled.length / 2))
  const secondHalf = shuffled.slice(Math.ceil(shuffled.length / 2))
  const rowA = firstHalf.length ? firstHalf : gallery
  const rowB = secondHalf.length ? secondHalf : gallery

  return (
    <div className="bg-[#fafaf9] text-[#111111]">
      {/* 1. CLEAN LIGHT HERO BANNER: A-ONE ALUMINIUM */}
      <section
        data-track-section="Home Banner"
        className="relative overflow-hidden border-b border-black/10 bg-white grid-dots-light"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-8 py-12 sm:py-16 lg:py-20 grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <a
              href={b.mapsUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackEvent('action', 'mapClicks')}
              className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-[#f3f2ef] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#111111] hover:border-[#e44620] transition"
            >
              <span className="h-2 w-2 rounded-full live-dot" />
              <MapPin className="h-3.5 w-3.5 text-[#e44620]" />
              <span>
                {b.shortLocation} · {b.isoStandard}
              </span>
            </a>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.03] text-[#111111]">
              {b.heroHeadline || b.legalName}
              <span className="block text-xl sm:text-2xl lg:text-3xl font-medium text-[#5b5b58] mt-2">
                {b.brandName} — uPVC Profiles, Aluminium Systems &amp; ACP Cladding
              </span>
            </h1>

            <p className="max-w-xl text-sm sm:text-base text-[#5b5b58] leading-relaxed">
              {b.heroSubheadline || b.aboutSummary}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigatePage?.('products')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#111111] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-sm hover:bg-[#e44620] transition w-full sm:w-auto"
              >
                <span>Explore All Products</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={b.catalogPdfUrl || '/catalog/A1-Almino-Catalog.pdf'}
                download="A1-Almino-Catalog.pdf"
                onClick={() => trackEvent('action', 'catalogDownloads')}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-black/15 bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#111111] hover:border-[#111111] transition w-full sm:w-auto"
              >
                <Download className="h-4 w-4 text-[#e44620]" />
                <span>Download Catalog (PDF)</span>
              </a>
            </div>
          </div>

          {/* Right Crisp Framed Architectural Preview */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            <div className="col-span-1 rounded-2xl border border-black/10 bg-[#f3f2ef] p-3 shadow-xs flex flex-col justify-between">
              <img
                src="/assets/profiles/upvc-cutaway-dgu.png"
                alt="Multi-Chamber uPVC Profile"
                className="h-44 sm:h-52 w-full object-contain mx-auto"
              />
              <div className="mt-2 pt-2 border-t border-black/10 text-center">
                <div className="text-xs font-bold text-[#111111]">uPVC + GI Core</div>
                <div className="text-[10px] text-[#5b5b58]">60 / 80 / 90 Series</div>
              </div>
            </div>

            <div className="col-span-1 rounded-2xl border border-black/10 bg-[#f3f2ef] p-3 shadow-xs flex flex-col justify-between">
              <img
                src="/assets/photos/upvc-patio-door-hero.jpg"
                alt="A-1 Almino Architectural Doors"
                className="h-44 sm:h-52 w-full rounded-xl object-cover"
              />
              <div className="mt-2 pt-2 border-t border-black/10 text-center">
                <div className="text-xs font-bold text-[#111111]">Aluminium &amp; ACP</div>
                <div className="text-[10px] text-[#e44620] font-semibold">ACP from ₹55/sq.ft</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. AUTO-MOVING & AUTO-SHUFFLING PRODUCT GALLERY RIGHT BELOW BANNER */}
      <section
        data-track-section="Running Product Gallery"
        className="gallery-wrap py-10 sm:py-14 bg-[#f3f2ef] border-b border-black/10 overflow-hidden"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-8 mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#e44620]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Live Running Showcase</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111111] mt-1">
              Explore Our Moving Product Gallery
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigatePage?.('products')}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#111111] hover:text-[#e44620] transition"
          >
            <span>Open Full Category Catalog</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Continuous Dual Auto-Scrolling & Auto-Shuffling Lanes */}
        <div className="space-y-4">
          <div className="overflow-hidden w-full">
            <div className="gallery-track-left gap-3 sm:gap-4 px-2">
              {[...rowA, ...rowA].map((item, idx) => (
                <button
                  key={`ra-${item.id}-${idx}`}
                  type="button"
                  onClick={() => {
                    trackEvent('product', item.title)
                    onOpenMedia?.({
                      type: 'image',
                      tag: item.category,
                      title: `${item.title} (${item.price})`,
                      poster: item.img,
                    })
                  }}
                  className="group relative w-[200px] sm:w-[250px] shrink-0 rounded-2xl border border-black/10 bg-white overflow-hidden text-left shadow-xs hover:shadow-md hover:border-[#e44620]/50 transition"
                >
                  <div className="relative h-[150px] sm:h-[175px] w-full bg-[#fafaf9] overflow-hidden">
                    <img
                      src={item.img}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute right-2.5 top-2.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#111111] shadow-xs">
                      {item.category}
                    </span>
                    <span className="absolute left-2.5 bottom-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#111111] opacity-0 group-hover:opacity-100 transition">
                      <ZoomIn className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="p-3.5">
                    <div className="text-xs sm:text-sm font-bold text-[#111111] truncate">
                      {item.title}
                    </div>
                    <div className="text-[11px] font-semibold text-[#e44620] mt-0.5 truncate">
                      {item.price}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-hidden w-full">
            <div className="gallery-track-right gap-3 sm:gap-4 px-2">
              {[...rowB, ...rowB].map((item, idx) => (
                <button
                  key={`rb-${item.id}-${idx}`}
                  type="button"
                  onClick={() => {
                    trackEvent('product', item.title)
                    onOpenCategory?.(item.category.toLowerCase().includes('alum') ? 'aluminium' : 'upvc')
                  }}
                  className="group relative w-[200px] sm:w-[250px] shrink-0 rounded-2xl border border-black/10 bg-white overflow-hidden text-left shadow-xs hover:shadow-md hover:border-[#e44620]/50 transition"
                >
                  <div className="relative h-[150px] sm:h-[175px] w-full bg-[#fafaf9] overflow-hidden">
                    <img
                      src={item.img}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute right-2.5 top-2.5 rounded-full bg-[#111111]/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                      {item.category}
                    </span>
                  </div>
                  <div className="p-3.5">
                    <div className="text-xs sm:text-sm font-bold text-[#111111] truncate">
                      {item.title}
                    </div>
                    <div className="text-[11px] font-semibold text-[#5b5b58] mt-0.5 truncate">
                      Tap to open {item.category} catalog →
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT US BOX */}
      <section data-track-section="About Us" className="py-12 sm:py-16 px-4 sm:px-8">
        <div className="mx-auto max-w-[1240px] rounded-3xl border border-black/10 bg-white p-6 sm:p-10 lg:p-12 shadow-xs grid gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#e44620]">
              <Building2 className="h-4 w-4" />
              <span>About Us · {b.brandName}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111111]">
              {b.legalName}
            </h2>
            <p className="text-sm sm:text-base text-[#5b5b58] leading-relaxed">
              {b.aboutSummary}
            </p>
            <div className="grid sm:grid-cols-2 gap-2.5 pt-1 text-xs sm:text-sm font-medium text-[#111111]">
              {[
                '60 Casement & 55/80/90 Sliding uPVC Series',
                'Exterior & 3D Designer ACP Panels (from ₹55/sq.ft)',
                'Velfit, Shailesh & Euroking Genuine Hardware',
                'Single & Double Head CNC Welding Machines',
              ].map((pt) => (
                <div key={pt} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#16794c] shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-black/10 bg-[#f3f2ef] p-5 space-y-4">
            <img
              src="/assets/photos/hardware-lineup-banner.jpg"
              alt="A-1 Almino Hardware & Sealants"
              className="w-full h-36 sm:h-40 object-contain rounded-xl bg-white p-2 border border-black/5"
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-[#111111]">Complete Product Brochure</div>
                <div className="text-[11px] text-[#5b5b58]">20-Page Full Catalog (PDF · 3.1 MB)</div>
              </div>
              <a
                href={b.catalogPdfUrl || '/catalog/A1-Almino-Catalog.pdf'}
                download="A1-Almino-Catalog.pdf"
                onClick={() => trackEvent('action', 'catalogDownloads')}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#e44620] px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-white hover:bg-[#c83916] transition"
              >
                <Download className="h-3.5 w-3.5" />
                Download
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ISO CERTIFICATION & OFFICIAL REGISTRATIONS */}
      <section
        data-track-section="ISO Certifications"
        className="py-12 sm:py-16 px-4 sm:px-8 border-y border-black/10 bg-white"
      >
        <div className="mx-auto max-w-[1240px] space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#16794c]">
                <ShieldCheck className="h-4 w-4" />
                <span>Verified Registrations</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111111] mt-1">
                ISO 9001:2015, Trademark &amp; Export Credentials
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenCerts}
              className="text-xs font-bold uppercase tracking-[0.12em] text-[#e44620] underline underline-offset-4"
            >
              Inspect Full Certificates ↗
            </button>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            {[
              {
                title: `${b.isoStandard} Quality Management`,
                code: `Cert No: ${b.isoCertNo}`,
                desc: 'UKcert certified manufacturer, importer, exporter & supplier of uPVC windows, aluminium sections & ACP.',
                img: '/assets/certificates/iso-9001-2015-cert.jpg',
              },
              {
                title: `Registered Trademark (${b.brandName})`,
                code: `TM No: ${b.trademarkNo}`,
                desc: 'Government of India Trade Marks Registry protection under Class 06 aluminium sections & hardware.',
                img: '/assets/certificates/trademark-cert.jpg',
              },
              {
                title: 'Importer-Exporter Code (IEC)',
                code: `IEC Code: ${b.iecCode}`,
                desc: 'Ministry of Commerce & Industry registered global import-export authorization.',
                img: '/assets/certificates/iec-export-cert.jpg',
              },
            ].map((cert) => (
              <button
                key={cert.title}
                type="button"
                onClick={() =>
                  onOpenMedia?.({
                    type: 'image',
                    tag: cert.code,
                    title: cert.title,
                    poster: cert.img,
                  })
                }
                className="group rounded-2xl border border-black/10 bg-[#fafaf9] p-4 text-left hover:border-[#111111] transition flex gap-4 items-center"
              >
                <div className="h-24 w-20 shrink-0 overflow-hidden rounded-lg border border-black/10 bg-white">
                  <img
                    src={cert.img}
                    alt={cert.title}
                    className="h-full w-full object-contain group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="min-w-0 space-y-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#16794c]">
                    {cert.code}
                  </div>
                  <h3 className="text-sm font-bold text-[#111111] leading-snug">{cert.title}</h3>
                  <p className="text-xs text-[#5b5b58] line-clamp-2">{cert.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MEET THE OWNER / FOUNDER SECTION (Left Bio + Right Two Heritage Cards) */}
      <section data-track-section="Meet The Owner" className="py-12 sm:py-16 px-4 sm:px-8">
        <div className="mx-auto max-w-[1240px] grid gap-6 lg:grid-cols-12 items-stretch">
          {/* Left Founder Bio */}
          <div className="lg:col-span-6 rounded-3xl border border-black/10 bg-white p-6 sm:p-9 flex flex-col justify-between shadow-xs space-y-5">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#e44620]">
                <Award className="h-4 w-4" />
                <span>Meet The Owner &amp; Founder</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111111]">
                {founder.name || b.proprietor}
              </h2>
              <p className="text-xs font-bold uppercase tracking-wider text-[#5b5b58]">
                {founder.role}
              </p>
              <p className="text-sm sm:text-base text-[#5b5b58] leading-relaxed pt-1">
                {founder.bio}
              </p>
            </div>

            <div className="pt-4 border-t border-black/10 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-semibold text-[#111111]">
                {b.addressLine1}, {b.shortLocation}
              </span>
              <button
                type="button"
                onClick={() => onNavigatePage?.('contact')}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#e44620] hover:underline underline-offset-4"
              >
                <span>Connect With Desk</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Right Side Two Feature Cards ("राइट साइड दो कर सकते हैं") */}
          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
            {(founder.highlights || []).map((card, i) => (
              <div
                key={card.title}
                className="rounded-3xl border border-black/10 bg-white p-6 sm:p-7 flex flex-col justify-between shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f3f2ef] text-[#e44620]">
                    {i === 0 ? <Award className="h-5 w-5" /> : <Briefcase className="h-5 w-5" />}
                  </span>
                  <span className="font-mono-tech text-xs text-[#5b5b58]">0{i + 1}</span>
                </div>
                <div className="mt-8 space-y-2">
                  <h3 className="font-display text-2xl font-bold text-[#111111] leading-tight">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5b5b58] leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. STANDARD CATALOG DOWNLOAD STRIP */}
      <section className="px-4 sm:px-8 pb-24 sm:pb-20">
        <div className="mx-auto max-w-[1240px] rounded-3xl border border-black/10 bg-[#111111] text-white p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#e44620]">
              Standard Catalog Download
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold">
              Need Full Technical Dimensions &amp; Profile Drawings?
            </h3>
            <p className="text-xs sm:text-sm text-white/70">
              Download the official 20-page A-1 Almino™ brochure (uPVC profiles, GI steel, hardware, wire mesh &amp; welding machines).
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={b.catalogPdfUrl || '/catalog/A1-Almino-Catalog.pdf'}
              download="A1-Almino-Catalog.pdf"
              onClick={() => trackEvent('action', 'catalogDownloads')}
              className="inline-flex items-center gap-2 rounded-full bg-[#e44620] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#c83916] transition"
            >
              <Download className="h-4 w-4" />
              <span>Download PDF Catalog</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigatePage?.('products')}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/10 transition"
            >
              <span>Browse Products Page</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
