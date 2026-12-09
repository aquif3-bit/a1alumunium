import { useState } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { useCms } from '../context/CmsContext'

export function ReviewsSection() {
  const { cms } = useCms()
  const REVIEWS = cms.reviews
  const [idx, setIdx] = useState(0)
  const item = REVIEWS[idx % REVIEWS.length] || REVIEWS[0]

  const prev = () => setIdx((i) => (i - 1 + REVIEWS.length) % REVIEWS.length)
  const next = () => setIdx((i) => (i + 1) % REVIEWS.length)

  return (
    <section data-track-section="Reviews" className="relative section-wash py-16 sm:py-24 border-b border-[#1e1e1e] overflow-hidden">
      <div aria-hidden="true" className="film-grain absolute inset-0 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-[1140px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div className="space-y-2.5">
            <p className="micro-label text-[#c4c4c4]">Trusted By Ranchi Fabricators &amp; Builders</p>
            <h2 className="font-anton chrome-text text-[clamp(2.2rem,5.5vw,4.2rem)] leading-[0.94]">
              Trade &amp; Client Feedback
            </h2>
          </div>

          <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-black/50 px-4 py-2 backdrop-blur-md">
            <span className="font-anton text-xl text-white">ISO</span>
            <div className="flex text-[#e6e6e6]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" />
              ))}
            </div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#8a8a8a]">
              9001:2015 Supply
            </span>
          </div>
        </div>

        {/* Review Card pairing square photo + quoted endorsement */}
        <div className="rounded-xl border border-[#1e1e1e] bg-[#0d0d0d] overflow-hidden grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-4 aspect-[4/3] md:aspect-auto bg-[#141414] overflow-hidden border-b md:border-b-0 md:border-r border-[#1e1e1e]">
            <img
              src={item.img}
              alt={item.author}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="md:col-span-8 min-w-0 p-6 sm:p-10 flex flex-col justify-between gap-8">
            <blockquote className="text-lg sm:text-2xl font-medium leading-[1.45] text-[#f2f2f2]">
              “{item.quote}”
            </blockquote>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#1e1e1e] pt-5">
              <div>
                <div className="font-bold text-white">{item.author}</div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#8a8a8a] mt-0.5">
                  {item.role} · {item.rating}
                </div>
              </div>

              <div className="flex items-center gap-2">
                {REVIEWS.map((_, rIdx) => (
                  <button
                    key={rIdx}
                    type="button"
                    aria-label={`View review ${rIdx + 1}`}
                    onClick={() => setIdx(rIdx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === rIdx ? 'w-6 bg-[#ededed]' : 'w-2 bg-white/25 hover:bg-white/50'
                    }`}
                  />
                ))}
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous review"
                  className="ml-2 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:border-white/55 transition"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next review"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:border-white/55 transition"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
