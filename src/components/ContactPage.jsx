import { useState } from 'react'
import { CheckCircle2, Clock, Download, ExternalLink, Mail, MapPin, Phone, Send } from 'lucide-react'
import { useCms } from '../context/CmsContext'

export function ContactPage() {
  const { cms, trackEvent } = useCms()
  const b = cms.business
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [interest, setInterest] = useState('uPVC Profiles & Hardware')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  const buildMailtoHref = () => {
    const subject = `Website Inquiry: ${interest} — ${name}`
    const body = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${senderEmail || 'Not provided'}`,
      `Category: ${interest}`,
      '',
      'Message / Requirements:',
      message,
      '',
      `Sent from A-One Aluminium & Fabrication website (${b.shortLocation})`,
    ].join('\n')
    return `mailto:${b.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    trackEvent('action', 'quoteSubmits')
    setSent(true)
    const mailUrl = buildMailtoHref()
    window.location.href = mailUrl
  }

  return (
    <div data-track-section="Contact Page" className="bg-[#fafaf9] text-[#111111] pb-20 sm:pb-24">
      {/* Header */}
      <section className="border-b border-black/10 bg-white grid-dots-light">
        <div className="mx-auto max-w-[1240px] px-3.5 sm:px-8 py-5 sm:py-14 flex flex-col lg:flex-row lg:items-end justify-between gap-3.5 sm:gap-6">
          <div className="space-y-1.5 sm:space-y-2.5">
            <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#e44620]">
              Direct Showroom &amp; Email Desk
            </span>
            <h1 className="font-display text-2xl sm:text-5xl font-bold text-[#111111] leading-tight">
              Contact Us
            </h1>
            <p className="max-w-xl text-xs sm:text-base text-[#5b5b58] leading-snug sm:leading-relaxed">
              Send your inquiry directly to <strong>{b.email}</strong> or visit our showroom in Bariatu, Ranchi.
            </p>
          </div>

          <a
            href={b.catalogPdfUrl || '/catalog/A1-Almino-Catalog.pdf'}
            download="A1-Almino-Catalog.pdf"
            onClick={() => trackEvent('action', 'catalogDownloads')}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#e44620] px-4 sm:px-6 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-bold uppercase tracking-[0.08em] sm:tracking-[0.12em] text-white whitespace-nowrap shadow-sm hover:bg-[#c83916] transition self-start lg:self-auto"
          >
            <Download className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            <span>Download Catalog PDF</span>
          </a>
        </div>
      </section>

      <div className="mx-auto max-w-[1240px] px-3.5 sm:px-8 pt-5 sm:pt-8 grid gap-4 sm:gap-8 lg:grid-cols-12 items-start">
        {/* Left: Direct Email Contact Form */}
        <div className="lg:col-span-7 rounded-2xl sm:rounded-3xl border border-black/10 bg-white p-4 sm:p-9 shadow-xs space-y-4 sm:space-y-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#111111]">
              Send Us an Email Inquiry
            </h2>
            <p className="text-xs sm:text-sm text-[#5b5b58] mt-1">
              Your details and product requirement go straight to{' '}
              <span className="font-semibold text-[#111111]">{b.email}</span>.
            </p>
          </div>

          {sent ? (
            <div className="rounded-2xl border border-[#16794c]/30 bg-[#16794c]/5 p-6 space-y-4">
              <div className="flex items-center gap-2.5 text-[#16794c]">
                <CheckCircle2 className="h-6 w-6" />
                <h3 className="font-display text-xl font-bold">Email Ready to Send!</h3>
              </div>
              <p className="text-xs sm:text-sm text-[#5b5b58] leading-relaxed">
                Your email app should now open addressed to <strong>{b.email}</strong> with your complete inquiry. If your device didn’t open an email app automatically, click below or send via WhatsApp:
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={buildMailtoHref()}
                  className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Open Email App
                </a>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="inline-flex items-center gap-2 rounded-full border border-black/15 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#111111]"
                >
                  Send Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#5b5b58]">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name or business"
                    className="w-full rounded-xl border border-black/15 bg-[#fafaf9] px-4 py-3 text-sm text-[#111111] focus:border-[#e44620] focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#5b5b58]">
                    Phone / Mobile *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98..."
                    className="w-full rounded-xl border border-black/15 bg-[#fafaf9] px-4 py-3 text-sm text-[#111111] focus:border-[#e44620] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#5b5b58]">
                    Your Email
                  </label>
                  <input
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-black/15 bg-[#fafaf9] px-4 py-3 text-sm text-[#111111] focus:border-[#e44620] focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#5b5b58]">
                    Product Interest
                  </label>
                  <select
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full rounded-xl border border-black/15 bg-[#fafaf9] px-4 py-3 text-sm text-[#111111] focus:border-[#e44620] focus:outline-none"
                  >
                    <option>uPVC Profiles &amp; GI Steel</option>
                    <option>Aluminium Systems &amp; ACP Cladding (Starting ₹55/sq.ft)</option>
                    <option>Hardware, Velfit Latches, Rollers &amp; Silicone</option>
                    <option>uPVC Corner Welding Machines &amp; Tools</option>
                    <option>Complete Dealership / Site Estimate</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-[#5b5b58]">
                  Message / Requirement Details *
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share quantities, ACP square feet, profile codes (60XK / TL112K), or delivery city..."
                  className="w-full rounded-xl border border-black/15 bg-[#fafaf9] px-4 py-3 text-sm text-[#111111] focus:border-[#e44620] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111111] py-4 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-[#e44620] transition"
              >
                <Send className="h-4 w-4" />
                <span>Send Message to {b.email}</span>
              </button>
            </form>
          )}
        </div>

        {/* Right: Showroom Location + Google Maps Card + Phones */}
        <div className="lg:col-span-5 space-y-4 sm:space-y-5">
          <div className="rounded-2xl sm:rounded-3xl border border-black/10 bg-white p-4 sm:p-8 shadow-xs space-y-3.5 sm:space-y-5">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#111111]">
              Visit Our Ranchi Showroom
            </h2>

            <div className="space-y-4 text-sm">
              <a
                href={b.mapsUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackEvent('action', 'mapClicks')}
                className="flex items-start gap-3 rounded-2xl border border-black/10 bg-[#fafaf9] p-4 hover:border-[#e44620] transition group"
              >
                <MapPin className="h-5 w-5 text-[#e44620] shrink-0 mt-0.5" />
                <div className="flex-1">
                  <div className="font-bold text-[#111111] flex items-center justify-between gap-2">
                    <span>{b.legalName}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#5b5b58] group-hover:text-[#e44620]" />
                  </div>
                  <p className="text-xs text-[#5b5b58] mt-1 leading-relaxed">
                    {b.addressLine1}, {b.addressLine2}, {b.cityPin}
                  </p>
                  <span className="inline-block mt-1.5 text-[11px] font-bold uppercase tracking-wider text-[#e44620] underline underline-offset-4">
                    Open in Google Maps ↗
                  </span>
                </div>
              </a>

              <div className="space-y-2.5">
                {(b.phones || [{ label: 'Direct', raw: b.mobilePhone, display: b.mobilePhoneFormatted }]).map(
                  (ph, idx) => (
                    <a
                      key={idx}
                      href={`tel:${ph.raw}`}
                      onClick={() => trackEvent('action', 'callClicks')}
                      className="flex items-center justify-between rounded-xl border border-black/10 bg-[#fafaf9] px-4 py-3 hover:border-[#111111] transition"
                    >
                      <span className="flex items-center gap-2.5">
                        <Phone className="h-4 w-4 text-[#16794c]" />
                        <span className="font-bold text-[#111111]">{ph.display}</span>
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#5b5b58]">
                        {ph.label}
                      </span>
                    </a>
                  )
                )}

                <a
                  href={`mailto:${b.email}`}
                  className="flex items-center justify-between rounded-xl border border-black/10 bg-[#fafaf9] px-4 py-3 hover:border-[#111111] transition"
                >
                  <span className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 text-[#e44620]" />
                    <span className="font-bold text-[#111111]">{b.email}</span>
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#5b5b58]">
                    Email
                  </span>
                </a>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#5b5b58] pt-1">
                <Clock className="h-4 w-4 text-[#16794c]" />
                <span>{b.hours}</span>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-black/10 bg-white shadow-xs h-56">
            <iframe
              title="A-One Aluminium Bariatu Ranchi Location"
              src="https://maps.google.com/maps?q=Bariatu%20Road%20Ranchi%20834009&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="h-full w-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
