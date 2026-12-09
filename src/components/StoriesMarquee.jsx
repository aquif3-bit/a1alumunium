import { IntersectionDot } from './MotionPrimitives'

const CARDS = [
  {
    type: 'photo',
    tag: 'VILLA FACADE',
    title: 'Corner-Free Glass Slider',
    subtitle: 'Photo Slot · Floor-to-Ceiling Aluminium',
    height: 'h-[360px]',
  },
  {
    type: 'editorial',
    tag: 'ACOUSTIC LAB',
    title: '44 dB city-noise drop measured across highway-facing apartments.',
    cta: 'Read Spec Brief',
    height: 'h-[300px]',
  },
  {
    type: 'red',
    tag: 'THERMAL GAIN',
    title: '31% lower summer cooling demand with Low-E double glazing.',
    stat: 'U 0.9 W/m²K',
    height: 'h-[340px]',
  },
  {
    type: 'photo',
    tag: 'COASTAL HOME',
    title: 'Marine-Grade Anodized Frames',
    subtitle: 'Photo Slot · Salt-Spray Resistant Finish',
    height: 'h-[330px]',
  },
  {
    type: 'editorial',
    tag: 'ENGINEERING',
    title: 'Concealed drainage channels keep monsoon storms strictly outside.',
    cta: 'Explore Sealing',
    height: 'h-[290px]',
  },
]

export function StoriesMarquee() {
  return (
    <section id="projects" className="bg-white text-black py-24 overflow-hidden border-b border-black/20">
      <div className="mx-auto max-w-[1400px] px-6 mb-12 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <IntersectionDot />
            <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#968d88]">
              Installations &amp; Performance Stories
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-medium tracking-tight">
            Framing Modern Architecture
          </h2>
        </div>
        <span className="font-mono-tech text-xs uppercase tracking-[0.14em] text-black/50">
          Hover any card to pause stream
        </span>
      </div>

      <div className="marquee-wrapper w-full overflow-hidden">
        <div className="animate-marquee-slow items-end px-3">
          {[...CARDS, ...CARDS].map((card, idx) => {
            if (card.type === 'red') {
              return (
                <div
                  key={`${card.title}-${idx}`}
                  className={`mx-3 w-[300px] sm:w-[340px] ${card.height} bg-[#e44620] text-white p-7 flex flex-col justify-between shrink-0`}
                >
                  <div className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-white/85">
                    {card.tag}
                  </div>
                  <div className="space-y-4">
                    <div className="font-display text-4xl font-semibold tracking-tight">{card.stat}</div>
                    <p className="text-sm text-white/90 leading-relaxed">{card.title}</p>
                  </div>
                </div>
              )
            }

            if (card.type === 'editorial') {
              return (
                <div
                  key={`${card.title}-${idx}`}
                  className={`mx-3 w-[300px] sm:w-[340px] ${card.height} border border-black/20 bg-white p-7 flex flex-col justify-between shrink-0`}
                >
                  <div className="flex items-center gap-2">
                    <IntersectionDot />
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#968d88]">
                      {card.tag}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl leading-snug">{card.title}</h3>
                  <span className="font-mono-tech text-xs uppercase tracking-wider underline underline-offset-4">
                    {card.cta}
                  </span>
                </div>
              )
            }

            return (
              <div
                key={`${card.title}-${idx}`}
                className={`mx-3 w-[300px] sm:w-[360px] ${card.height} bg-[#141414] text-white p-7 flex flex-col justify-between relative overflow-hidden shrink-0 bevel-top-left`}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-stone-800/40" />
                <div className="relative z-10 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#e44620]">
                  {card.tag}
                </div>
                <div className="relative z-10">
                  <h3 className="font-display text-2xl">{card.title}</h3>
                  <p className="font-mono-tech text-[11px] text-white/60 mt-1.5">{card.subtitle}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
