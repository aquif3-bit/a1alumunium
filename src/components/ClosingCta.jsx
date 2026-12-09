import { ArrowUpRight, MapPin, MessageCircle, Phone } from 'lucide-react'
import { getWhatsAppUrl } from '../data/a1Data'
import { useCms } from '../context/CmsContext'

export function ClosingCta({ onQuoteClick }) {
  const { cms, trackEvent } = useCms()
  const b = cms.business

  return (
    <section
      id="contact"
      data-track-section="Contact CTA"
      className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden bg-black border-b border-[#1e1e1e]"
    >
      <img
        src="/assets/acp/acp-3d-copper-star.jpg"
        alt="A-1 Almino Architectural ACP Surface"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(5,5,5,0.65) 0%, #050505 78%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-3xl text-center space-y-5">
        <p className="micro-label text-[#c4c4c4]">{b.legalName}</p>
        <h2 className="font-anton chrome-hero text-[clamp(2.6rem,6.5vw,5.4rem)] leading-[0.9]">
          BUILT STRONG. SEALED FOR DECADES.
        </h2>
        <p className="mx-auto max-w-xl text-sm sm:text-base text-[#f2f2f2]/80 leading-relaxed">
          Visit{' '}
          <a
            href={b.mapsUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackEvent('action', 'mapClicks')}
            className="inline-flex items-center gap-1 text-white underline underline-offset-4 hover:text-[#7bc795]"
          >
            <MapPin className="h-3.5 w-3.5 inline" />
            {b.addressLine1}, {b.cityPin}
          </a>{' '}
          or send your drawing / BOQ for wholesale uPVC profiles, exterior ACP panels, hardware locks, and machinery.
        </p>

        <div className="flex flex-wrap justify-center gap-3 pt-3">
          <button
            type="button"
            onClick={() => onQuoteClick?.()}
            className="btn-noir btn-noir-solid px-7 py-3.5 text-xs sm:text-[13px] w-full sm:w-auto"
          >
            Request Estimate
            <ArrowUpRight className="h-4 w-4" />
          </button>
          <a
            href={getWhatsAppUrl('uPVC, ACP panels, hardware and machines', b)}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackEvent('action', 'whatsappClicks')}
            className="btn-noir btn-noir-ghost px-7 py-3.5 text-xs sm:text-[13px] w-full sm:w-auto border-[#7bc795]/45 text-[#7bc795]"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Us
          </a>
          <a
            href={`tel:${b.mobilePhone}`}
            onClick={() => trackEvent('action', 'callClicks')}
            className="btn-noir btn-noir-ghost px-7 py-3.5 text-xs sm:text-[13px] w-full sm:w-auto"
          >
            <Phone className="h-3.5 w-3.5" />
            Call {b.mobilePhoneFormatted}
          </a>
        </div>
      </div>
    </section>
  )
}
