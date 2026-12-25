import { useEffect, useState } from 'react'
import { Download, MessageCircle, Play, Search, ZoomIn } from 'lucide-react'
import { getWhatsAppUrl } from '../data/a1Data'
import { useCms } from '../context/CmsContext'

export function ProductsPage({
  activeCategoryId,
  onCategoryChange,
  activeMaterialType = 'all',
  onMaterialTypeChange,
  activeSubId,
  onSubChange,
  highlightedCode,
  onOpenMedia,
}) {
  const { cms, trackEvent } = useCms()
  const b = cms.business
  const layout = b.layout || {}
  const categories = cms.categories || []
  const [search, setSearch] = useState('')

  const selectedCat =
    categories.find((c) => c.id === activeCategoryId) || categories[0]
  const rawSubs = selectedCat?.subCategories || []
  const splitKeys = selectedCat?.splitOptions?.length
    ? selectedCat.splitOptions
    : Array.from(new Set(rawSubs.map((s) => s.type).filter((t) => t && t !== 'machines')))
  const isSplittable = selectedCat?.hasSplit !== false && splitKeys.length > 0

  const SPLIT_LABELS = {
    upvc: 'UPVC',
    aluminium: 'Aluminium',
    exterior: 'Exterior',
    interior: 'Interior',
  }

  const subCategories =
    isSplittable && activeMaterialType && activeMaterialType !== 'all'
      ? rawSubs.filter((s) => s.type === activeMaterialType)
      : rawSubs

  const selectedSub =
    activeSubId === 'all'
      ? null
      : subCategories.find((s) => s.id === activeSubId) || null

  useEffect(() => {
    if (selectedCat && !subCategories.some((s) => s.id === activeSubId) && activeSubId !== 'all') {
      onSubChange?.('all')
    }
  }, [selectedCat?.id])

  const visibleSubs = (selectedSub ? [selectedSub] : subCategories)
    .map((sub) => {
      const q = search.trim().toLowerCase()
      const filteredItems = q
        ? (sub.items || []).filter(
            (i) =>
              i.name.toLowerCase().includes(q) ||
              i.code.toLowerCase().includes(q) ||
              i.spec.toLowerCase().includes(q) ||
              i.price.toLowerCase().includes(q)
          )
        : sub.items || []
      return { ...sub, items: filteredItems }
    })
    .filter((sub) => sub.items.length > 0 || !search.trim())

  return (
    <div data-track-section="Products Page" className="bg-[#fafaf9] text-[#111111] pb-24">
      {/* Top Products Header + Standard Catalog Download */}
      <section className="border-b border-black/10 bg-white grid-dots-light">
        <div className="mx-auto max-w-[1240px] px-3.5 sm:px-8 py-6 sm:py-14 flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6">
          <div className="space-y-2 sm:space-y-3">
            <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#e44620]">
              Complete Range · {b.brandName}
            </span>
            <h1 className="font-display text-2xl sm:text-5xl font-bold tracking-tight text-[#111111]">
              Products &amp; Sub-Categories
            </h1>
            <p className="max-w-2xl text-xs sm:text-base text-[#5b5b58] leading-snug sm:leading-relaxed">
              Select any of our <strong>5 product categories</strong> — <strong>UPVC profile &amp; Aluminium profile</strong>, <strong>UPVC &amp; Alumi. Windows</strong>, <strong>UPVC &amp; Aluminium Hardware &amp; Machine</strong>, <strong>Exterior &amp; Inter. ACP</strong>, or <strong>Machines</strong>.
            </p>
          </div>

          <a
            href={b.catalogPdfUrl || '/catalog/A1-Almino-Catalog.pdf'}
            download="A1-Almino-Catalog.pdf"
            onClick={() => trackEvent('action', 'catalogDownloads')}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#e44620] px-4 sm:px-6 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-bold uppercase tracking-[0.08em] sm:tracking-[0.12em] text-white whitespace-nowrap shadow-sm hover:bg-[#c83916] transition self-start lg:self-auto"
          >
            <Download className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            <span className="sm:hidden">Download Catalog (PDF)</span>
            <span className="hidden sm:inline">Download Full Product Catalog (PDF)</span>
          </a>
        </div>
      </section>

      <div className="mx-auto max-w-[1240px] px-3.5 sm:px-8 pt-5 sm:pt-8 space-y-4 sm:space-y-6">
        {/* 5 Main Category Selector Cards — With Aligned Category Images */}
        <div className="grid gap-2 sm:gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((cat, idx) => {
            const isSelected = cat.id === selectedCat?.id
            const thumbImg = cat.coverImg || cat.subCategories?.[0]?.items?.[0]?.img
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  onCategoryChange?.(cat.id)
                  onSubChange?.('all')
                  trackEvent('category', cat.shortLabel || cat.label)
                }}
                className={`${
                  idx === 4 && categories.length === 5 ? 'col-span-2 sm:col-span-1' : ''
                } group overflow-hidden rounded-xl sm:rounded-2xl border text-left transition cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'border-[#e44620] bg-[#111111] text-white ring-2 ring-[#e44620]/25 shadow-md'
                    : 'border-black/10 bg-white text-[#111111] hover:border-[#e44620]'
                }`}
              >
                {thumbImg && (
                  <div
                    className={`relative h-20 sm:h-24 w-full overflow-hidden border-b border-black/10 ${
                      cat.coverFit === 'contain' ? 'bg-white' : 'bg-[#f3f2ef]'
                    }`}
                  >
                    <img
                      src={thumbImg}
                      alt={cat.label}
                      className={`h-full w-full transition-transform duration-300 group-hover:scale-105 ${
                        cat.coverFit === 'contain' ? 'object-contain p-1.5' : 'object-cover object-center'
                      }`}
                    />
                    <span
                      className={`absolute left-2 top-2 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider font-mono-tech ${
                        isSelected ? 'bg-[#e44620] text-white' : 'bg-[#111111]/85 text-white'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>
                )}
                <div className="p-2.5 sm:p-3 flex-1 flex flex-col justify-between">
                  <h2 className="font-display text-xs sm:text-sm font-bold leading-snug">
                    {cat.label}
                  </h2>
                  <p
                    className={`text-[10px] sm:text-[11px] mt-0.5 line-clamp-1 leading-snug ${
                      isSelected ? 'text-white/75' : 'text-[#5b5b58]'
                    }`}
                  >
                    {cat.badge}
                  </p>
                </div>
              </button>
            )
          })}
        </div>

        {/* Material / Sub-Division Slider (UPVC/Aluminium OR Exterior/Interior) */}
        {isSplittable && (
          <div className="rounded-2xl border border-black/10 bg-white p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.14em] text-[#e44620] block">
                {selectedCat.label} · Sub-Division
              </span>
              <span className="text-xs sm:text-sm font-bold text-[#111111]">
                Choose Division: {splitKeys.map((k) => SPLIT_LABELS[k] || k).join(' or ')}
              </span>
            </div>

            <div className="flex items-center gap-2 rounded-full border border-black/10 bg-[#f3f2ef] p-1">
              {[
                { id: 'all', label: 'All Types' },
                ...splitKeys.map((k) => ({ id: k, label: SPLIT_LABELS[k] || k })),
              ].map((opt, idx) => {
                const active = activeMaterialType === opt.id
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onMaterialTypeChange?.(opt.id)}
                    className={`rounded-full px-4 py-2 text-xs font-extrabold uppercase tracking-wider transition cursor-pointer ${
                      active
                        ? idx === 1
                          ? 'bg-[#16794c] text-white shadow-xs'
                          : idx === 2
                          ? 'bg-[#e44620] text-white shadow-xs'
                          : 'bg-[#111111] text-white shadow-xs'
                        : 'text-[#5b5b58] hover:text-[#111111]'
                    }`}
                  >
                    {opt.label}
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {/* Sub-Category Filter Bar + Quick Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-black/10 bg-white p-4">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0">
            <button
              type="button"
              onClick={() => onSubChange?.('all')}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                !selectedSub
                  ? 'bg-[#e44620] text-white'
                  : 'bg-[#f3f2ef] text-[#5b5b58] hover:text-[#111111]'
              }`}
            >
              All {selectedCat?.shortLabel}
            </button>
            {subCategories.map((sub) => {
              const active = selectedSub?.id === sub.id
              const subThumb = sub.items?.[0]?.img
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => onSubChange?.(sub.id)}
                  className={`shrink-0 inline-flex items-center gap-2 rounded-full pl-1.5 pr-4 py-1.5 text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                    active
                      ? 'bg-[#e44620] text-white'
                      : 'bg-[#f3f2ef] text-[#5b5b58] hover:text-[#111111]'
                  }`}
                >
                  {subThumb && (
                    <img
                      src={subThumb}
                      alt={sub.label}
                      className="h-6 w-6 rounded-full object-cover bg-white border border-black/10 shrink-0"
                    />
                  )}
                  <span>{sub.label}</span>
                </button>
              )
            })}
          </div>

          <div className="relative w-full md:w-64 shrink-0">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5b5b58]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search code, lock, ACP, 60XK..."
              className="w-full rounded-full border border-black/15 bg-[#fafaf9] pl-9 pr-4 py-2 text-xs text-[#111111] placeholder:text-[#5b5b58] focus:border-[#e44620] focus:outline-none"
            />
          </div>
        </div>

        {/* Rendered Sub-Categories & Product Photo Cards */}
        {visibleSubs.map((sub) => (
          <section key={sub.id} className="space-y-4">
            <div className="flex items-center justify-between border-b border-black/10 pb-2">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#111111]">
                {sub.label}
              </h3>
            </div>

            {sub.items.length === 0 ? (
              <div className="rounded-2xl border border-black/10 bg-white p-6 text-xs text-[#5b5b58]">
                No matching items found in this sub-category.
              </div>
            ) : (
              <div
                className={`grid gap-4 ${
                  layout.productsCols === 2
                    ? 'sm:grid-cols-2'
                    : layout.productsCols === 4
                    ? 'sm:grid-cols-2 lg:grid-cols-4'
                    : 'sm:grid-cols-2 lg:grid-cols-3'
                }`}
              >
                {sub.items.map((item) => {
                  const isHighlighted = highlightedCode === item.code
                  return (
                    <div
                      key={item.code}
                      id={`catalog-item-${item.code}`}
                      className={`group rounded-2xl border bg-white overflow-hidden flex flex-col justify-between transition ${
                        isHighlighted
                          ? 'border-[#e44620] ring-2 ring-[#e44620]/30 shadow-md'
                          : 'border-black/10 hover:border-black/30 shadow-xs'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          trackEvent('product', item.name)
                          onOpenMedia?.({
                            type: item.video ? 'video' : 'image',
                            tag: item.code,
                            title: `${item.name} — ${item.spec}`,
                            poster: item.img,
                            video: item.video,
                          })
                        }}
                        className="relative h-52 w-full bg-[#f3f2ef] overflow-hidden text-left"
                      >
                        <img
                          src={item.img}
                          alt={item.name}
                          decoding="async"
                          className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                            item.fit === 'contain' ? 'object-contain bg-white p-2' : 'object-cover'
                          }`}
                        />
                        {layout.showProductCode !== false && (
                          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 font-mono-tech text-[10px] font-bold text-[#111111] shadow-xs">
                            {item.code}
                          </span>
                        )}
                        <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#111111] shadow-xs">
                          {item.video ? (
                            <Play className="h-3.5 w-3.5 fill-current text-[#e44620]" />
                          ) : (
                            <ZoomIn className="h-3.5 w-3.5" />
                          )}
                        </span>
                      </button>

                      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                        <div>
                          <h4 className="font-display text-base sm:text-lg font-bold text-[#111111] leading-snug">
                            {item.name}
                          </h4>
                          {layout.showProductSpec !== false && (
                            <p className="text-xs text-[#5b5b58] mt-1.5 leading-relaxed">
                              {item.spec}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center justify-between border-t border-black/10 pt-3">
                          {layout.showProductPrice !== false ? (
                            <span className="font-display text-base font-bold text-[#e44620]">
                              {item.price}
                            </span>
                          ) : (
                            <span className="text-xs font-semibold text-[#5b5b58]">Inquire</span>
                          )}
                          <a
                            href={getWhatsAppUrl(`${item.name} (${item.code})`, b)}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => {
                              trackEvent('action', 'whatsappClicks')
                              trackEvent('product', item.name)
                            }}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#16794c] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white hover:bg-[#12623d] transition"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>Inquire</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </section>
        ))}

        {/* Bottom Standard Catalog Banner on Products Page */}
        <div className="rounded-3xl border border-black/10 bg-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
          <div>
            <h3 className="font-display text-xl font-bold text-[#111111]">
              Want Offline Price Sheets &amp; Full Cross-Section Charts?
            </h3>
            <p className="text-xs text-[#5b5b58] mt-1">
              Includes 60 Casement, 55/80/90 Sliding, Louver dimensions, wire mesh sizes &amp; CNC machines.
            </p>
          </div>
          <a
            href={b.catalogPdfUrl || '/catalog/A1-Almino-Catalog.pdf'}
            download="A1-Almino-Catalog.pdf"
            onClick={() => trackEvent('action', 'catalogDownloads')}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#111111] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#e44620] transition shrink-0"
          >
            <Download className="h-4 w-4" />
            <span>Download Catalog</span>
          </a>
        </div>
      </div>
    </div>
  )
}
