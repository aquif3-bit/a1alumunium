import { useEffect, useRef, useState } from 'react'
import { useCms } from '../context/CmsContext'

export function WalkthroughSection() {
  const { cms } = useCms()
  const WALKTHROUGH_STAGES = cms.walkthrough
  const wrapRef = useRef(null)
  const [stageIdx, setStageIdx] = useState(0)
  const [flash, setFlash] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const el = wrapRef.current
      if (!el || window.innerWidth < 1024) return
      const rect = el.getBoundingClientRect()
      const total = el.offsetHeight - window.innerHeight
      if (total <= 0) return
      const p = Math.min(1, Math.max(0, -rect.top / total))
      const next = Math.min(WALKTHROUGH_STAGES.length - 1, Math.floor(p * WALKTHROUGH_STAGES.length))
      setStageIdx((prev) => {
        if (prev !== next) {
          setFlash(true)
          setTimeout(() => setFlash(false), 320)
        }
        return next
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section id="about" data-track-section="Walkthrough" className="relative bg-black border-b border-[#1e1e1e]">
      {/* Desktop Sticky Pinned Scroll-Scrubbed Experience (>=1024px) */}
      <div ref={wrapRef} className="hidden lg:block relative h-[320vh]">
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-black">
          {WALKTHROUGH_STAGES.map((stage, idx) => {
            const active = idx === stageIdx
            return (
              <div
                key={stage.num}
                className={`absolute inset-0 transition-all duration-700 ${
                  active ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
                }`}
                style={{ transitionTimingFunction: 'cubic-bezier(0.76, 0, 0.18, 1)' }}
              >
                <div className="absolute inset-0 flex items-center justify-end pr-16 bg-[#070707]">
                  <img
                    src={stage.image}
                    alt={stage.title}
                    className={`h-[82%] w-[56%] ${stage.bgClass} opacity-85`}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/20" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60" />
              </div>
            )
          })}

          {/* Subtle Warm-White Flash on Stage Transition */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
              flash ? 'opacity-20' : 'opacity-0'
            }`}
            style={{
              background: 'radial-gradient(circle at 60% 50%, #fff6ea 0%, transparent 65%)',
            }}
          />

          {/* Bottom-Left Stage Copy + Interactive Indicators */}
          <div className="relative z-10 mx-auto flex h-full max-w-[1280px] flex-col justify-end px-12 pb-16">
            <div className="flex items-center gap-2 mb-6">
              {WALKTHROUGH_STAGES.map((s, idx) => (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => setStageIdx(idx)}
                  className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-[0.18em] border transition ${
                    stageIdx === idx
                      ? 'border-white bg-white text-black'
                      : 'border-white/20 bg-black/50 text-[#8a8a8a] hover:text-white'
                  }`}
                >
                  {s.num}
                </button>
              ))}
            </div>

            <p className="micro-label text-[#c4c4c4] mb-3">
              {WALKTHROUGH_STAGES[stageIdx].eyebrow}
            </p>
            <h2 className="font-anton chrome-hero text-[clamp(3.2rem,6.5vw,5.8rem)] leading-[0.9] max-w-3xl">
              {WALKTHROUGH_STAGES[stageIdx].title}
            </h2>
            <p className="mt-5 max-w-xl text-base sm:text-[17px] leading-[1.6] text-[#f2f2f2]/85">
              {WALKTHROUGH_STAGES[stageIdx].desc}
            </p>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Vertical Stacked Walkthrough (<1024px) */}
      <div className="lg:hidden mx-auto max-w-[1280px] px-5 py-16 space-y-8">
        <div className="space-y-2">
          <p className="micro-label text-[#c4c4c4]">What Sets A-1 Almino Apart</p>
          <h2 className="font-anton chrome-text text-4xl leading-[0.94]">
            Engineered From Core To Cladding
          </h2>
        </div>

        <div className="space-y-6">
          {WALKTHROUGH_STAGES.map((stage) => (
            <div
              key={stage.num}
              className="overflow-hidden rounded-xl border border-[#1e1e1e] bg-[#0d0d0d]"
            >
              <div className="aspect-[16/10] w-full bg-[#141414] overflow-hidden">
                <img
                  src={stage.image}
                  alt={stage.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5 space-y-2">
                <span className="micro-label text-[10px] text-[#8a8a8a]">
                  {stage.num} · {stage.eyebrow}
                </span>
                <h3 className="font-anton text-2xl leading-[0.96] text-[#ededed]">
                  {stage.title}
                </h3>
                <p className="text-sm text-[#f2f2f2]/75 leading-relaxed">{stage.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
