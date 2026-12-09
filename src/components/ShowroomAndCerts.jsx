import { useState } from 'react'
import { ArrowRight, ExternalLink, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react'
import { getWhatsAppUrl } from '../data/a1Data'
import { useCms } from '../context/CmsContext'

export function ShowroomAndCerts({ onQuoteClick, onCertClick }) {
  const { cms, trackEvent } = useCms()
  const b = cms.business
  const [active, setActive] = useState('showroom')

  const phoneSummary = (b.phones || [])
    .map((p) => `${p.label}: ${p.display}`)
    .slice(0, 2)

  const cards = [
    {
      id: 'showroom',
      num: '01',
      pill: b.shortLocation,
      status: `Open ${b.hours}`,
      title: 'SHOWROOM & SUPPLY HUB',
      subtitle: `${b.addressLine1}, ${b.addressLine2}, ${b.cityPin}`,
      facts: [...phoneSummary, `Email: ${b.email}`],
      bg: '/assets/photos/hardware-lineup-banner.jpg',
      href: b.mapsUrl,
    },
    {
      id: 'credentials',
      num: '02',
      pill: `${b.isoStandard} · IEC EXPORT`,
      status: 'Verified Registration',
      title: 'ISO, TRADEMARK & EXPORT',
      subtitle: `M/S ${b.legalName} — Proprietor: ${b.proprietor}. Certified manufacturer, importer & exporter of uPVC profiles, ACP & hardware.`,
      facts: [
        `ISO 9001:2015 Cert: ${b.isoCertNo}`,
        `Trademark Reg No: ${b.trademarkNo}`,
        `IEC Import-Export: ${b.iecCode}`,
      ],
      bg: '/assets/certificates/iso-9001-2015-cert.jpg',
      isCert: true,
    },
  ]

  return (
    <section
      id="showroom"
      data-track-section="Showroom"
      className="relative bg-[#070707] py-16 sm:py-24 border-b border-[#1e1e1e] overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="text-center mb-12 sm:mb-16 space-y-2">
          <p className="micro-label text-[#c4c4c4]">Verified Showroom Address</p>
          <h2 className="font-anton text-[clamp(2.4rem,6.5vw,5.6rem)] leading-[0.88] text-[#ededed]">
            <span className="block">VISIT US IN</span>
            <span className="outline-sweep" data-text={b.shortLocation.toUpperCase()}>
              {b.shortLocation}
            </span>
          </h2>
          <p className="mx-auto max-w-lg pt-3 text-sm sm:text-base text-[#8a8a8a]">
            Factory-direct uPVC extrusions, ACP composite sheets, locking hardware, and CNC machines supplied from Main Road, Bariatu.
          </p>
        </div>

        <div className="hidden md:flex h-[480px] gap-4">
          {cards.map((card) => {
            const isActive = active === card.id
            return (
              <div
                key={card.id}
                onMouseEnter={() => setActive(card.id)}
                onClick={() => setActive(card.id)}
                className="relative rounded-[24px] overflow-hidden border border-[#1e1e1e] bg-[#0d0d0d] cursor-pointer transition-[flex-grow] duration-500 flex flex-col justify-between p-8"
                style={{
                  flexGrow: isActive ? 1.75 : 1,
                  flexBasis: 0,
                  transitionTimingFunction: 'cubic-bezier(0.76, 0, 0.18, 1)',
                }}
              >
                <img
                  src={card.bg}
                  alt={card.title}
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                    isActive
                      ? 'scale-100 opacity-35 grayscale-0'
                      : 'scale-105 opacity-15 grayscale'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-black/60" />

                <div className="relative z-10 flex items-center justify-between gap-4">
                  <span className="font-anton text-4xl text-white/90">{card.num}</span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#ededed] backdrop-blur-md">
                    {card.isCert ? (
                      <ShieldCheck className="h-3.5 w-3.5 text-[#7bc795]" />
                    ) : (
                      <MapPin className="h-3.5 w-3.5 text-[#7bc795]" />
                    )}
                    {card.pill}
                  </span>
                </div>

                <div className="relative z-10 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#7bc795]">
                    <span className="h-2 w-2 rounded-full status-dot-live" />
                    <span>{card.status}</span>
                  </div>
                  <h3 className="font-anton text-3xl lg:text-4xl leading-[0.94] text-white">
                    {card.title}
                  </h3>
                  {card.href ? (
                    <a
                      href={card.href}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => {
                        e.stopPropagation()
                        trackEvent('action', 'mapClicks')
                      }}
                      className="block text-sm text-[#f2f2f2]/85 max-w-lg leading-relaxed hover:text-white underline underline-offset-4"
                    >
                      {card.subtitle} (Open Google Maps ↗)
                    </a>
                  ) : (
                    <p className="text-sm text-[#f2f2f2]/80 max-w-lg leading-relaxed">
                      {card.subtitle}
                    </p>
                  )}

                  <div
                    className="grid transition-[grid-template-rows,opacity] duration-500"
                    style={{
                      gridTemplateRows: isActive ? '1fr' : '0fr',
                      opacity: isActive ? 1 : 0,
                    }}
                  >
                    <div className="overflow-hidden">
                      <ul className="mt-2 grid sm:grid-cols-3 gap-2 border-t border-white/15 pt-3 text-xs text-[#c4c4c4]">
                        {card.facts.map((f) => (
                          <li key={f} className="truncate font-semibold">
                            {f}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4 flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            card.isCert ? onCertClick?.() : onQuoteClick?.()
                          }}
                          className="btn-noir btn-noir-solid px-5 py-2.5 text-[11px]"
                        >
                          {card.isCert ? 'View Certificates' : 'Book Showroom Visit'}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                        {card.href && (
                          <>
                            <a
                              href={card.href}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => {
                                e.stopPropagation()
                                trackEvent('action', 'mapClicks')
                              }}
                              className="btn-noir btn-noir-ghost px-4 py-2.5 text-[11px]"
                            >
                              Google Maps
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                            <a
                              href={getWhatsAppUrl('visiting Bariatu Showroom', b)}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => {
                                e.stopPropagation()
                                trackEvent('action', 'whatsappClicks')
                              }}
                              className="btn-noir btn-noir-ghost px-4 py-2.5 text-[11px] border-[#7bc795]/45 text-[#7bc795]"
                            >
                              <MessageCircle className="h-3.5 w-3.5" />
                              WhatsApp
                            </a>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="md:hidden space-y-5">
          {cards.map((card) => (
            <div
              key={card.id}
              className="overflow-hidden rounded-[24px] border border-[#1e1e1e] bg-[#0d0d0d]"
            >
              <div className="relative h-[200px] bg-[#141414]">
                <img
                  src={card.bg}
                  alt={card.title}
                  loading="lazy"
                  className="h-full w-full object-cover opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-black/40 to-transparent" />
                <span className="absolute left-4 top-4 font-anton text-3xl text-white">
                  {card.num}
                </span>
                <span className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/70 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                  {card.pill}
                </span>
              </div>

              <div className="p-5 space-y-4">
                <div className="flex items-center gap-2 text-xs text-[#7bc795]">
                  <span className="h-2 w-2 rounded-full status-dot-live" />
                  <span>{card.status}</span>
                </div>
                <h3 className="font-anton text-3xl leading-[0.94] text-white">{card.title}</h3>
                {card.href ? (
                  <a
                    href={card.href}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => trackEvent('action', 'mapClicks')}
                    className="block text-sm text-[#c4c4c4] hover:text-white leading-relaxed underline underline-offset-4"
                  >
                    {card.subtitle} (Google Maps ↗)
                  </a>
                ) : (
                  <p className="text-sm text-[#8a8a8a] leading-relaxed">{card.subtitle}</p>
                )}
                <div className="space-y-1 text-xs text-[#c4c4c4] border-t border-[#1e1e1e] pt-3">
                  {card.facts.map((f) => (
                    <div key={f}>{f}</div>
                  ))}
                </div>
                <div className="space-y-2 pt-1">
                  <button
                    type="button"
                    onClick={() => (card.isCert ? onCertClick?.() : onQuoteClick?.())}
                    className="btn-noir btn-noir-solid w-full py-3 text-xs"
                  >
                    {card.isCert ? 'View Certificates' : 'Request Quote / Visit'}
                  </button>
                  {card.href && (
                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href={card.href}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => trackEvent('action', 'mapClicks')}
                        className="btn-noir btn-noir-ghost py-2.5 text-[11px]"
                      >
                        Directions
                      </a>
                      <a
                        href={`tel:${b.mobilePhone}`}
                        onClick={() => trackEvent('action', 'callClicks')}
                        className="btn-noir btn-noir-ghost py-2.5 text-[11px]"
                      >
                        <Phone className="h-3 w-3" />
                        Call
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
