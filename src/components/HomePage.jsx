import { useEffect, useState } from 'react'
import {
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  CheckCircle2,
  Download,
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
  const categories = cms.categories || []
  const layout = b.layout || {}
  const aboutPoints = b.aboutPoints || [
    '60 Casement & 55/80/90 Sliding uPVC Series',
    'Exterior & 3D Designer ACP Panels (from ₹55/sq.ft)',
    'Velfit, Shailesh & Euroking Genuine Hardware',
    'Single & Double Head CNC Welding Machines',
  ]
  const certifications = b.certifications || []

  const mapGalleryToTarget = (catText = '') => {
    const low = catText.toLowerCase()
    const mat = low.includes('exterior')
      ? 'exterior'
      : low.includes('interior')
      ? 'interior'
      : low.includes('upvc')
      ? 'upvc'
      : low.includes('alum')
      ? 'aluminium'
      : 'all'
    if (low.includes('machine')) return { catId: 'machines', type: 'all' }
    if (low.includes('acp')) return { catId: 'acp', type: mat === 'all' ? 'exterior' : mat }
    if (low.includes('hardware')) return { catId: 'hardware', type: mat }
    if (low.includes('window')) return { catId: 'windows', type: mat }
    if (low.includes('profile')) return { catId: 'profile', type: mat }
    return { catId: 'profile', type: 'upvc' }
  }

  const SPLIT_META = {
    upvc: { label: 'UPVC', chip: 'hover:bg-[#16794c] hover:text-white hover:border-[#16794c]' },
    aluminium: { label: 'AL', chip: 'hover:bg-[#e44620] hover:text-white hover:border-[#e44620]' },
    exterior: { label: 'Exterior', chip: 'hover:bg-[#e44620] hover:text-white hover:border-[#e44620]' },
    interior: { label: 'Interior', chip: 'hover:bg-[#16794c] hover:text-white hover:border-[#16794c]' },
  }

  const getCategoryItemCount = (cat) =>
    (cat.subCategories || []).reduce((acc, s) => acc + (s.items?.length || 0), 0)

  const getCategoryCover = (cat) =>
    cat.coverImg || cat.subCategories?.[0]?.items?.[0]?.img || '/assets/photos/upvc-patio-door-hero.jpg'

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
        <div className="mx-auto max-w-[1240px] px-3.5 sm:px-8 py-5 sm:py-12 lg:py-16 grid gap-4 sm:gap-6 lg:gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 space-y-2.5 sm:space-y-5 min-w-0">
            <h1 className="font-display text-3xl min-[400px]:text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] text-[#111111]">
              {b.heroHeadline || b.legalName}
              <span className="block text-[clamp(9px,2.72vw,16px)] sm:text-[18px] lg:text-[17px] xl:text-[18.5px] font-medium text-[#5b5b58] mt-1 sm:mt-2 whitespace-nowrap tracking-tight leading-snug">
                {b.brandName} — uPVC Profiles, Aluminium Systems &amp; ACP Cladding
              </span>
            </h1>

            <p className="max-w-xl text-xs sm:text-base text-[#5b5b58] leading-snug sm:leading-relaxed">
              {b.heroSubheadline || b.aboutSummary}
            </p>

            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigatePage?.('products')}
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-[#111111] px-2.5 sm:px-6 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-bold uppercase tracking-[0.04em] sm:tracking-[0.12em] text-white whitespace-nowrap shadow-sm hover:bg-[#e44620] transition cursor-pointer"
              >
                <span className="sm:hidden">Explore Products</span>
                <span className="hidden sm:inline">Explore All Products</span>
                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
              </button>

              <a
                href={b.catalogPdfUrl || '/catalog/A1-Almino-Catalog.pdf'}
                download="A1-Almino-Catalog.pdf"
                onClick={() => trackEvent('action', 'catalogDownloads')}
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full border border-black/15 bg-white px-2.5 sm:px-6 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-bold uppercase tracking-[0.04em] sm:tracking-[0.12em] text-[#111111] whitespace-nowrap hover:border-[#111111] transition"
              >
                <Download className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#e44620] shrink-0" />
                <span className="sm:hidden">Download Catalog</span>
                <span className="hidden sm:inline">Download Catalog (PDF)</span>
              </a>
            </div>
          </div>

          {/* Right Featured Architectural Showcase Card */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-black/10 bg-[#111111] shadow-lg">
              <div className="relative h-[200px] sm:h-[340px] w-full overflow-hidden">
                <img
                  src="/assets/photos/upvc-patio-door-hero.jpg"
                  alt="A-1 Almino Architectural uPVC & Aluminium Systems"
                  className="h-full w-full object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/30 to-transparent" />
                <div className="absolute left-3 right-3 top-3 sm:left-4 sm:right-4 sm:top-4 flex flex-wrap items-center justify-between gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 sm:px-3 py-0.5 sm:py-1 font-mono-tech text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[#111111]">
                    <ShieldCheck className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#16794c]" />
                    <span>{b.isoStandard}</span>
                  </span>
                  <span className="rounded-full bg-[#e44620] px-2.5 sm:px-3 py-0.5 sm:py-1 font-mono-tech text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-white">
                    TM {b.trademarkNo}
                  </span>
                </div>
                <div className="absolute bottom-3 left-3.5 right-3.5 sm:bottom-4 sm:left-5 sm:right-5 flex items-end justify-between gap-2 text-white">
                  <div className="min-w-0">
                    <div className="font-mono-tech text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-white/70 truncate">
                      Architectural Systems · Ranchi
                    </div>
                    <div className="font-display text-base sm:text-2xl font-bold leading-tight mt-0.5 truncate">
                      {b.brandName} Complete Range
                    </div>
                  </div>
                  <a
                    href="#product-categories"
                    className="shrink-0 inline-flex items-center gap-1 rounded-full bg-white px-3 sm:px-4 py-1.5 sm:py-2 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#111111] whitespace-nowrap hover:bg-[#e44620] hover:text-white transition"
                  >
                    <span>5 Categories</span>
                    <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  </a>
                </div>
              </div>
              <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 bg-[#181817] text-center text-white">
                <div className="px-2 py-2.5 sm:px-3 sm:py-3.5">
                  <div className="font-display text-base sm:text-xl font-bold text-white">5</div>
                  <div className="text-[9px] sm:text-[10px] font-medium uppercase tracking-wider text-white/60">
                    Categories
                  </div>
                </div>
                <div className="px-2 py-2.5 sm:px-3 sm:py-3.5">
                  <div className="font-display text-base sm:text-xl font-bold text-[#e44620]">₹55+</div>
                  <div className="text-[9px] sm:text-[10px] font-medium uppercase tracking-wider text-white/60">
                    ACP / sq.ft
                  </div>
                </div>
                <div className="px-2 py-2.5 sm:px-3 sm:py-3.5">
                  <div className="font-display text-base sm:text-xl font-bold text-white">6063</div>
                  <div className="text-[9px] sm:text-[10px] font-medium uppercase tracking-wider text-white/60">
                    Alloy Grade
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SECTION - 2: 5 REDESIGNED PRODUCT CATEGORY BOXES (ALL LINKED TO PRODUCT CATEGORY) */}
      <section
        id="product-categories"
        data-track-section="Section 2 - 5 Product Categories"
        className="py-7 sm:py-16 px-3.5 sm:px-8 bg-[#f3f2ef] border-b border-black/10"
      >
        <div className="mx-auto max-w-[1240px] space-y-4 sm:space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-2.5 sm:gap-4">
            <div className="space-y-1 sm:space-y-1.5">
              <div className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-[#e44620]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#e44620]" />
                <span>Section 02 · Product Categories</span>
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#111111]">
                Browse By Product Category
              </h2>
              <p className="text-xs sm:text-sm text-[#5b5b58] max-w-2xl leading-snug sm:leading-relaxed">
                Select any box to open its catalog or jump directly to UPVC, AL, Exterior, or Interior.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigatePage?.('products')}
              className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-3.5 sm:px-5 py-2 sm:py-2.5 text-[10px] sm:text-xs font-bold uppercase tracking-[0.1em] text-[#111111] whitespace-nowrap hover:border-[#e44620] hover:text-[#e44620] transition cursor-pointer"
            >
              <span>View All Categories</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* 5 Linked Boxes — Crisp 2-on-top + 3-below Bento Grid on Desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 sm:gap-5">
            {categories.map((cat, idx) => {
              const isSplit = cat.hasSplit !== false
              const itemCount = getCategoryItemCount(cat)
              const coverImg = getCategoryCover(cat)
              const spanClass =
                idx < 2
                  ? 'lg:col-span-3'
                  : idx === 4
                  ? 'sm:col-span-2 lg:col-span-2'
                  : 'lg:col-span-2'

              return (
                <div
                  key={cat.id}
                  onClick={() => {
                    trackEvent('category', cat.label)
                    onOpenCategory?.(cat.id, 'all')
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      trackEvent('category', cat.label)
                      onOpenCategory?.(cat.id, 'all')
                    }
                  }}
                  className={`${spanClass} group relative overflow-hidden rounded-2xl sm:rounded-3xl border border-black/10 bg-white shadow-xs hover:shadow-xl hover:border-[#e44620] transition-all duration-300 cursor-pointer flex flex-col`}
                >
                  {/* Visual Banner */}
                  <div className={`relative w-full overflow-hidden bg-[#111111] ${idx < 2 ? 'h-40 sm:h-56' : 'h-36 sm:h-48'}`}>
                    <img
                      src={coverImg}
                      alt={cat.label}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-95"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-[#111111]/20 to-transparent" />

                    <div className="absolute left-3 right-3 top-3 sm:left-4 sm:right-4 sm:top-4 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center justify-center rounded-full bg-[#111111]/90 px-2.5 sm:px-3 py-0.5 sm:py-1 font-mono-tech text-[10px] sm:text-[11px] font-bold text-white backdrop-blur-xs">
                        0{idx + 1}
                      </span>
                      <span className="rounded-full bg-white/95 px-2.5 sm:px-3 py-0.5 sm:py-1 font-mono-tech text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[#111111] shadow-xs">
                        {itemCount} Items
                      </span>
                    </div>

                    <div className="absolute bottom-2.5 left-3 right-3 sm:bottom-3.5 sm:left-4 sm:right-4 flex items-end justify-between gap-2">
                      <span className="rounded-full bg-[#e44620] px-2.5 py-0.5 text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wider text-white">
                        {cat.badge || (isSplit ? cat.splitSubtitle : 'Direct')}
                      </span>
                      <span className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-white text-[#111111] transition-colors group-hover:bg-[#e44620] group-hover:text-white shadow-sm">
                        <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>

                  {/* Box Title, Linked Category Label & Direct Sub-Type Chips */}
                  <div className="p-3.5 sm:p-6 flex-1 flex flex-col justify-between gap-2.5 sm:gap-4">
                    <div className="space-y-1">
                      <h3 className="font-display text-lg sm:text-2xl font-bold text-[#111111] group-hover:text-[#e44620] transition-colors leading-tight">
                        {cat.shortLabel || cat.label}
                        {isSplit && (
                          <span className="text-[#5b5b58] font-medium text-sm sm:text-lg">
                            {' '}— {cat.splitSubtitle || cat.badge}
                          </span>
                        )}
                      </h3>
                      <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.05em] text-[#16794c] truncate">
                        {cat.label}
                      </p>
                      <p className="text-[11px] sm:text-sm text-[#5b5b58] line-clamp-2 leading-snug sm:leading-relaxed">
                        {cat.subtitle}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 border-t border-black/10 pt-2.5 sm:pt-3.5">
                      {isSplit ? (
                        <div className="flex flex-wrap items-center gap-1.5">
                          {(cat.splitOptions || []).map((optKey) => {
                            const meta = SPLIT_META[optKey] || {
                              label: optKey,
                              chip: 'hover:bg-[#111111] hover:text-white hover:border-[#111111]',
                            }
                            return (
                              <button
                                key={optKey}
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  trackEvent('category', `${cat.shortLabel} - ${meta.label}`)
                                  onOpenCategory?.(cat.id, optKey)
                                }}
                                className={`rounded-full border border-black/15 bg-[#fafaf9] px-2.5 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#111111] transition cursor-pointer ${meta.chip}`}
                              >
                                {meta.label}
                              </button>
                            )
                          })}
                        </div>
                      ) : (
                        <span className="rounded-full border border-black/10 bg-[#fafaf9] px-2.5 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#5b5b58]">
                          Welders &amp; Tools
                        </span>
                      )}

                      <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#111111] whitespace-nowrap group-hover:text-[#e44620] transition-colors">
                        <span>Open</span>
                        <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3. AUTO-MOVING & AUTO-SHUFFLING PRODUCT GALLERY */}
      <section
        data-track-section="Running Product Gallery"
        className="gallery-wrap py-7 sm:py-14 bg-[#fafaf9] border-b border-black/10 overflow-hidden"
      >
        <div className="mx-auto max-w-[1240px] px-3.5 sm:px-8 mb-4 sm:mb-6 flex flex-wrap items-end justify-between gap-2.5 sm:gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-[#e44620]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Live Running Showcase</span>
            </div>
            <h2 className="font-display text-xl sm:text-3xl font-bold text-[#111111] mt-0.5 sm:mt-1">
              Explore Our Moving Product Gallery
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigatePage?.('products')}
            className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] text-[#111111] hover:text-[#e44620] transition"
          >
            <span>Open Full Category Catalog</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Continuous Dual Auto-Scrolling & Auto-Shuffling Lanes */}
        <div className="space-y-3 sm:space-y-4">
          <div className="overflow-hidden w-full">
            <div className="gallery-track-left gap-2.5 sm:gap-4 px-2">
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
                  className="group relative w-[168px] sm:w-[250px] shrink-0 rounded-2xl border border-black/10 bg-white overflow-hidden text-left shadow-xs hover:shadow-md hover:border-[#e44620]/50 transition"
                >
                  <div className="relative h-[120px] sm:h-[175px] w-full bg-[#fafaf9] overflow-hidden">
                    <img
                      src={item.img}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute right-2 top-2 rounded-full bg-white/95 px-2 py-0.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[#111111] shadow-xs">
                      {item.category}
                    </span>
                    <span className="absolute left-2 bottom-2 flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full bg-white/90 text-[#111111] opacity-0 group-hover:opacity-100 transition">
                      <ZoomIn className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                    </span>
                  </div>
                  <div className="p-2.5 sm:p-3.5">
                    <div className="text-[11px] sm:text-sm font-bold text-[#111111] truncate">
                      {item.title}
                    </div>
                    <div className="text-[10px] sm:text-[11px] font-semibold text-[#e44620] mt-0.5 truncate">
                      {item.price}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-hidden w-full">
            <div className="gallery-track-right gap-2.5 sm:gap-4 px-2">
              {[...rowB, ...rowB].map((item, idx) => (
                <button
                  key={`rb-${item.id}-${idx}`}
                  type="button"
                  onClick={() => {
                    trackEvent('product', item.title)
                    const t = mapGalleryToTarget(item.category)
                    onOpenCategory?.(t.catId, t.type)
                  }}
                  className="group relative w-[168px] sm:w-[250px] shrink-0 rounded-2xl border border-black/10 bg-white overflow-hidden text-left shadow-xs hover:shadow-md hover:border-[#e44620]/50 transition"
                >
                  <div className="relative h-[120px] sm:h-[175px] w-full bg-[#fafaf9] overflow-hidden">
                    <img
                      src={item.img}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute right-2 top-2 rounded-full bg-[#111111]/90 px-2 py-0.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-white">
                      {item.category}
                    </span>
                  </div>
                  <div className="p-2.5 sm:p-3.5">
                    <div className="text-[11px] sm:text-sm font-bold text-[#111111] truncate">
                      {item.title}
                    </div>
                    <div className="text-[10px] sm:text-[11px] font-semibold text-[#5b5b58] mt-0.5 truncate">
                      Open {item.category} →
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT US — ISO 9001:2015 CORPORATE PROFILE */}
      <section data-track-section="About Us" className="py-7 sm:py-16 px-3.5 sm:px-8">
        <div className="mx-auto max-w-[1240px] rounded-2xl sm:rounded-3xl border border-black/10 bg-white p-4 sm:p-10 lg:p-12 shadow-xs space-y-5 sm:space-y-8">
          <div className="grid gap-5 sm:gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-3 sm:space-y-4">
              <div className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#e44620]">
                <Building2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span>About Us · {b.isoStandard} Certified</span>
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#111111] leading-tight">
                {b.legalName} ({b.brandName})
              </h2>
              <p className="text-xs sm:text-base text-[#5b5b58] leading-snug sm:leading-relaxed">
                {b.aboutSummary}
              </p>
              <div className="grid sm:grid-cols-2 gap-2 pt-0.5 text-xs sm:text-sm font-medium text-[#111111]">
                {aboutPoints.map((pt, pIdx) => (
                  <div key={`${pIdx}-${pt}`} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#16794c] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-black/10 bg-[#f3f2ef] p-3.5 sm:p-5 space-y-3 sm:space-y-4">
              <img
                src="/assets/aluminium/alu-6063-sections.jpg"
                alt="A-1 Almino Architectural Aluminium & uPVC Systems"
                className="w-full h-36 sm:h-48 object-cover rounded-xl bg-white border border-black/5"
              />
              <div className="flex items-center justify-between gap-2.5">
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#111111] truncate">Official Product Catalogue</div>
                  <div className="text-[10px] sm:text-[11px] text-[#5b5b58] truncate">20-Page Brochure (PDF)</div>
                </div>
                <a
                  href={b.catalogPdfUrl || '/catalog/A1-Almino-Catalog.pdf'}
                  download="A1-Almino-Catalog.pdf"
                  onClick={() => trackEvent('action', 'catalogDownloads')}
                  className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[#e44620] px-3.5 sm:px-4 py-2 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-white hover:bg-[#c83916] transition"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </a>
              </div>
            </div>
          </div>

          {(b.aboutPillars || []).length > 0 && (
            <div className="grid gap-3 sm:gap-4 sm:grid-cols-3 border-t border-black/10 pt-4 sm:pt-6">
              {b.aboutPillars.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className="rounded-xl sm:rounded-2xl border border-black/10 bg-[#fafaf9] p-3.5 sm:p-5 space-y-1"
                >
                  <div className="font-mono-tech text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[#16794c]">
                    0{idx + 1} · Quality Commitment
                  </div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#111111]">{pillar.title}</h3>
                  <p className="text-[11px] sm:text-xs text-[#5b5b58] leading-snug sm:leading-relaxed">{pillar.desc}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. ISO CERTIFICATION & OFFICIAL REGISTRATIONS */}
      <section
        data-track-section="ISO Certifications"
        className="py-7 sm:py-16 px-3.5 sm:px-8 border-y border-black/10 bg-white"
      >
        <div className="mx-auto max-w-[1240px] space-y-4 sm:space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-2.5 sm:gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#16794c]">
                <ShieldCheck className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span>Verified Registrations</span>
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#111111] mt-0.5 sm:mt-1 leading-tight">
                ISO 9001:2015, Trademark &amp; Export Credentials
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenCerts}
              className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] text-[#e44620] underline underline-offset-4"
            >
              Inspect Full Certificates ↗
            </button>
          </div>

          <div
            className={`grid gap-3 sm:gap-5 ${
              layout.certCols === 2
                ? 'sm:grid-cols-2'
                : layout.certCols === 4
                ? 'sm:grid-cols-2 lg:grid-cols-4'
                : 'sm:grid-cols-3'
            }`}
          >
            {certifications.map((cert) => (
              <button
                key={cert.id || cert.title}
                type="button"
                onClick={() =>
                  onOpenMedia?.({
                    type: 'image',
                    tag: cert.code,
                    title: cert.title,
                    poster: cert.img,
                  })
                }
                className="group rounded-xl sm:rounded-2xl border border-black/10 bg-[#fafaf9] p-3 sm:p-4 text-left hover:border-[#111111] transition flex gap-3 sm:gap-4 items-center"
              >
                <div className="h-20 w-16 sm:h-24 sm:w-20 shrink-0 overflow-hidden rounded-lg border border-black/10 bg-white">
                  <img
                    src={cert.img}
                    alt={cert.title}
                    className="h-full w-full object-contain group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="min-w-0 space-y-0.5 sm:space-y-1">
                  <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[#16794c] truncate">
                    {cert.code}
                  </div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#111111] leading-snug">{cert.title}</h3>
                  <p className="text-[11px] sm:text-xs text-[#5b5b58] line-clamp-2">{cert.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MEET THE OWNER / FOUNDER SECTION (Left Bio + Right Two Heritage Cards) */}
      <section data-track-section="Meet The Owner" className="py-7 sm:py-16 px-3.5 sm:px-8">
        <div className="mx-auto max-w-[1240px] grid gap-3.5 sm:gap-6 lg:grid-cols-12 items-stretch">
          {/* Left Founder Bio */}
          <div className="lg:col-span-6 rounded-2xl sm:rounded-3xl border border-black/10 bg-white p-4.5 sm:p-9 flex flex-col justify-between shadow-xs space-y-3.5 sm:space-y-5">
            <div className="space-y-2 sm:space-y-3">
              <div className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#e44620]">
                <Award className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span>Meet The Owner &amp; Founder</span>
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#111111] leading-tight">
                {founder.name || b.proprietor}
              </h2>
              <p className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#5b5b58]">
                {founder.role}
              </p>
              <p className="text-xs sm:text-base text-[#5b5b58] leading-snug sm:leading-relaxed pt-0.5">
                {founder.bio}
              </p>
            </div>

            <div className="pt-3 sm:pt-4 border-t border-black/10 flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] sm:text-xs font-semibold text-[#111111]">
                {b.addressLine1}, {b.shortLocation}
              </span>
              <button
                type="button"
                onClick={() => onNavigatePage?.('contact')}
                className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#e44620] hover:underline underline-offset-4"
              >
                <span>Connect With Desk</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Right Side Dynamic Highlight Columns */}
          <div
            className={`lg:col-span-6 grid gap-3 sm:gap-4 ${
              layout.founderCols === 1
                ? 'grid-cols-1'
                : layout.founderCols === 3
                ? 'sm:grid-cols-3'
                : 'grid-cols-2'
            }`}
          >
            {(founder.highlights || []).map((card, i) => (
              <div
                key={card.title}
                className="rounded-2xl sm:rounded-3xl border border-black/10 bg-white p-3.5 sm:p-7 flex flex-col justify-between shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl sm:rounded-2xl bg-[#f3f2ef] text-[#e44620]">
                    {i === 0 ? <Award className="h-4 w-4 sm:h-5 sm:w-5" /> : <Briefcase className="h-4 w-4 sm:h-5 sm:w-5" />}
                  </span>
                  <span className="font-mono-tech text-[10px] sm:text-xs text-[#5b5b58]">0{i + 1}</span>
                </div>
                <div className="mt-4 sm:mt-8 space-y-1 sm:space-y-2">
                  <h3 className="font-display text-base sm:text-2xl font-bold text-[#111111] leading-tight">
                    {card.title}
                  </h3>
                  <p className="text-[11px] sm:text-sm text-[#5b5b58] leading-snug sm:leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. STANDARD CATALOG DOWNLOAD STRIP */}
      <section className="px-3.5 sm:px-8 pb-6 sm:pb-12">
        <div className="mx-auto max-w-[1240px] rounded-2xl sm:rounded-3xl border border-black/10 bg-[#111111] text-white p-5 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6">
          <div className="space-y-1 sm:space-y-1.5">
            <div className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#e44620]">
              Standard Catalog Download
            </div>
            <h3 className="font-display text-xl sm:text-3xl font-bold leading-tight">
              Need Full Technical Dimensions &amp; Profile Drawings?
            </h3>
            <p className="text-xs sm:text-sm text-white/70 leading-snug">
              Official 20-page A-1 Almino™ brochure (profiles, GI steel, hardware, mesh &amp; machines).
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3 shrink-0">
            <a
              href={b.catalogPdfUrl || '/catalog/A1-Almino-Catalog.pdf'}
              download="A1-Almino-Catalog.pdf"
              onClick={() => trackEvent('action', 'catalogDownloads')}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#e44620] px-3 sm:px-6 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-bold uppercase tracking-wide sm:tracking-wider text-white whitespace-nowrap hover:bg-[#c83916] transition"
            >
              <Download className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
              <span className="sm:hidden">Download PDF</span>
              <span className="hidden sm:inline">Download PDF Catalog</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigatePage?.('products')}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/25 px-3 sm:px-6 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-bold uppercase tracking-wide sm:tracking-wider text-white whitespace-nowrap hover:bg-white/10 transition"
            >
              <span className="sm:hidden">Browse Products</span>
              <span className="hidden sm:inline">Browse Products Page</span>
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
