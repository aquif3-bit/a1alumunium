import { useEffect, useRef, useState } from 'react'
import { useCms } from '../context/CmsContext'

export function TvGallerySection({ onOpenMedia }) {
  const { cms } = useCms()
  const GALLERY_ROW_1 = cms.galleryRow1
  const GALLERY_ROW_2 = cms.galleryRow2
  const wrapRef = useRef(null)
  const [zoom, setZoom] = useState(1) // 1 = safe default on mobile, animated on md+ desktop scroll

  useEffect(() => {
    const onScroll = () => {
      const el = wrapRef.current
      if (!el || window.innerWidth < 768) {
        setZoom(1)
        return
      }
      const rect = el.getBoundingClientRect()
      const total = el.offsetHeight - window.innerHeight
      if (total <= 0) return
      const p = Math.min(1, Math.max(0, -rect.top / total))
      setZoom(Math.min(1, p * 1.45))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const scale = 1.12 - zoom * 0.12

  return (
    <section
      id="gallery"
      data-track-section="Monitor Gallery"
      ref={wrapRef}
      className="relative bg-[#070707] border-b border-[#1e1e1e] md:min-h-[210vh]"
    >
      <div className="md:sticky md:top-0 md:h-[100svh] flex flex-col justify-center py-16 md:py-10 px-4 sm:px-8 overflow-hidden">
        <div className="mx-auto w-full max-w-[1160px] mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="micro-label text-[#c4c4c4] flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#e44620] animate-pulse" />
              Live Digital Catalog Display
            </p>
            <h2 className="font-anton chrome-text text-[clamp(2rem,5vw,3.8rem)] leading-[0.94] mt-1">
              ACP Finishes &amp; Hardware Wall
            </h2>
          </div>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#7a7a7a]">
            Tap any swatch to inspect full screen
          </span>
        </div>

        {/* 16:9 Monitor Bezel Container */}
        <div
          className="tv-frame mx-auto w-full max-w-[1160px] aspect-[16/10] sm:aspect-[16/9] rounded-[16px] sm:rounded-[22px] border-[10px] sm:border-[18px] border-[#0d0d0d] bg-[#040404] shadow-[0_50px_140px_rgba(0,0,0,0.92)] ring-1 ring-white/10 relative overflow-hidden flex flex-col justify-center gap-3 sm:gap-4 p-2.5 sm:p-4 transition-transform duration-200"
          style={{ transform: `scale(${scale})` }}
        >
          {/* Subtle monitor glass reflection glare */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20"
            style={{
              background:
                'linear-gradient(125deg, rgba(255,255,255,0.06) 0%, transparent 32%, transparent 70%, rgba(255,255,255,0.03) 100%)',
            }}
          />

          {/* Row 1: ACP Architectural Finishes */}
          <div className="overflow-hidden w-full">
            <div className="tv-track-left gap-3 sm:gap-4">
              {[...GALLERY_ROW_1, ...GALLERY_ROW_1].map((item, i) => (
                <button
                  key={`r1-${i}`}
                  type="button"
                  onClick={() =>
                    onOpenMedia?.({
                      type: 'image',
                      tag: 'ACP FINISHES',
                      title: item.label,
                      poster: item.img,
                    })
                  }
                  className="group relative h-[110px] sm:h-[165px] lg:h-[210px] w-[170px] sm:w-[260px] lg:w-[320px] shrink-0 overflow-hidden rounded-lg border border-white/10 bg-[#121212]"
                >
                  <img
                    src={item.img}
                    alt={item.label}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute right-2.5 top-2.5 rounded-full bg-black/70 px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#ededed] border border-white/15 backdrop-blur-sm">
                    ACP
                  </span>
                  <span className="absolute left-3 bottom-2.5 text-[10px] sm:text-[11px] font-bold tracking-wider text-white/95 truncate max-w-[90%]">
                    {item.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Row 2: Rollers, Locks, Mesh & Welding Machinery */}
          <div className="overflow-hidden w-full">
            <div className="tv-track-right gap-3 sm:gap-4">
              {[...GALLERY_ROW_2, ...GALLERY_ROW_2].map((item, i) => (
                <button
                  key={`r2-${i}`}
                  type="button"
                  onClick={() =>
                    onOpenMedia?.({
                      type: 'image',
                      tag: 'HARDWARE & TOOLS',
                      title: item.label,
                      poster: item.img,
                    })
                  }
                  className="group relative h-[110px] sm:h-[165px] lg:h-[210px] w-[170px] sm:w-[260px] lg:w-[320px] shrink-0 overflow-hidden rounded-lg border border-white/10 bg-[#121212]"
                >
                  <img
                    src={item.img}
                    alt={item.label}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <span className="absolute right-2.5 top-2.5 rounded-full bg-black/70 px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#ededed] border border-white/15 backdrop-blur-sm">
                    HARDWARE
                  </span>
                  <span className="absolute left-3 bottom-2.5 text-[10px] sm:text-[11px] font-bold tracking-wider text-white/95 truncate max-w-[90%]">
                    {item.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
