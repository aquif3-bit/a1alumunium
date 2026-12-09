import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { AnimateCharsButton, IntersectionDot } from './MotionPrimitives'

const DECK_CARDS = [
  { label: '01 · ANODIZED MATTE BLACK CORNER SLIDER', tone: 'from-stone-900 to-black' },
  { label: '02 · GOLDEN OAK WOODGRAIN uPVC CASEMENT', tone: 'from-amber-950 to-stone-950' },
  { label: '03 · ACOUSTIC DOUBLE-HEIGHT CURTAIN WALL', tone: 'from-slate-900 to-black' },
  { label: '04 · FLUSH-THRESHOLD BI-FOLD TERRACE', tone: 'from-neutral-800 to-stone-950' },
  { label: '05 · TILT & TURN HIGH-RISE BEDROOM UNIT', tone: 'from-zinc-900 to-black' },
]

export function CardDeckSection({ onBookClick }) {
  const [active, setActive] = useState(2)

  const prev = () => setActive((i) => (i - 1 + DECK_CARDS.length) % DECK_CARDS.length)
  const next = () => setActive((i) => (i + 1) % DECK_CARDS.length)

  return (
    <section className="bg-white text-black py-24 px-6 matrix-grid-light border-b border-black/20 overflow-hidden">
      <div className="mx-auto max-w-[1400px] grid gap-14 lg:grid-cols-12 items-center">
        {/* Left Copy */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center gap-2.5">
            <IntersectionDot />
            <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#968d88]">
              Bespoke Finishes &amp; Portfolio
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-normal tracking-tight leading-[1.08]">
            Every finish tailored to your elevation.
          </h2>
          <p className="text-base text-[#968d88] leading-relaxed max-w-md">
            Once you share your project photographs, this interactive 5-card fanned deck showcases your real completed villas, penthouses, and commercial facades.
          </p>
          <div className="pt-2">
            <AnimateCharsButton
              label="Request Sample Kit"
              variant="dark"
              icon="nesw"
              onClick={onBookClick}
            />
          </div>
        </div>

        {/* Right Fanned 5-Card Deck */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div className="relative h-[340px] sm:h-[380px] w-full max-w-[540px]">
            {DECK_CARDS.map((card, idx) => {
              let offset = idx - active
              if (offset > 2) offset -= DECK_CARDS.length
              if (offset < -2) offset += DECK_CARDS.length

              const abs = Math.abs(offset)
              const zIndex = 5 - abs
              const scale = abs === 0 ? 1 : abs === 1 ? 0.9 : 0.8
              const translateX = offset * 24
              const opacity = abs === 0 ? 1 : abs === 1 ? 0.92 : 0.72

              return (
                <button
                  key={card.label}
                  type="button"
                  onClick={() => setActive(idx)}
                  className={`absolute left-1/2 top-1/2 w-[250px] sm:w-[300px] h-[310px] sm:h-[340px] bg-gradient-to-br ${card.tone} text-white border border-white/20 p-6 flex flex-col justify-between text-left shadow-2xl transition-all duration-500`}
                  style={{
                    zIndex,
                    opacity,
                    transform: `translate(calc(-50% + ${translateX}%), -50%) scale(${scale})`,
                    transitionTimingFunction: 'cubic-bezier(0.625, 0.05, 0, 1)',
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#e44620]">
                      Photo Slot {idx + 1}
                    </span>
                    <span className="h-2 w-2 bg-[#e44620]" />
                  </div>
                  {/* Stylized Architectural Window Frame */}
                  <div className="my-auto border-2 border-white/25 h-36 w-full grid grid-cols-2 p-2 gap-2">
                    <div className="border border-white/15 bg-white/5" />
                    <div className="border border-white/15 bg-white/[0.02]" />
                  </div>
                  <div className="font-mono-tech text-[11px] uppercase tracking-wider text-white/80">
                    {card.label}
                  </div>
                </button>
              )
            })}
          </div>

          {/* Caption + Prev/Next */}
          <div className="mt-6 flex w-full max-w-[540px] items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <IntersectionDot />
              <span className="font-mono-tech text-xs uppercase tracking-wider text-black/75">
                {DECK_CARDS[active].label}
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous card"
                className="flex h-10 w-10 items-center justify-center border border-black/20 bg-white transition hover:bg-black hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next card"
                className="flex h-10 w-10 items-center justify-center border border-black/20 bg-white transition hover:bg-[#e44620] hover:border-[#e44620] hover:text-white"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
