import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Play, Plus, Minus } from 'lucide-react'
import { IntersectionDot, ScrambleText } from './MotionPrimitives'

gsap.registerPlugin(ScrollTrigger)

const STAGES = [
  {
    num: '01',
    eyebrow: 'INTAKE / THERMAL PROFILE',
    title: 'Extruded 6063-T6 alloy & multi-chamber uPVC cores.',
    desc: 'Every opening is laser-measured and engineered with polyamide thermal breaks or steel-reinforced uPVC chambers before fabrication begins.',
    metric: 'PA66 GF25 THERMAL BARRIER',
  },
  {
    num: '02',
    eyebrow: 'FABRICATION / GLAZING SEAL',
    title: 'Double & triple Low-E glass sealed with argon gas.',
    desc: 'Automated corner crimping, fusion welding, and triple EPDM gaskets lock out city traffic noise up to 44 dB and solar heat gain.',
    metric: '44 dB ACOUSTIC ATTENUATION',
  },
  {
    num: '03',
    eyebrow: 'OUTCOME / PRECISION FIT',
    title: 'Dust-free laser installation built for decades.',
    desc: 'Sub-millimeter plumb alignment, concealed drainage channels, and German multi-point locking hardware tested to 100,000 cycles.',
    metric: '10-YEAR STRUCTURAL WARRANTY',
  },
]

