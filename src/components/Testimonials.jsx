import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { IntersectionDot } from './MotionPrimitives'

const QUOTES = [
  {
    quote:
      'The 22mm slimline sliding doors vanished into our limestone walls. Even right next to a busy avenue, the living room feels completely silent.',
    author: 'Aarav Mehta',
    role: 'Principal Architect · Studio Linear',
    project: 'Villa Residence · 42 Openings',
  },
  {
    quote:
      'Switching to their multi-chamber uPVC tilt-and-turn windows dropped our indoor afternoon temperatures noticeably and solved monsoon seepage permanently.',
    author: 'Priya Nair',
    role: 'Homeowner · Coastal Villa',
    project: 'Custom Duplex · 28 Openings',
  },
  {
    quote:
      'Every frame arrived laser-tagged by floor and room, with zero site delays. Their thermal break hardware feels rock-solid on every turn.',
    author: 'Vikram Kapoor',
    role: 'Director · Skyline Projects',
    project: 'Boutique Commercial · 110 Openings',
  },
]

export function Testimonials() {
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const t = setInterval(() => {
      setIdx((prev) => (prev + 1) % QUOTES.length)
    }, 9000)
    return () => clearInterval(t)
  }, [])

  const q = QUOTES[idx]
  const prev = () => setIdx((i) => (i - 1 + QUOTES.length) % QUOTES.length)
  const next = () => setIdx((i) => (i + 1) % QUOTES.length)

  return (
    <section className="relative bg-white text-black pt-20 pb-0 px-6">
      <div className="mx-auto max-w-[1400px] border border-black/20 grid lg:grid-cols-12">
        {/* Left Quote Panel */}
        <div className="lg:col-span-7 p-8 sm:p-14 flex flex-col justify-between min-h-[420px] border-b lg:border-b-0 lg:border-r border-black/20">
          <div className="space-y-6">
            <div className="flex items-center gap-2.5">
              <IntersectionDot />
              <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#968d88]">
                Client Stories · {String(idx + 1).padStart(2, '0')} / {String(QUOTES.length).padStart(2, '0')}
              </span>
            </div>

            <blockquote key={idx} className="overflow-hidden">
              <p className="font-display text-2xl sm:text-3xl lg:text-[34px] font-normal tracking-tight leading-[1.2] animate-[fadeUp_0.5s_cubic-bezier(0.625,0.05,0,1)]">
                “{q.quote}”
              </p>
            </blockquote>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-6 pt-10">
            <div>
              <div className="font-display text-lg font-medium">{q.author}</div>
              <div className="font-mono-tech text-xs uppercase tracking-wider text-[#968d88] mt-1">
                {q.role} · {q.project}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="flex h-11 w-11 items-center justify-center border border-black/20 transition hover:bg-black hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="flex h-11 w-11 items-center justify-center border border-black/20 transition hover:bg-[#e44620] hover:border-[#e44620] hover:text-white"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Architectural Photo Placeholder */}
        <div className="lg:col-span-5 bg-[#151515] text-white min-h-[320px] p-8 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-stone-800/40 via-stone-900 to-black" />
          <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full opacity-35" preserveAspectRatio="xMidYMid slice">
            <rect x="40" y="30" width="320" height="340" fill="none" stroke="#ffffff" strokeWidth="2" />
            <line x1="200" y1="30" x2="200" y2="370" stroke="#ffffff" strokeWidth="2" />
            <line x1="40" y1="250" x2="360" y2="250" stroke="#ffffff" strokeWidth="2" />
          </svg>
          <div className="relative z-10 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#e44620]">
            Project Photo Slot
          </div>
          <div className="relative z-10">
            <div className="font-display text-xl">{q.project}</div>
            <div className="text-xs text-white/60 mt-1">
              Your finished site photograph goes here
            </div>
          </div>
        </div>
      </div>

      {/* Signature 50% Chamfered Step into #f5f5f5 */}
      <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 -mx-6">
        <div className="bg-white h-12" />
        <div className="bg-[#f5f5f5] h-12 bevel-top-left" />
      </div>
    </section>
  )
}
