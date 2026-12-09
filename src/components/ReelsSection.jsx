import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Expand, Play } from 'lucide-react'
import { useCms } from '../context/CmsContext'

export function ReelsSection({ onOpenMedia }) {
  const { cms } = useCms()
  const REELS = cms.reels
  const railRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const handleScroll = () => {
    const el = railRef.current
    if (!el) return
    const cardW = el.firstElementChild?.getBoundingClientRect().width || 280
    const idx = Math.min(REELS.length - 1, Math.max(0, Math.round(el.scrollLeft / (cardW + 16))))
    setActiveIndex(idx)
  }

  const scrollByStep = (dir) => {
    const el = railRef.current
    if (!el) return
    const cardW = el.firstElementChild?.getBoundingClientRect().width || 280
    el.scrollBy({ left: dir * (cardW + 16), behavior: 'smooth' })
  }

  const progress = ((activeIndex + 1) / REELS.length) * 100

  return (
    <section data-track-section="Reels" className="relative bg-[#111111] py-16 sm:py-24 border-b border-[#1e1e1e] overflow-hidden">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 max-w-xl space-y-3">
          <p className="micro-label text-[#c4c4c4]">Factory Floor &amp; Stock</p>
          <h2 className="font-anton chrome-text text-[clamp(2.2rem,6vw,4.3rem)] leading-[0.94]">
            Inside A-1 Almino
          </h2>
          <p className="text-sm sm:text-base text-[#f2f2f2]/75 leading-relaxed">
            Real CNC uPVC corner welding footage, multi-chamber profiles, exterior ACP finishes, and original hardware stocked in Bariatu, Ranchi. Tap any reel to inspect full screen.
          </p>
        </div>

        {/* Horizontal Scroll-Snap Rail (4 across desktop, 1.45 across mobile) */}
        <div
          ref={railRef}
          onScroll={handleScroll}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2"
        >
          {REELS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenMedia?.(item)}
              className="group relative shrink-0 w-[68vw] sm:w-[42vw] lg:w-[calc((100%-48px)/4)] aspect-[9/14] rounded-[6px] overflow-hidden border border-[#1e1e1e] bg-[#0a0a0a] snap-start text-left"
            >
              {item.type === 'video' ? (
                <video
                  src={item.video}
                  poster={item.poster}
                  muted
                  loop
                  playsInline
                  autoPlay
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              ) : (
                <img
                  src={item.poster}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/45" />

              {/* Top Tag */}
              <div className="absolute left-3.5 top-3.5 flex items-center gap-1.5 rounded-full bg-black/70 px-2.5 py-1 border border-white/15 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#e44620]" />
                <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#f2f2f2]">
                  {item.tag}
                </span>
              </div>

              {/* Center Play / Expand Affordance */}
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-black/55 text-white backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                {item.type === 'video' ? (
                  <Play className="h-5 w-5 fill-current ml-0.5" />
                ) : (
                  <Expand className="h-4 w-4" />
                )}
              </span>

              {/* Bottom Caption */}
              <div className="absolute inset-x-4 bottom-4">
                <p className="text-sm font-semibold leading-snug text-[#f2f2f2] line-clamp-2">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Bottom Progress Track + Prev/Next Buttons */}
        <div className="mt-7 flex items-center justify-between gap-5">
          <div className="font-anton text-base tracking-wider tabular-nums shrink-0 text-[#ededed]">
            {String(activeIndex + 1).padStart(2, '0')}
            <span className="text-[#7a7a7a]"> / {String(REELS.length).padStart(2, '0')}</span>
          </div>

          <div className="h-[2px] flex-1 bg-white/10 overflow-hidden">
            <div
              className="h-full bg-[#ededed] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollByStep(-1)}
              aria-label="Previous reel"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#0d0d0d] text-[#ededed] transition hover:border-white/60 hover:bg-[#1a1a1a]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByStep(1)}
              aria-label="Next reel"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#0d0d0d] text-[#ededed] transition hover:border-white/60 hover:bg-[#1a1a1a]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
