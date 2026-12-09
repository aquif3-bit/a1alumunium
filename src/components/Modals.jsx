import { ShieldCheck, X } from 'lucide-react'
import { useCms } from '../context/CmsContext'

export function Modals({ mediaModal, certOpen, onCloseAll }) {
  const { cms } = useCms()
  const b = cms.business

  if (!mediaModal && !certOpen) return null

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onCloseAll}
    >
      {/* 1. Lightbox for Product Photographs & Welding Machine Video */}
      {mediaModal && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-3xl rounded-3xl border border-black/10 bg-white p-5 sm:p-6 shadow-2xl space-y-4 text-[#111111]"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.16em] text-[#e44620]">
                {mediaModal.tag}
              </span>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#111111] mt-0.5 truncate">
                {mediaModal.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={onCloseAll}
              aria-label="Close Preview"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/15 bg-[#f3f2ef] text-[#111111] hover:bg-[#111111] hover:text-white transition"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-[72vh] overflow-hidden rounded-2xl border border-black/10 bg-[#fafaf9] flex items-center justify-center">
            {mediaModal.type === 'video' && mediaModal.video ? (
              <video
                src={mediaModal.video}
                poster={mediaModal.poster}
                controls
                autoPlay
                playsInline
                className="max-h-[70vh] w-full object-contain bg-black"
              />
            ) : (
              <img
                src={mediaModal.poster}
                alt={mediaModal.title}
                className="max-h-[70vh] w-full object-contain"
              />
            )}
          </div>
        </div>
      )}

      {/* 2. Authentic Scanned Certificates Lightbox */}
      {certOpen && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-3xl border border-black/10 bg-white p-5 sm:p-8 shadow-2xl space-y-6 text-[#111111]"
        >
          <div className="flex items-center justify-between gap-4 border-b border-black/10 pb-4">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-6 w-6 text-[#16794c]" />
              <div>
                <h3 className="font-display text-2xl font-bold text-[#111111]">
                  Official Registrations &amp; Certifications
                </h3>
                <p className="text-xs text-[#5b5b58]">
                  M/S {b.legalName} · Founder: {b.founder?.name || b.proprietor}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onCloseAll}
              aria-label="Close Certificates"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-[#f3f2ef] text-[#111111] hover:bg-[#111111] hover:text-white transition"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                title: `${b.isoStandard} Quality System`,
                sub: `Cert No: ${b.isoCertNo}`,
                img: '/assets/certificates/iso-9001-2015-cert.jpg',
              },
              {
                title: `Registered Trademark ${b.brandName}`,
                sub: `Trade Mark No: ${b.trademarkNo}`,
                img: '/assets/certificates/trademark-cert.jpg',
              },
              {
                title: 'Importer-Exporter Code (IEC)',
                sub: `Govt of India · IEC ${b.iecCode}`,
                img: '/assets/certificates/iec-export-cert.jpg',
              },
            ].map((c) => (
              <div
                key={c.title}
                className="rounded-2xl border border-black/10 bg-[#fafaf9] p-3 space-y-2.5"
              >
                <div className="aspect-[3/4] overflow-hidden rounded-xl border border-black/10 bg-white">
                  <img
                    src={c.img}
                    alt={c.title}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#111111]">{c.title}</div>
                  <div className="text-[11px] font-semibold text-[#16794c] mt-0.5">{c.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
