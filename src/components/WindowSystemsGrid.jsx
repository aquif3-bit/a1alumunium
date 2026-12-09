import { useState } from 'react'
import { ArrowLeft, ArrowRight, Play } from 'lucide-react'
import { IntersectionDot, ScrambleText } from './MotionPrimitives'

const SYSTEMS = [
  {
    id: 'slim-slide',
    name: 'Ultra-Slim Aluminium Sliding',
    material: 'ALUMINIUM · 6063-T6',
    desc: 'Concealed outer track and 22mm interlock sightline engineered for wide luxury living rooms and terrace openings.',
    specs: ['22 MM INTERLOCK', '3.4 M MAX PANEL HEIGHT', '38 dB ACOUSTIC', 'PA66 THERMAL BREAK'],
    motion: 'slide',
  },
  {
    id: 'tilt-turn',
    name: 'uPVC Tilt & Turn',
    material: 'uPVC · 5-CHAMBER',
    desc: 'Dual-action German hardware tilts inward for draft-free ventilation or swings 90° inward for effortless exterior glass cleaning.',
    specs: ['70 MM PROFILE DEPTH', '44 dB ACOUSTIC SEAL', 'U-VALUE 0.9 W/m²K', 'TRIPLE EPDM GASKETS'],
    motion: 'tilt',
  },
  {
    id: 'bifold',
    name: 'Panoramic Bi-Fold Doors',
    material: 'ALUMINIUM · HEAVY DUTY',
    desc: 'Stacks multiple glazed panels neatly to one side, opening up to 92% of the structural aperture to gardens or decks.',
    specs: ['92% CLEAR OPENING', 'UP TO 8 PANELS', 'FLUSH FLOOR TRACK', '2400 PA WIND LOAD'],
    motion: 'fold',
  },
  {
    id: 'casement',
    name: 'Architectural Casement',
    material: 'ALUMINIUM / uPVC',
    desc: 'Outward or inward side-hung frames with concealed friction stays and multi-point mushroom-cam security locking.',
    specs: ['MULTI-POINT LOCK', '28 MM DGU READY', 'ZERO WATER SEEPAGE', 'DUAL COLOR OPTIONS'],
    motion: 'swing',
  },
  {
    id: 'lift-slide',
    name: 'Heavy-Duty Lift & Slide',
    material: 'ALUMINIUM · THERMAL',
    desc: 'Effortless fingertip gliding for 300kg+ triple-glazed panels with a drop-down compression seal when locked.',
    specs: ['400 KG SASH CAPACITY', '0.8 W/m²K U-VALUE', 'HURRICANE RATED', 'MOTORIZED OPTION'],
    motion: 'slide',
  },
  {
    id: 'fixed',
    name: 'Acoustic Picture & Curtain Wall',
    material: 'STRUCTURAL GLAZING',
    desc: 'Floor-to-ceiling uninterrupted fixed glazing engineered for double-height stairwells, villas, and facade elevations.',
    specs: ['UP TO 4.5 M SPAN', 'SOLAR CONTROL LOW-E', 'HIDDEN DRAINAGE', 'CUSTOM ANGLES'],
    motion: 'fixed',
  },
]

