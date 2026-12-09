const PARTNERS = [
  'QUALICOAT CLASS 2',
  'CE EN-14351 CERTIFIED',
  'ROTO GERMAN HARDWARE',
  'SAINT-GOBAIN LOW-E',
  'ASTM E283 WEATHER TESTED',
  'ISO 9001:2015',
  '6063-T6 EXTRUDED ALLOY',
  'LEAD-FREE uPVC COMPOUND',
]

export function LogoMarquee() {
  return (
    <section className="bg-white text-black py-16 overflow-hidden border-b border-black/20">
      <div className="mx-auto max-w-6xl px-6 mb-10 flex items-center justify-between">
        <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#968d88]">
          Certified Materials &amp; Hardware Partners
        </span>
        <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-black/45">
          Tested To International Standards
        </span>
      </div>

      <div className="marquee-wrapper w-[110vw] -ml-[5vw] overflow-hidden">
        <div className="animate-marquee items-center">
          {[...PARTNERS, ...PARTNERS].map((name, i) => (
            <div
              key={`${name}-${i}`}
              className="mx-3 flex items-center gap-3 border border-black/15 bg-[#f5f5f5] px-7 py-4 shrink-0"
            >
              <span className="h-2 w-2 bg-[#e44620]" />
              <span className="font-mono-tech text-xs uppercase tracking-[0.14em] text-black font-medium whitespace-nowrap">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
