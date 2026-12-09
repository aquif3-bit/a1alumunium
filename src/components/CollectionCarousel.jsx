import { useState } from 'react'
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react'
import { useCms } from '../context/CmsContext'

export function CollectionCarousel({ onOpenMedia }) {
  const { cms, trackEvent } = useCms()
  const COLLECTION_ITEMS = cms.collectionItems
  const FILTERS = ['All', ...Array.from(new Set(COLLECTION_ITEMS.map((i) => i.category)))]
  const [filter, setFilter] = useState('All')
  const [activeIdx, setActiveIdx] = useState(0)

  const filtered =
    filter === 'All'
      ? COLLECTION_ITEMS
      : COLLECTION_ITEMS.filter((i) => i.category === filter)

  const safeIdx = Math.min(activeIdx, Math.max(0, filtered.length - 1))

  const prev = () => setActiveIdx((i) => (i - 1 + filtered.length) % filtered.length)
  const next = () => setActiveIdx((i) => (i + 1) % filtered.length)

  return (
    <section
      id="collection"
      data-track-section="Product Showcase"
      className="relative py-16 sm:py-24 border-b border-[#1e1e1e] overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #141414 0%, #0d0d0d 100%)',
      }}
    >
      {/* Subtle 6-column vertical architectural gridlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, rgba(255,255,255,0.06) 0 1px, transparent 1px calc(100%/6))',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end mb-12">
          <div className="lg:col-span-6 space-y-3">
            <p className="micro-label text-[#c4c4c4]">Stocked Under One Roof</p>
            <h2 className="font-anton chrome-text text-[clamp(2.2rem,5.5vw,4.2rem)] leading-[0.94]">
              Product Showcase
            </h2>
          </div>

          <div className="lg:col-span-6 flex flex-wrap lg:justify-end gap-2">
            {FILTERS.map((f) => {
              const count =
                f === 'All'
                  ? COLLECTION_ITEMS.length
                  : COLLECTION_ITEMS.filter((i) => i.category === f).length
              const active = filter === f
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => {
                    setFilter(f)
                    setActiveIdx(0)
                  }}
                  className={`rounded-full px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.14em] border transition ${
                    active
                      ? 'border-white bg-white text-black'
                      : 'border-white/15 bg-black/50 text-[#8a8a8a] hover:border-white/40 hover:text-white'
                  }`}
                >
                  {f} <span className="opacity-60 ml-1">{count}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Interactive 2:3 Portrait Card Deck Stage */}
        <div className="relative h-[380px] sm:h-[440px] w-full overflow-hidden flex items-center justify-center">
          {filtered.map((item, idx) => {
            let offset = idx - safeIdx
            if (offset > Math.floor(filtered.length / 2)) offset -= filtered.length
            if (offset < -Math.floor(filtered.length / 2)) offset += filtered.length

            const abs = Math.abs(offset)
            if (abs > 2) return null

            const scale = abs === 0 ? 1 : abs === 1 ? 0.85 : 0.72
            const translateX = offset * 62
            const zIndex = 10 - abs
            const opacity = abs === 0 ? 1 : abs === 1 ? 0.65 : 0.25

            return (
              <div
                key={item.id}
                onClick={() => {
                  if (offset === 0) {
                    trackEvent('product', item.name)
                    onOpenMedia?.({
                      type: 'image',
                      tag: item.category,
                      title: `${item.name} — ${item.meta}`,
                      poster: item.img,
                    })
                  } else {
                    setActiveIdx(idx)
                  }
                }}
                className="absolute w-[235px] sm:w-[285px] aspect-[2/3] rounded-xl overflow-hidden border border-white/15 bg-[#0a0a0a] shadow-[0_30px_70px_rgba(0,0,0,0.85)] cursor-pointer transition-all duration-500"
                style={{
                  zIndex,
                  opacity,
                  transform: `translateX(${translateX}%) scale(${scale})`,
                  transitionTimingFunction: 'cubic-bezier(0.76, 0, 0.18, 1)',
                }}
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white border border-white/15">
                  <Expand className="h-3.5 w-3.5" />
                </div>
                <div className="absolute inset-x-4 bottom-4">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#7bc795]">
                    {item.category}
                  </span>
                  <h3 className="font-anton text-xl text-white mt-0.5 leading-tight">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#c4c4c4] mt-0.5">{item.meta}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Controls */}
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous product"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#0d0d0d] text-white hover:border-white/60 transition"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="font-anton text-sm tracking-widest tabular-nums text-[#8a8a8a]">
            {String(safeIdx + 1).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={next}
            aria-label="Next product"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#0d0d0d] text-white hover:border-white/60 transition"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  )
}
