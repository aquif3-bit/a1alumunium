import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { IntersectionDot } from './MotionPrimitives'

const TABS = [
  {
    id: 'measure',
    title: '3D Laser Site Survey',
    desc: 'We scan every structural masonry opening with millimeter precision to account for wind load, sill slope, and floor finish levels before cutting a single profile.',
    badge: 'TOLERANCE ±0.5 MM',
    diagram: 'survey',
  },
  {
    id: 'acoustic',
    title: 'Acoustic & Heat Engineering',
    desc: 'Custom glass combinations—from 24mm double-glazed Low-E to 38mm laminated acoustic units—cut urban traffic noise by up to 44 dB and slash HVAC energy bills.',
    badge: 'UP TO 44 dB REDUCTION',
    diagram: 'acoustic',
  },
  {
    id: 'finish',
    title: 'Anodized & Woodgrain Finishes',
    desc: 'Choose matte architectural charcoal, brushed bronze, dual-color inside/outside finishes, or UV-stabilized uPVC foils guaranteed never to peel or fade.',
    badge: '25+ ARCHITECTURAL FINISHES',
    diagram: 'finish',
  },
  {
    id: 'install',
    title: 'White-Glove Clean Installation',
    desc: 'Certified installation crews use perimeter weather-sealing membranes, stainless fasteners, and clean finish trimming with zero mess left behind.',
    badge: '48-HOUR SITE TURNAROUND',
    diagram: 'install',
  },
]

export function ProcessTabs() {
  const [active, setActive] = useState(0)
  const current = TABS[active]

  return (
    <section id="capabilities" className="bg-white text-black py-24 px-6 border-b border-black/20">
      <div className="mx-auto max-w-[1400px] grid gap-12 lg:grid-cols-12 items-start">
        {/* Left 9fr column -> 5 cols */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center gap-2.5">
            <IntersectionDot />
            <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#968d88]">
              End-to-End Capabilities
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-normal tracking-tight">
            Built for architects who obsess over the millimeter.
          </h2>

          <div className="divide-y divide-black/20 border-y border-black/20">
            {TABS.map((tab, idx) => {
              const isOpen = active === idx
              return (
                <div key={tab.id} className="py-5">
                  <button
                    type="button"
                    onClick={() => setActive(idx)}
                    className="flex w-full items-center justify-between gap-4 text-left group"
                  >
                    <span
                      className={`font-display text-xl transition-colors ${
                        isOpen ? 'text-black font-medium' : 'text-black/65 group-hover:text-black'
                      }`}
                    >
                      {tab.title}
                    </span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center transition-colors ${
                        isOpen ? 'bg-[#e44620] text-white' : 'bg-black/5 text-black group-hover:bg-black group-hover:text-white'
                      }`}
                    >
                      {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isOpen ? 'max-h-40 pt-3 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="text-sm text-black/65 leading-relaxed">{tab.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Right 13fr column -> 7 cols with .bevel-top-left */}
        <div className="lg:col-span-7">
          <div className="bevel-top-left relative bg-[#111] text-white min-h-[430px] sm:min-h-[500px] p-8 sm:p-12 flex flex-col justify-between overflow-hidden">
            <div className="absolute inset-0 matrix-grid-dark opacity-70 pointer-events-none" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#e44620]">
                {current.badge}
              </span>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-white/45">
                Photo Slot Ready · {String(active + 1).padStart(2, '0')} / 04
              </span>
            </div>

            {/* Interactive SVG Engineering Preview */}
            <div className="relative z-10 my-8 flex items-center justify-center">
              <svg viewBox="0 0 520 260" className="w-full max-w-[480px] h-auto">
                <rect x="30" y="20" width="460" height="220" fill="#181818" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
                {active === 0 && (
                  <g>
                    <rect x="90" y="45" width="340" height="170" fill="none" stroke="#ffffff" strokeWidth="3" />
                    <line x1="90" y1="130" x2="430" y2="130" stroke="#e44620" strokeWidth="1.5" strokeDasharray="6 4" />
                    <line x1="260" y1="45" x2="260" y2="215" stroke="#e44620" strokeWidth="1.5" strokeDasharray="6 4" />
                    <circle cx="260" cy="130" r="18" fill="none" stroke="#e44620" strokeWidth="1.5" />
                    <text x="192" y="38" fill="#ffffff" fontSize="11" fontFamily="IBM Plex Mono">WIDTH 2400.0 MM</text>
                  </g>
                )}
                {active === 1 && (
                  <g>
                    {[0, 1, 2].map((i) => (
                      <rect
                        key={i}
                        x={130 + i * 75}
                        y="55"
                        width="32"
                        height="150"
                        fill={i === 1 ? 'rgba(228,70,32,0.18)' : 'rgba(255,255,255,0.08)'}
                        stroke={i === 1 ? '#e44620' : '#ffffff'}
                        strokeWidth="1.8"
                      />
                    ))}
                    <path d="M55 110 Q78 130 55 150 M75 98 Q105 130 75 162" fill="none" stroke="#e44620" strokeWidth="2" />
                    <line x1="365" y1="130" x2="445" y2="130" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="3 3" />
                    <text x="368" y="120" fill="#ffffff" fontSize="11" fontFamily="IBM Plex Mono">QUIET ZONE</text>
                  </g>
                )}
                {active === 2 && (
                  <g>
                    {['#1c1c1c', '#3b332b', '#8d867e', '#e8e5df', '#e44620'].map((c, i) => (
                      <rect
                        key={c}
                        x={80 + i * 74}
                        y="55"
                        width="58"
                        height="150"
                        fill={c}
                        stroke="rgba(255,255,255,0.35)"
                        strokeWidth="1"
                      />
                    ))}
                    <text x="80" y="228" fill="rgba(255,255,255,0.7)" fontSize="11" fontFamily="IBM Plex Mono">
                      MATTE CHARCOAL · BRONZE · ANODIZED SILVER · PURE WHITE · CUSTOM RAL
                    </text>
                  </g>
                )}
                {active === 3 && (
                  <g>
                    <rect x="110" y="50" width="300" height="160" fill="none" stroke="#ffffff" strokeWidth="6" />
                    <rect x="118" y="58" width="284" height="144" fill="none" stroke="#e44620" strokeWidth="2" strokeDasharray="8 4" />
                    <circle cx="110" cy="50" r="5" fill="#e44620" />
                    <circle cx="410" cy="50" r="5" fill="#e44620" />
                    <circle cx="110" cy="210" r="5" fill="#e44620" />
                    <circle cx="410" cy="210" r="5" fill="#e44620" />
                    <text x="160" y="135" fill="#ffffff" fontSize="12" fontFamily="IBM Plex Mono">TRIPLE EPDM PERIMETER SEAL</text>
                  </g>
                )}
              </svg>
            </div>

            <div className="relative z-10 flex flex-wrap items-end justify-between gap-4 border-t border-white/15 pt-5">
              <div>
                <div className="font-display text-2xl">{current.title}</div>
                <div className="text-xs text-white/55 mt-1">
                  Replace this architectural diagram with your real workshop or installation photo.
                </div>
              </div>
              <span className="h-3 w-3 bg-[#e44620]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
