import { useState } from 'react'
import { IntersectionDot } from './MotionPrimitives'

export function HeroSplit() {
  const [hovered, setHovered] = useState(null)
  const [aluPos, setAluPos] = useState({ x: 50, y: 50, active: false })
  const [upvcPos, setUpvcPos] = useState({ x: 50, y: 50, active: false })

  const handleMove = (e, setter) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setter({ x, y, active: true })
  }

  return (
    <section
      id="top"
      className="relative flex min-h-[680px] lg:h-[100dvh] flex-col lg:flex-row overflow-hidden border-b border-black/20"
    >
      {/* LEFT PANEL: ARCHITECTURAL ALUMINIUM */}
      <div
        onMouseEnter={() => setHovered('alu')}
        onMouseLeave={() => {
          setHovered(null)
          setAluPos((p) => ({ ...p, active: false }))
        }}
        onMouseMove={(e) => handleMove(e, setAluPos)}
        className="relative flex-1 min-h-[380px] bg-[#0b0b0b] text-white overflow-hidden transition-[flex] duration-500 cursor-crosshair border-b lg:border-b-0 lg:border-r border-white/15"
        style={{
          flex: hovered === 'alu' ? 1.32 : hovered === 'upvc' ? 0.72 : 1,
          transitionTimingFunction: 'cubic-bezier(0.625, 0.05, 0, 1)',
        }}
      >
        {/* Architectural Window Elevation Backdrop */}
        <svg
          viewBox="0 0 800 800"
          className="absolute inset-0 h-full w-full object-cover opacity-80 pointer-events-none"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="aluSky" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1f2933" />
              <stop offset="50%" stopColor="#0f1419" />
              <stop offset="100%" stopColor="#070707" />
            </linearGradient>
          </defs>
          <rect width="800" height="800" fill="url(#aluSky)" />
          {/* Tall ultra-slim 22mm mullions */}
          <rect x="110" y="90" width="580" height="540" fill="none" stroke="#2d2d2d" strokeWidth="8" />
          <line x1="303" y1="90" x2="303" y2="630" stroke="#3a3a3a" strokeWidth="5" />
          <line x1="496" y1="90" x2="496" y2="630" stroke="#3a3a3a" strokeWidth="5" />
          <line x1="110" y1="450" x2="690" y2="450" stroke="#2d2d2d" strokeWidth="4" />
          {/* Subtle glass reflection */}
          <polygon points="140,110 260,110 180,610 120,610" fill="white" fillOpacity="0.03" />
          <polygon points="340,110 430,110 350,610 310,610" fill="white" fillOpacity="0.025" />
        </svg>

        {/* Cursor X-Ray Blueprint Reveal Layer */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            opacity: aluPos.active ? 1 : 0.22,
            WebkitMaskImage: `radial-gradient(circle ${aluPos.active ? '170px' : '110px'} at ${aluPos.x}% ${aluPos.y}%, #000 45%, transparent 100%)`,
            maskImage: `radial-gradient(circle ${aluPos.active ? '170px' : '110px'} at ${aluPos.x}% ${aluPos.y}%, #000 45%, transparent 100%)`,
          }}
        >
          <div className="h-full w-full bg-[#120d0c] matrix-grid-dark-bright flex items-center justify-center">
            <svg viewBox="0 0 800 800" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
              {/* Technical CAD X-ray lines */}
              <rect x="110" y="90" width="580" height="540" fill="none" stroke="#e44620" strokeWidth="2" strokeDasharray="8 5" />
              <line x1="303" y1="90" x2="303" y2="630" stroke="#e44620" strokeWidth="2" />
              <line x1="496" y1="90" x2="496" y2="630" stroke="#e44620" strokeWidth="2" />
              <circle cx="303" cy="280" r="34" fill="none" stroke="#e44620" strokeWidth="1.5" />
              <text x="348" y="275" fill="#e44620" fontSize="14" fontFamily="IBM Plex Mono">
                22MM SIGHTLINE · PA66 THERMAL BREAK
              </text>
              <text x="348" y="298" fill="#ffffff" fontSize="12" fontFamily="IBM Plex Mono" opacity="0.8">
                6063-T6 EXTRUDED ALLOY · 38 dB
              </text>
            </svg>
          </div>
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 flex h-full flex-col justify-end p-7 pt-24 sm:p-11 sm:pt-24 lg:p-14">
          <div className="space-y-4 max-w-lg">
            <div className="inline-flex items-center gap-2 border border-[#e44620] bg-black/80 px-3.5 py-1.5 bevel-badge">
              <IntersectionDot />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-white">
                Architectural Aluminium
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl xl:text-[62px] font-medium tracking-tight leading-[1.02]">
              Ultra-slim frames. Panoramic glass.
            </h1>
            <p className="text-sm sm:text-base text-white/65 max-w-md">
              Hover to X-ray our thermally broken 22mm anodized aluminium systems built for spans up to 3.4 meters.
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL: PRECISION uPVC */}
      <div
        onMouseEnter={() => setHovered('upvc')}
        onMouseLeave={() => {
          setHovered(null)
          setUpvcPos((p) => ({ ...p, active: false }))
        }}
        onMouseMove={(e) => handleMove(e, setUpvcPos)}
        className="relative flex-1 min-h-[380px] bg-[#f5f5f5] text-black overflow-hidden transition-[flex] duration-500 cursor-crosshair"
        style={{
          flex: hovered === 'upvc' ? 1.32 : hovered === 'alu' ? 0.72 : 1,
          transitionTimingFunction: 'cubic-bezier(0.625, 0.05, 0, 1)',
        }}
      >
        {/* Architectural uPVC Elevation Backdrop */}
        <svg
          viewBox="0 0 800 800"
          className="absolute inset-0 h-full w-full object-cover pointer-events-none"
          preserveAspectRatio="xMidYMid slice"
        >
          <rect width="800" height="800" fill="#f5f5f5" />
          {/* 40px subtle blueprint grid */}
          <path d="M0 160 H800 M0 320 H800 M0 480 H800 M200 0 V800 M400 0 V800 M600 0 V800" stroke="#000" strokeOpacity="0.06" strokeWidth="1" />
          {/* Multi-chamber Tilt & Turn frame */}
          <rect x="140" y="95" width="520" height="520" fill="#ffffff" stroke="#d4d1cd" strokeWidth="18" />
          <line x1="400" y1="95" x2="400" y2="615" stroke="#dedbd7" strokeWidth="14" />
          <rect x="415" y="110" width="230" height="490" fill="#e9eef0" fillOpacity="0.6" stroke="#c8c5c0" strokeWidth="4" />
          <rect x="155" y="110" width="230" height="490" fill="#eef2f3" fillOpacity="0.7" stroke="#c8c5c0" strokeWidth="4" />
        </svg>

        {/* Cursor X-Ray Multi-Chamber Cutaway Layer */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            opacity: upvcPos.active ? 1 : 0.22,
            WebkitMaskImage: `radial-gradient(circle ${upvcPos.active ? '170px' : '110px'} at ${upvcPos.x}% ${upvcPos.y}%, #000 45%, transparent 100%)`,
            maskImage: `radial-gradient(circle ${upvcPos.active ? '170px' : '110px'} at ${upvcPos.x}% ${upvcPos.y}%, #000 45%, transparent 100%)`,
          }}
        >
          <div className="h-full w-full bg-[#fff5f2] matrix-grid-light">
            <svg viewBox="0 0 800 800" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
              <rect x="140" y="95" width="520" height="520" fill="none" stroke="#e44620" strokeWidth="3" strokeDasharray="6 4" />
              <line x1="400" y1="95" x2="400" y2="615" stroke="#e44620" strokeWidth="2.5" />
              {/* Tilt-turn dotted hinge triangle */}
              <polyline points="415,600 530,115 645,600" fill="none" stroke="#e44620" strokeWidth="1.8" strokeDasharray="5 4" />
              <circle cx="400" cy="340" r="34" fill="none" stroke="#e44620" strokeWidth="1.5" />
              <text x="165" y="335" fill="#e44620" fontSize="14" fontFamily="IBM Plex Mono">
                5-CHAMBER uPVC · TRIPLE EPDM SEAL
              </text>
              <text x="165" y="358" fill="#000000" fontSize="12" fontFamily="IBM Plex Mono" opacity="0.75">
                44 dB ACOUSTIC · U-VALUE 0.9 W/m²K
              </text>
            </svg>
          </div>
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 flex h-full flex-col justify-end p-7 pt-24 sm:p-11 sm:pt-24 lg:p-14">
          <div className="space-y-4 max-w-lg">
            <div className="inline-flex items-center gap-2 border border-[#e44620] bg-white px-3.5 py-1.5 bevel-badge">
              <IntersectionDot />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-black">
                Precision uPVC
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl xl:text-[62px] font-medium tracking-tight leading-[1.02]">
              Whisper quiet. Weather sealed.
            </h2>
            <p className="text-sm sm:text-base text-black/65 max-w-md">
              Hover to inspect our steel-reinforced multi-chamber uPVC profiles engineered for tropical heat and urban noise.
            </p>
          </div>
        </div>
      </div>

      {/* Scroll Hint Pill */}
      <div className="pointer-events-none hidden lg:flex absolute bottom-6 left-1/2 z-20 -translate-x-1/2 items-center gap-2 bg-black px-3.5 py-1.5 text-white border border-white/15">
        <IntersectionDot />
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em]">
          Scroll to Explore
        </span>
      </div>
    </section>
  )
}
