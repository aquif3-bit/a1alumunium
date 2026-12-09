import { useState } from 'react'
import { Minus, Phone, Plus } from 'lucide-react'
import { useCms } from '../context/CmsContext'

export function FaqSection() {
  const { cms, trackEvent } = useCms()
  const b = cms.business
  const FAQS = cms.faqs
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <section
      id="faq"
      data-track-section="FAQ"
      className="relative section-spotlight py-16 sm:py-24 border-b border-[#1e1e1e] overflow-hidden"
    >
      <div className="mx-auto max-w-[1140px] px-5 sm:px-8 lg:px-12">
        <div className="text-center mb-12 space-y-3">
          <p className="micro-label text-[#c4c4c4]">Trade &amp; Buyer Info</p>
          <h2 className="font-anton text-[clamp(2.5rem,6.4vw,5.4rem)] leading-[0.88] text-[#ededed]">
            <span className="block">BEFORE YOU</span>
            <span className="outline-sweep" data-text="ORDER">
              ORDER
            </span>
          </h2>
          <p className="mx-auto max-w-md pt-2 text-sm text-[#8a8a8a]">
            Common questions from Ranchi architects, window fabricators, and homeowners ordering uPVC profiles, ACP panels, or hardware.
          </p>
        </div>

        {/* Single Centered 760px Dark Gradient Card */}
        <div
          className="mx-auto max-w-[760px] rounded-[14px] border border-white/10 divide-y divide-[#1e1e1e] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)] overflow-hidden"
          style={{
            background: 'linear-gradient(160deg, #1a1a1a 0%, #101010 100%)',
          }}
        >
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx
            return (
              <div key={item.q} className="px-5 sm:px-8 py-5">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="text-sm sm:text-base font-bold text-[#f2f2f2]">
                    {item.q}
                  </span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center text-[#c4c4c4]">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pt-3 text-sm text-[#8a8a8a] leading-relaxed">{item.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom Still Have a Question Quick-Call Strip */}
        <div className="mt-10 text-center space-y-3">
          <div className="text-lg font-bold text-[#ededed]">Still have a question?</div>
          <p className="text-xs sm:text-sm text-[#8a8a8a]">
            Call our desk directly — {b.hours}
          </p>
          <div className="flex flex-wrap justify-center gap-2.5 pt-1">
            {(b.phones || [{ label: 'Direct', raw: b.mobilePhone, display: b.mobilePhoneFormatted }]).map(
              (ph, idx) => (
                <a
                  key={idx}
                  href={`tel:${ph.raw}`}
                  onClick={() => trackEvent('action', 'callClicks')}
                  className="btn-noir btn-noir-ghost px-4 py-2 text-xs"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {ph.label}: {ph.display}
                </a>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
