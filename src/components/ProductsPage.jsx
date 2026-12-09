import { useEffect, useState } from 'react'
import { Download, Layers, MessageCircle, Play, Search, ZoomIn } from 'lucide-react'
import { getWhatsAppUrl } from '../data/a1Data'
import { useCms } from '../context/CmsContext'

export function ProductsPage({
  activeCategoryId,
  onCategoryChange,
  activeSubId,
  onSubChange,
  highlightedCode,
  onOpenMedia,
}) {
  const { cms, trackEvent } = useCms()
  const b = cms.business
  const categories = cms.categories || []
  const [search, setSearch] = useState('')

  const selectedCat =
    categories.find((c) => c.id === activeCategoryId) || categories[0]
  const subCategories = selectedCat?.subCategories || []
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
        <div className="mx-auto max-w-[1240px] px-4 sm:px-8 py-10 sm:py-14 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#e44620]">
              Complete Range · {b.brandName}
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#111111]">
              Products &amp; Sub-Categories
            </h1>
            <p className="max-w-2xl text-sm sm:text-base text-[#5b5b58]">
              Select <strong>uPVC</strong> or <strong>Aluminium</strong> below to open all sub-categories, specifications, machines, ACP sheets, and hardware fittings.
            </p>
          </div>

          <a
            href={b.catalogPdfUrl || '/catalog/A1-Almino-Catalog.pdf'}
            download="A1-Almino-Catalog.pdf"
            onClick={() => trackEvent('action', 'catalogDownloads')}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#e44620] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-sm hover:bg-[#c83916] transition self-start lg:self-auto"
          >
            <Download className="h-4 w-4" />
            <span>Download Full Product Catalog (PDF)</span>
          </a>
        </div>
      </section>

      <div className="mx-auto max-w-[1240px] px-4 sm:px-8 pt-8 space-y-8">
        {/* Major Category Selector Cards (uPVC, Aluminium, + Admin Categories) */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => {
            const isSelected = cat.id === selectedCat?.id
            const itemCount = (cat.subCategories || []).reduce(
              (acc, s) => acc + (s.items?.length || 0),
              0
            )
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  onCategoryChange?.(cat.id)
                  onSubChange?.('all')
                  trackEvent('category', cat.label)
                }}
                className={`rounded-2xl border p-5 sm:p-6 text-left transition ${
                  isSelected
                    ? 'border-[#111111] bg-[#111111] text-white shadow-md'
                    : 'border-black/10 bg-white text-[#111111] hover:border-[#e44620]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                      isSelected ? 'bg-[#e44620] text-white' : 'bg-[#f3f2ef] text-[#5b5b58]'
                    }`}
                  >
                    {cat.subCategories?.length || 0} Sub-Categories · {itemCount} Items
                  </span>
                  <Layers className={`h-4 w-4 ${isSelected ? 'text-white/75' : 'text-[#5b5b58]'}`} />
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold mt-4">
                  {cat.shortLabel || cat.label}
                </h2>
                <p
                  className={`text-xs mt-1.5 leading-relaxed ${
                    isSelected ? 'text-white/75' : 'text-[#5b5b58]'
                  }`}
                >
                  {cat.badge} — {cat.subtitle}
                </p>
              </button>
            )
          })}
        </div>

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
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => onSubChange?.(sub.id)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                    active
                      ? 'bg-[#e44620] text-white'
                      : 'bg-[#f3f2ef] text-[#5b5b58] hover:text-[#111111]'
                  }`}
                >
                  {sub.label}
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
              <span className="font-mono-tech text-xs text-[#5b5b58]">
                {sub.items.length} products
              </span>
            </div>

            {sub.items.length === 0 ? (
              <div className="rounded-2xl border border-black/10 bg-white p-6 text-xs text-[#5b5b58]">
                No matching items found in this sub-category.
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 font-mono-tech text-[10px] font-bold text-[#111111] shadow-xs">
                          {item.code}
                        </span>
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
                          <p className="text-xs text-[#5b5b58] mt-1.5 leading-relaxed">
                            {item.spec}
                          </p>
                        </div>

                        <div className="flex items-center justify-between border-t border-black/10 pt-3">
                          <span className="font-display text-base font-bold text-[#e44620]">
                            {item.price}
                          </span>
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