export function PinnedShowcase({ onOpenModal }) {
  const sectionRef = useRef(null)
  const [activeStage, setActiveStage] = useState(0)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(0)

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px)', () => {
      const trigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=1800',
        pin: true,
        scrub: true,
        onUpdate: (self) => {
          setScrollProgress(self.progress)
          const idx = Math.min(2, Math.floor(self.progress * 3))
          setActiveStage(idx)
        },
      })
      return () => trigger.kill()
    })
    return () => mm.revert()
  }, [])

  const stage = STAGES[activeStage]
  const rotateDeg = -18 + scrollProgress * 36
  const explodeOffset = scrollProgress * 28

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative bg-black text-white overflow-hidden border-b border-white/15"
    >
      {/* Desktop Pinned Experience */}
      <div className="hidden lg:flex h-[100dvh] max-h-[860px] min-h-[660px] mx-auto max-w-[1440px] flex-col justify-center px-10 py-14 relative">
        <div className="grid grid-cols-12 gap-8 items-center">
          {/* Left: Vertical 01 / 02 / 03 Track + Scrubbed 3D Blueprint */}
          <div className="col-span-6 flex items-center gap-10">
            {/* Progress Track */}
            <div className="flex flex-col items-center gap-4">
              {STAGES.map((s, idx) => (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  className={`font-mono-tech text-xs tracking-widest transition-colors ${
                    activeStage === idx ? 'text-white font-semibold' : 'text-white/35 hover:text-white/65'
                  }`}
                >
                  {s.num}
                </button>
              ))}
              <div className="relative h-40 w-[2px] bg-white/15 overflow-hidden mt-2">
                <div
                  className="absolute top-0 left-0 w-full bg-white transition-all duration-150"
                  style={{ height: `${Math.max(15, scrollProgress * 100)}%` }}
                />
              </div>
            </div>

            {/* Center Scrubbed Architectural Assembly SVG */}
            <div className="relative flex-1 flex items-center justify-center">
              <div className="w-full max-w-[420px] aspect-square border border-white/10 bg-[#080808] matrix-grid-dark flex items-center justify-center p-6">
                <svg viewBox="0 0 360 360" className="w-full h-full overflow-visible">
                  <g transform={`translate(180, 180) skewY(${rotateDeg * 0.25}) translate(-180, -180)`}>
                    {/* Layer 1: Outer Frame */}
                    <g transform={`translate(${-explodeOffset * 0.9}, ${-explodeOffset * 0.4})`}>
                      <rect
                        x="65"
                        y="55"
                        width="190"
                        height="240"
                        fill="#111"
                        stroke="#ffffff"
                        strokeWidth="3"
                      />
                      <rect
                        x="82"
                        y="72"
                        width="156"
                        height="206"
                        fill="none"
                        stroke="#e44620"
                        strokeWidth="1.5"
                        strokeDasharray="5 4"
                      />
                    </g>

                    {/* Layer 2: Thermal Break / Argon Cavity */}
                    <g transform={`translate(${explodeOffset * 0.25}, ${explodeOffset * 0.15})`}>
                      <rect
                        x="85"
                        y="75"
                        width="190"
                        height="240"
                        fill="#e44620"
                        fillOpacity={activeStage === 1 ? '0.16' : '0.07'}
                        stroke="#e44620"
                        strokeWidth="1.5"
                      />
                    </g>

                    {/* Layer 3: Inner Low-E Glass Pane */}
                    <g transform={`translate(${explodeOffset * 1.1}, ${explodeOffset * 0.5})`}>
                      <rect
                        x="105"
                        y="95"
                        width="190"
                        height="240"
                        fill="#ffffff"
                        fillOpacity="0.06"
                        stroke="rgba(255,255,255,0.65)"
                        strokeWidth="2"
                      />
                      <line
                        x1="130"
                        y1="120"
                        x2="195"
                        y2="185"
                        stroke="rgba(255,255,255,0.28)"
                        strokeWidth="2"
                      />
                    </g>
                  </g>
                  <text
                    x="20"
                    y="344"
                    fill="#e44620"
                    fontSize="11"
                    fontFamily="IBM Plex Mono"
                    letterSpacing="2"
                  >
                    {stage.metric}
                  </text>
                </svg>
              </div>
            </div>
          </div>

          {/* Right: Stage Copy & Floating Mini-Video Dock */}
          <div className="col-span-6 space-y-6 pl-4">
            <div className="inline-flex items-center gap-2.5">
              <IntersectionDot />
              <ScrambleText
                text={stage.eyebrow}
                triggerKey={activeStage}
                className="font-mono-tech text-xs uppercase tracking-[0.16em] text-white/75"
              />
            </div>

            <h2 className="font-display text-4xl xl:text-[54px] font-normal tracking-tight leading-[1.08]">
              {stage.title}
            </h2>

            <p className="max-w-lg text-base text-white/65 leading-relaxed">
              {stage.desc}
            </p>

            {/* Stage Manual Selector Pills */}
            <div className="flex items-center gap-2 pt-2">
              {STAGES.map((s, idx) => (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => {
                    setActiveStage(idx)
                    setScrollProgress(idx / 2)
                  }}
                  className={`px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-wider border transition-colors ${
                    activeStage === idx
                      ? 'border-[#e44620] bg-[#e44620] text-white'
                      : 'border-white/20 text-white/60 hover:border-white/50'
                  }`}
                >
                  Stage {s.num}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Floating "HOW IT WORKS" Mini-Video Dock */}
        <button
          type="button"
          onClick={onOpenModal}
          className="group absolute bottom-8 right-10 flex items-center gap-3 border border-white/20 bg-[#141414] p-2 pr-4 text-left transition hover:border-[#e44620]"
        >
          <div className="relative h-14 w-24 overflow-hidden bg-stone-900 flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#e44620]/30 to-transparent" />
            <span className="relative z-10 flex h-8 w-8 items-center justify-center bg-[#e44620] text-white transition-transform group-hover:scale-105">
              <Play className="h-3.5 w-3.5 fill-current" />
            </span>
          </div>
          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#e44620]">
              How It Works
            </div>
            <div className="text-xs text-white/85 mt-0.5">Factory-to-Site Process</div>
          </div>
        </button>
      </div>

      {/* Mobile / Tablet Accordion Fallback (< 1024px) */}
      <div className="lg:hidden px-6 py-16 space-y-6">
        <div className="flex items-center gap-2">
          <IntersectionDot />
          <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-white/70">
            How We Engineer Every Opening
          </span>
        </div>
        <div className="divide-y divide-white/15 border-y border-white/15">
          {STAGES.map((s, idx) => {
            const isOpen = mobileOpen === idx
            return (
              <div key={s.num} className="py-5">
                <button
                  type="button"
                  onClick={() => setMobileOpen(idx)}
                  className="flex w-full items-center justify-between text-left gap-4"
                >
                  <div>
                    <span className="font-mono-tech text-xs text-[#e44620]">{s.num} — {s.eyebrow}</span>
                    <div className="font-display text-xl mt-1">{s.title}</div>
                  </div>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center bg-[#e44620] text-white">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm text-white/65 leading-relaxed">{s.desc}</p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
