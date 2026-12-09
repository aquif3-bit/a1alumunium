import { useState } from 'react'
import { ArrowUpRight, MessageCircle, ZoomIn } from 'lucide-react'
import { getWhatsAppUrl } from '../data/a1Data'
import { useCms } from '../context/CmsContext'

export function CatalogSection({ activeTab, onTabChange, highlightedCode, onOpenMedia, onQuoteItem }) {
  const { cms, trackEvent } = useCms()
  const tabs = cms.catalogTabs
  const b = cms.business
  const [localTab, setLocalTab] = useState(tabs[0]?.id || 'profiles')
  const activeId = tabs.some((t) => t.id === activeTab) ? activeTab : localTab
  const setActiveId = onTabChange ?? setLocalTab
  const current = tabs.find((t) => t.id === activeId) || tabs[0]

  const switchTab = (tab) => {
    setActiveId(tab.id)
    trackEvent('category', tab.label)
  }

  return (
    <section
      id="catalog"
      data-track-section="Catalog"
      className="relative section-wash py-16 sm:py-24 border-b border-[#1e1e1e] overflow-hidden"
    >
      <div aria-hidden="true" className="absolute inset-0 film-grain pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-[1140px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2.5">
            <p className="micro-label text-[#c4c4c4]">Product &amp; Rate Catalog</p>
            <h2 className="font-anton chrome-text text-[clamp(2.3rem,6vw,4.4rem)] leading-[0.94]">
              Specifications &amp; Rates
            </h2>
            <p className="text-sm sm:text-base text-[#8a8a8a] max-w-xl">
              {current?.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onQuoteItem?.(current?.label)}
            className="btn-noir btn-noir-solid px-5 py-3 text-xs self-start md:self-auto"
          >
            Request Price Sheet
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        {/* Desktop Pill Tabs */}
        <div className="hidden sm:flex flex-wrap items-center gap-2.5 mb-8">
          {tabs.map((tab) => {
            const active = tab.id === current?.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => switchTab(tab)}
                className={`rounded-full px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.14em] border transition ${
                  active
                    ? 'border-[#ededed] bg-[#ededed] text-[#050505]'
                    : 'border-[#1e1e1e] bg-[#0d0d0d] text-[#8a8a8a] hover:border-[#3a3a3a] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Mobile 2xN Hairline Divided Tab Grid */}
        <div className="sm:hidden grid grid-cols-2 border border-white/15 bg-[#141414] mb-7 divide-x divide-y divide-white/10 rounded overflow-hidden">
          {tabs.map((tab) => {
            const active = tab.id === current?.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => switchTab(tab)}
                className={`min-h-[52px] px-3 py-2 text-[11px] font-extrabold uppercase tracking-[0.12em] transition ${
                  active ? 'bg-[#ededed] text-[#050505]' : 'text-[#8a8a8a] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        <div className="divide-y divide-[#1e1e1e] border-y border-[#1e1e1e]">
          {current?.items?.map((item, idx) => {
            const isHighlighted = highlightedCode === item.code
            return (
              <div
                key={`${current.id}-${item.code}`}
                id={`catalog-item-${item.code}`}
                style={{ animationDelay: `${idx * 55}ms` }}
                className={`animate-row-in group flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-5 transition-all px-2 sm:px-3 ${
                  isHighlighted
                    ? 'bg-[#7bc795]/10 ring-1 ring-[#7bc795]/60 rounded'
                    : 'hover:bg-white/[0.02]'
                }`}
              >
                <div className="flex items-start sm:items-center gap-4 min-w-0">
                  <button
                    type="button"
                    onClick={() => {
                      trackEvent('product', item.name)
                      onOpenMedia?.({
                        type: 'image',
                        tag: item.code,
                        title: `${item.name} — ${item.spec}`,
                        poster: item.img,
                      })
                    }}
                    aria-label={`Inspect ${item.name}`}
                    className="relative h-16 w-20 sm:h-[72px] sm:w-24 shrink-0 overflow-hidden rounded border border-[#1e1e1e] bg-[#141414] group-hover:border-[#3a3a3a]"
                  >
                    <img
                      src={item.img}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute right-1 bottom-1 flex h-5 w-5 items-center justify-center rounded bg-black/70 text-white/80 opacity-0 group-hover:opacity-100 transition">
                      <ZoomIn className="h-3 w-3" />
                    </span>
                  </button>

                  <div className="min-w-0 space-y-1">
                    <div className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#8a8a8a]">
                      {item.code}
                    </div>
                    <h3 className="text-base sm:text-[17px] font-bold text-[#f2f2f2] leading-snug">
                      {item.name}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#8a8a8a] leading-relaxed">
                      {item.spec}
                    </p>
                  </div>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 shrink-0 pl-24 sm:pl-0">
                  <span className="font-anton text-xl sm:text-2xl tracking-wide tabular-nums text-[#ededed]">
                    {item.price}
                  </span>
                  <div className="flex items-center gap-3">
                    <a
                      href={getWhatsAppUrl(`${item.name} (${item.code})`, b)}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => {
                        trackEvent('action', 'whatsappClicks')
                        trackEvent('product', item.name)
                      }}
                      className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#7bc795] hover:underline underline-offset-4"
                    >
                      <MessageCircle className="h-3 w-3" />
                      WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        trackEvent('product', item.name)
                        onQuoteItem?.(item.name)
                      }}
                      className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#c4c4c4] hover:text-white underline underline-offset-4"
                    >
                      Quote →
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
