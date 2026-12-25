import { useEffect, useRef, useState } from 'react'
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
    'Exterior & 3D Designer ACP Panels (starting ₹55/sq.ft)',
    'Velfit, Shailesh & Euroking Genuine Hardware',
    'Single & Double Head CNC Welding Machines',
  ]
  const certifications = b.certifications || []
  const [selectedCatId, setSelectedCatId] = useState(categories[0]?.id || 'profile')
  const [isCatPaused, setIsCatPaused] = useState(false)
  const [catTick, setCatTick] = useState(0)
  const catStripRef = useRef(null)
  const catCardRefs = useRef({})
  const heroCategories = categories.slice(0, 5)
  const selectedCatIdx = Math.max(
    0,
    heroCategories.findIndex((c) => c.id === selectedCatId)
  )
  const selectedCat = heroCategories[selectedCatIdx] || heroCategories[0]

  // Auto-cycle through the 5 product categories every 2.8s (pauses on hover/touch)
  useEffect(() => {
    if (isCatPaused || heroCategories.length <= 1) return
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return
    }
    const timer = setInterval(() => {
      setSelectedCatId((prev) => {
        const curIdx = heroCategories.findIndex((c) => c.id === prev)
        const nextIdx = (curIdx + 1) % heroCategories.length
        return heroCategories[nextIdx].id
      })
      setCatTick((t) => t + 1)
    }, 2800)
    return () => clearInterval(timer)
  }, [isCatPaused, heroCategories, catTick])

  // Gently center the active category card inside the mobile horizontal strip ONLY (never scrolls page vertically)
  useEffect(() => {
    const strip = catStripRef.current
    const activeEl = catCardRefs.current[selectedCatId]
    if (!strip || !activeEl || strip.scrollWidth <= strip.clientWidth + 2) return
    const targetLeft = activeEl.offsetLeft - (strip.clientWidth - activeEl.offsetWidth) / 2
    strip.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' })
  }, [selectedCatId])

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

  const getCategoryCover = (cat) =>
    cat.coverImg || cat.subCategories?.[0]?.items?.[0]?.img || '/assets/aluminium/alu-slimline-sliding.jpg'

  const getCategoryFitClass = (cat) =>
    cat.coverFit === 'contain'
      ? 'object-contain bg-white p-1 sm:p-2'
      : 'object-cover object-center'

  const getShortTabName = (cat) => {
    if (cat.id === 'machines') return 'Machines'
    return cat.shortLabel || cat.label
  }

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

          {/* Right Main Visual: Browse By Product Categories (5 Enlarged Cards in 1 Line + Auto-Cycling Preview) */}
          <div
            id="product-categories"
            data-track-section="Browse By Product Categories"
            onMouseEnter={() => setIsCatPaused(true)}
            onMouseLeave={() => setIsCatPaused(false)}
            onTouchStart={() => setIsCatPaused(true)}
            onTouchEnd={() => setIsCatPaused(false)}
            className="lg:col-span-6 space-y-2.5 sm:space-y-3.5 min-w-0"
          >
            <div className="flex items-center justify-between gap-2 px-0.5">
              <div className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] text-[#e44620]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#e44620]" />
                <span>Browse By Product Categories</span>
              </div>
              <span className="font-mono-tech text-[9px] sm:text-[10px] uppercase tracking-wider text-[#5b5b58] whitespace-nowrap">
                {isCatPaused ? 'Paused · Tap to Open' : 'Auto · Tap to Open'}
              </span>
            </div>

            {/* 5 Larger, Readable Category Cards in ONE Single Horizontal Line */}
            <div
              ref={catStripRef}
              className="flex sm:grid sm:grid-cols-5 gap-2 sm:gap-2.5 overflow-x-auto sm:overflow-visible no-scrollbar snap-x snap-mandatory px-0.5 py-1"
            >
              {heroCategories.map((cat, idx) => {
                const isActive = cat.id === selectedCat?.id
                return (
                  <button
                    key={cat.id}
                    ref={(el) => {
                      if (el) catCardRefs.current[cat.id] = el
                    }}
                    type="button"
                    onClick={() => {
                      if (isActive) {
                        trackEvent('category', cat.label)
                        onOpenCategory?.(cat.id, 'all')
                      } else {
                        setSelectedCatId(cat.id)
                        setCatTick((t) => t + 1)
                      }
                    }}
                    aria-pressed={isActive}
                    className={`group relative overflow-hidden snap-center w-[92px] min-[400px]:w-[100px] sm:w-auto shrink-0 rounded-xl sm:rounded-2xl border p-1.5 sm:p-2 text-center transition-all duration-300 cursor-pointer flex flex-col items-center gap-1.5 min-w-0 ${
                      isActive
                        ? 'border-[#e44620] bg-[#111111] text-white ring-2 ring-[#e44620]/30 shadow-md -translate-y-0.5'
                        : 'border-black/10 bg-[#f3f2ef] text-[#111111] hover:border-[#e44620]/60 hover:bg-white shadow-xs'
                    }`}
                  >
                    <div className="relative w-full aspect-square overflow-hidden rounded-lg sm:rounded-xl bg-white border border-black/5">
                      <img
                        src={getCategoryCover(cat)}
                        alt={cat.label}
                        className={`h-full w-full transition-transform duration-300 group-hover:scale-105 ${getCategoryFitClass(cat)}`}
                      />
                      <span
                        className={`absolute left-1 top-1 rounded-full px-1.5 py-0.5 font-mono-tech text-[8px] font-bold leading-none ${
                          isActive ? 'bg-[#e44620] text-white' : 'bg-[#111111]/85 text-white'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </div>
                    <span className="w-full truncate text-[11px] sm:text-xs font-bold leading-tight px-0.5 pb-0.5">
                      {getShortTabName(cat)}
                    </span>
                    {isActive && !isCatPaused && (
                      <span
                        key={`bar-${cat.id}-${catTick}`}
                        className="cat-auto-bar absolute inset-x-0 bottom-0 h-[3px] bg-[#e44620]"
                      />
                    )}
                  </button>
                )
              })}
            </div>

            {/* Enlarged Selected Category Preview Image — Click to Navigate to That Category */}
            {selectedCat && (
              <div
                onClick={() => {
                  trackEvent('category', selectedCat.label)
                  onOpenCategory?.(selectedCat.id, 'all')
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    trackEvent('category', selectedCat.label)
                    onOpenCategory?.(selectedCat.id, 'all')
                  }
                }}
                className="group relative overflow-hidden rounded-2xl sm:rounded-3xl border border-black/10 bg-white shadow-md hover:shadow-xl hover:border-[#e44620] transition-all cursor-pointer"
              >
                <div
                  className={`relative h-[205px] sm:h-[265px] w-full overflow-hidden ${
                    selectedCat.coverFit === 'contain' ? 'bg-white' : 'bg-[#111111]'
                  }`}
                >
                  <img
                    key={`${selectedCat.id}-${catTick}`}
                    src={getCategoryCover(selectedCat)}
                    alt={selectedCat.label}
                    className={`cat-preview-enter h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                      selectedCat.coverFit === 'contain'
                        ? 'object-contain p-3 sm:p-4'
                        : 'object-cover object-center'
                    }`}
                  />
                  <div
                    className={`absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t pointer-events-none ${
                      selectedCat.coverFit === 'contain'
                        ? 'from-black/55 via-black/15 to-transparent'
                        : 'from-[#111111]/80 via-[#111111]/25 to-transparent'
                    }`}
                  />
                  <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#111111]/90 px-2.5 py-0.5 font-mono-tech text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-xs">
                      0{selectedCatIdx + 1} · {selectedCat.badge}
                    </span>
                  </div>
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between gap-2 text-white">
                    <div className="min-w-0">
                      <div className="font-display text-base sm:text-xl font-bold leading-tight truncate drop-shadow-xs">
                        {selectedCat.label}
                      </div>
                    </div>
                    <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#e44620] px-3 py-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-white whitespace-nowrap shadow-sm group-hover:bg-[#111111] transition-colors">
                      <span>Open Category</span>
                      <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                    </span>
                  </div>
                </div>

                {/* Concise Subtitle & Direct Sub-Type Chips */}
                <div className="px-3.5 py-2.5 sm:px-4 sm:py-3 border-t border-black/10 bg-[#fafaf9] flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[11px] sm:text-xs text-[#5b5b58] line-clamp-1 flex-1 min-w-0">
                    {selectedCat.subtitle}
                  </p>
                  {selectedCat.hasSplit !== false && (selectedCat.splitOptions || []).length > 0 && (
                    <div className="flex items-center gap-1.5 shrink-0">
                      {selectedCat.splitOptions.map((optKey) => {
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
                              trackEvent('category', `${selectedCat.shortLabel} - ${meta.label}`)
                              onOpenCategory?.(selectedCat.id, optKey)
                            }}
                            className={`rounded-full border border-black/15 bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#111111] transition cursor-pointer ${meta.chip}`}
                          >
                            {meta.label}
                          </button>
                        )
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. AUTO-MOVING & AUTO-SHUFFLING PRODUCT GALLERY */}
      <section
        data-track-section="Running Product Gallery"
        className="gallery-wrap py-7 sm:py-14 bg-[#f3f2ef] border-b border-black/10 overflow-hidden"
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