export function WindowSystemsGrid() {
  const [active, setActive] = useState(0)
  const [actuated, setActuated] = useState(true)
  const item = SYSTEMS[active]

  const prev = () => {
    setActive((i) => (i - 1 + SYSTEMS.length) % SYSTEMS.length)
    setActuated(true)
  }
  const next = () => {
    setActive((i) => (i + 1) % SYSTEMS.length)
    setActuated(true)
  }

  return (
    <section id="systems" className="bg-[#f5f5f5] text-black py-20 sm:py-28 px-6 border-b border-black/20">
      <div className="mx-auto max-w-[1400px] border border-black/20 relative bg-[#f5f5f5]">
        {/* Corner Intersection Dots */}
        <IntersectionDot className="absolute -left-[3.5px] -top-[3.5px]" />
        <IntersectionDot className="absolute -right-[3.5px] -top-[3.5px]" />
        <IntersectionDot className="absolute -left-[3.5px] -bottom-[3.5px]" />
        <IntersectionDot className="absolute -right-[3.5px] -bottom-[3.5px]" />

        <div className="grid lg:grid-cols-12">
          {/* Left Accordion Column */}
          <div className="lg:col-span-5 p-7 sm:p-10 border-b lg:border-b-0 lg:border-r border-black/20 space-y-6">
            <div className="flex items-center gap-2.5">
              <IntersectionDot />
              <ScrambleText
                text="CORE WINDOW SYSTEMS"
                className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#968d88]"
              />
            </div>

            <div className="divide-y divide-black/15 border-t border-black/15">
              {SYSTEMS.map((sys, idx) => {
                const isOpen = active === idx
                return (
                  <div key={sys.id} className="py-4">
                    <button
                      type="button"
                      onClick={() => {
                        setActive(idx)
                        setActuated(true)
                      }}
                      className="flex w-full items-center justify-between text-left gap-3 group"
                    >
                      <span
                        className={`font-display text-xl transition-colors ${
                          isOpen ? 'text-black font-medium' : 'text-black/55 group-hover:text-black'
                        }`}
                      >
                        {sys.name}
                      </span>
                      <span className="font-mono-tech text-xs text-[#e44620]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="mt-2.5 space-y-2">
                        <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#e44620]">
                          {sys.material}
                        </div>
                        <p className="text-sm text-black/65 leading-relaxed">{sys.desc}</p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right Live Interactive System Blueprint + Specs */}
          <div className="lg:col-span-7 p-7 sm:p-12 flex flex-col justify-between gap-8">
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-black/60">
                Interactive Profile Preview · {item.material}
              </span>
              <button
                type="button"
                onClick={() => setActuated((v) => !v)}
                className="inline-flex items-center gap-2 border border-black/20 bg-white px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-wider hover:border-[#e44620] transition"
              >
                <Play className="h-3 w-3 text-[#e44620]" />
                {actuated ? 'Close Frame' : 'Animate Open'}
              </button>
            </div>

            {/* Animated Elevation Stage */}
            <div className="relative bg-white border border-black/15 p-6 sm:p-10 flex items-center justify-center min-h-[280px]">
              <svg viewBox="0 0 480 240" className="w-full max-w-[440px] h-auto overflow-visible">
                {/* Outer Masonry Opening */}
                <rect x="60" y="20" width="360" height="200" fill="#f7f7f7" stroke="#000" strokeWidth="4" />

                {item.motion === 'slide' && (
                  <g>
                    <rect x="66" y="26" width="174" height="188" fill="#e9eef1" stroke="#333" strokeWidth="3" />
                    <g
                      style={{
                        transform: actuated ? 'translateX(-115px)' : 'translateX(0px)',
                        transition: 'transform 0.7s cubic-bezier(0.625, 0.05, 0, 1)',
                      }}
                    >
                      <rect x="240" y="26" width="174" height="188" fill="rgba(228,70,32,0.08)" stroke="#000" strokeWidth="4" />
                      <rect x="398" y="102" width="5" height="36" fill="#e44620" />
                    </g>
                  </g>
                )}

                {item.motion === 'tilt' && (
                  <g>
                    <rect x="66" y="26" width="174" height="188" fill="#e9eef1" stroke="#333" strokeWidth="3" />
                    <g
                      style={{
                        transformOrigin: '327px 214px',
                        transform: actuated ? 'perspective(500px) rotateX(16deg)' : 'perspective(500px) rotateX(0deg)',
                        transition: 'transform 0.7s cubic-bezier(0.625, 0.05, 0, 1)',
                      }}
                    >
                      <rect x="240" y="26" width="174" height="188" fill="rgba(228,70,32,0.09)" stroke="#000" strokeWidth="4" />
                      <polyline points="246,208 327,34 408,208" fill="none" stroke="#e44620" strokeWidth="1.5" strokeDasharray="5 4" />
                    </g>
                  </g>
                )}

                {item.motion === 'fold' && (
                  <g>
                    {[0, 1, 2, 3].map((p) => {
                      const w = 87
                      const x = 66 + p * w
                      const shift = actuated ? p * -52 : 0
                      const scaleX = actuated ? 0.42 : 1
                      return (
                        <g
                          key={p}
                          style={{
                            transformOrigin: `${x}px 120px`,
                            transform: `translateX(${shift}px) scaleX(${scaleX})`,
                            transition: 'transform 0.75s cubic-bezier(0.625, 0.05, 0, 1)',
                          }}
                        >
                          <rect x={x} y="26" width={w} height="188" fill="rgba(228,70,32,0.07)" stroke="#000" strokeWidth="3" />
                        </g>
                      )
                    })}
                  </g>
                )}

                {(item.motion === 'swing' || item.motion === 'fixed') && (
                  <g>
                    <rect x="66" y="26" width="174" height="188" fill="#e9eef1" stroke="#000" strokeWidth="3" />
                    <g
                      style={{
                        transformOrigin: '414px 120px',
                        transform:
                          item.motion === 'swing' && actuated
                            ? 'perspective(600px) rotateY(-38deg)'
                            : 'perspective(600px) rotateY(0deg)',
                        transition: 'transform 0.7s cubic-bezier(0.625, 0.05, 0, 1)',
                      }}
                    >
                      <rect x="240" y="26" width="174" height="188" fill="rgba(228,70,32,0.08)" stroke="#000" strokeWidth="4" />
                      {item.motion === 'swing' && (
                        <polyline points="408,32 248,120 408,208" fill="none" stroke="#e44620" strokeWidth="1.5" strokeDasharray="5 4" />
                      )}
                    </g>
                  </g>
                )}
              </svg>
            </div>

            {/* Bottom Spec Matrix & Controls */}
            <div className="flex flex-wrap items-end justify-between gap-6 border-t border-black/15 pt-6">
              <div className="grid grid-cols-2 gap-x-8 gap-y-2">
                {item.specs.map((spec) => (
                  <div key={spec} className="flex items-center gap-2">
                    <IntersectionDot />
                    <span className="font-mono-tech text-xs uppercase tracking-wider text-black">
                      {spec}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous window system"
                  className="flex h-11 w-11 items-center justify-center border border-black/20 bg-white transition hover:bg-black hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next window system"
                  className="flex h-11 w-11 items-center justify-center border border-black/20 bg-white transition hover:bg-[#e44620] hover:border-[#e44620] hover:text-white"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
