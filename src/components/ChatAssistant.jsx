import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Bot,
  ChevronDown,
  Download,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
  X,
} from 'lucide-react'
import { getWhatsAppUrl } from '../data/a1Data'
import { useCms } from '../context/CmsContext'

export function ChatAssistant({ onNavigate }) {
  const { cms, trackEvent } = useCms()
  const b = cms.business
  const categories = cms.categories || []
  const ai = cms.aiConfig

  const allProducts = useMemo(
    () =>
      categories.flatMap((cat) =>
        (cat.subCategories || []).flatMap((sub) =>
          (sub.items || []).map((item) => ({
            ...item,
            categoryId: cat.id,
            categoryLabel: cat.shortLabel || cat.label,
            subId: sub.id,
            subLabel: sub.label,
          }))
        )
      ),
    [categories]
  )

  const dynamicLinks = useMemo(() => {
    const base = [
      { phrase: 'Contact Us', target: { page: 'contact' } },
      { phrase: 'Products', target: { page: 'products' } },
      { phrase: b.shortLocation, target: { page: 'contact' } },
      { phrase: b.isoStandard, target: { openCert: true } },
    ]
    categories.forEach((cat) => {
      base.push({
        phrase: cat.shortLabel || cat.label,
        target: { page: 'products', categoryId: cat.id, subId: 'all' },
      })
      ;(cat.subCategories || []).forEach((sub) => {
        base.push({
          phrase: sub.label,
          target: { page: 'products', categoryId: cat.id, subId: sub.id },
        })
        ;(sub.items || []).forEach((item) => {
          if (item.name?.length > 4) {
            base.push({
              phrase: item.name,
              target: { page: 'products', categoryId: cat.id, subId: sub.id, itemCode: item.code },
            })
          }
        })
      })
    })
    return base.sort((a, b2) => b2.phrase.length - a.phrase.length)
  }, [categories, b.shortLocation, b.isoStandard])

  const renderLinkedText = (text) => {
    const uniquePhrases = Array.from(new Set(dynamicLinks.map((d) => d.phrase))).filter(Boolean)
    if (uniquePhrases.length === 0) return text
    const escaped = uniquePhrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    const regex = new RegExp(`(${escaped.join('|')})`, 'g')
    return String(text)
      .split(regex)
      .map((part, idx) => {
        const match = dynamicLinks.find((k) => k.phrase === part)
        if (!match) return <span key={idx}>{part}</span>
        return (
          <button
            key={idx}
            type="button"
            onClick={() => handleJump(match.target)}
            className="inline font-bold underline decoration-[#e44620] underline-offset-2 text-[#e44620] hover:text-[#111111] transition"
          >
            {part}
          </button>
        )
      })
  }

  const buildReply = (rawQuery) => {
    const q = rawQuery.toLowerCase().trim()

    const customMatch = (ai.customFaqs || []).find((rule) =>
      String(rule.keywords || '')
        .split(',')
        .map((k) => k.trim().toLowerCase())
        .some((k) => k && q.includes(k))
    )
    if (customMatch) {
      return {
        text: customMatch.answer,
        showSelector: true,
        whatsappTopic: customMatch.whatsappTopic || rawQuery,
        showCall: true,
      }
    }

    if (q.includes('catalog') || q.includes('pdf') || q.includes('brochure')) {
      return {
        text: `You can download our full 20-page A-1 Almino™ Product Catalog (PDF, 3.1 MB) right below, or browse every sub-category on the Products page.`,
        downloadPdf: true,
        pageTarget: { label: 'Open Products Page', page: 'products' },
        whatsappTopic: 'Full PDF Catalog & Wholesale Price List',
        showCall: true,
      }
    }

    // Specific product match
    const matchedProduct = allProducts.find(
      (p) =>
        q === p.name.toLowerCase() ||
        q.includes(p.code.toLowerCase().split(' ')[0]) ||
        p.name
          .toLowerCase()
          .split(' ')
          .filter((w) => w.length > 4)
          .every((w) => q.includes(w))
    )
    if (matchedProduct) {
      return {
        text: `${matchedProduct.name} (${matchedProduct.code})\n• ${matchedProduct.subLabel}\n• ${matchedProduct.spec}\n• Rate / Grade: ${matchedProduct.price}\n\nTap the photo to jump directly to this item on the Products page, or inquire via WhatsApp / Call:`,
        productCard: matchedProduct,
        pageTarget: {
          label: `Open in ${matchedProduct.categoryLabel}`,
          page: 'products',
          categoryId: matchedProduct.categoryId,
          subId: matchedProduct.subId,
          itemCode: matchedProduct.code,
        },
        whatsappTopic: `${matchedProduct.name} (${matchedProduct.code})`,
        showCall: true,
      }
    }

    // Category match (Profiles, Windows, Hardware, ACP, Machines + tracks upvc/aluminium/exterior/interior)
    const matTrack = q.includes('exterior')
      ? 'exterior'
      : q.includes('interior')
      ? 'interior'
      : q.includes('upvc')
      ? 'upvc'
      : q.includes('alu')
      ? 'aluminium'
      : 'all'
    const matchedCat = categories.find(
      (cat) =>
        q.includes(cat.id.toLowerCase()) ||
        q.includes((cat.shortLabel || cat.label).toLowerCase()) ||
        (cat.id === 'acp' && (q.includes('acp') || q.includes('55') || q.includes('cladding'))) ||
        (cat.id === 'machines' && (q.includes('machine') || q.includes('welder') || q.includes('tool'))) ||
        (cat.id === 'windows' && (q.includes('window') || q.includes('casement') || q.includes('patio'))) ||
        (cat.id === 'hardware' && (q.includes('hardware') || q.includes('lock') || q.includes('roller') || q.includes('silicone'))) ||
        (cat.id === 'profile' && (q.includes('profile') || q.includes('upvc') || q.includes('alu')))
    )
    if (matchedCat) {
      const targetSubs =
        matTrack !== 'all' && matchedCat.hasSplit !== false
          ? (matchedCat.subCategories || []).filter((s) => s.type === matTrack)
          : matchedCat.subCategories || []
      const subsToUse = targetSubs.length ? targetSubs : matchedCat.subCategories || []
      const catItems = subsToUse.flatMap((s) => s.items || [])
      return {
        text: `${matchedCat.label}${matTrack !== 'all' ? ` (${matTrack.toUpperCase()})` : ''}:\n${matchedCat.subtitle}\n\nSub-Categories:\n• ${subsToUse
          .map((s) => s.label)
          .join('\n• ')}\n\nTap any photo below or open this category directly:`,
        photos: catItems.slice(0, 5),
        pageTarget: {
          label: `Open ${matchedCat.shortLabel || matchedCat.label}${
            matTrack !== 'all' ? ` · ${matTrack.toUpperCase()}` : ''
          }`,
          page: 'products',
          categoryId: matchedCat.id,
          materialType: matchedCat.hasSplit !== false ? matTrack : 'all',
          subId: 'all',
        },
        showSelector: true,
        whatsappTopic: matchedCat.label,
        showCall: true,
      }
    }

    if (
      q.includes('address') ||
      q.includes('location') ||
      q.includes('bariatu') ||
      q.includes('ranchi') ||
      q.includes('map') ||
      q.includes('contact') ||
      q.includes('phone') ||
      q.includes('email')
    ) {
      return {
        text: `Visit our Bariatu Showroom:\n${b.addressLine1}, ${b.addressLine2}, ${b.cityPin}\n\n• Mobile / WhatsApp: ${b.mobilePhoneFormatted}\n• Office: ${b.officePhoneFormatted}\n• Email: ${b.email}\n• Hours: ${b.hours}`,
        pageTarget: { label: 'Open Contact Us Page', page: 'contact' },
        linkLabel: 'Open Google Maps ↗',
        href: b.mapsUrl,
        whatsappTopic: `visiting ${b.shortLocation} Showroom`,
        showCall: true,
      }
    }

    return {
      text: `Looking for uPVC or Aluminium systems? Pick a category or specific item below to view real photos & specs, download our Catalog PDF, or connect directly on WhatsApp:`,
      photos: allProducts.slice(0, 4),
      pageTarget: { label: 'Open Products Page', page: 'products' },
      showSelector: true,
      whatsappTopic: rawQuery,
      showCall: true,
    }
  }

  const [open, setOpen] = useState(false)
  const [scrolling, setScrolling] = useState(false)
  const [input, setInput] = useState('')
  const [selectedProductCode, setSelectedProductCode] = useState('')
  const [messages, setMessages] = useState(() => [
    {
      id: 'welcome',
      role: 'bot',
      text: ai.welcomeText,
      photos: allProducts.slice(0, 4),
      showSelector: true,
      whatsappTopic: 'uPVC, Aluminium, ACP cladding & hardware',
      showCall: true,
    },
  ])
  const scrollRef = useRef(null)

  useEffect(() => {
    let idleTimer
    const onScroll = () => {
      setScrolling(true)
      clearTimeout(idleTimer)
      idleTimer = setTimeout(() => setScrolling(false), 450)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      clearTimeout(idleTimer)
    }
  }, [])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, open])

  const toggleOpen = () => {
    setOpen((prev) => {
      const next = !prev
      if (next) trackEvent('action', 'chatOpens')
      return next
    })
  }

  const sendMessage = (textToSend) => {
    const clean = textToSend.trim()
    if (!clean) return
    trackEvent('action', 'chatMessages', { query: clean })
    const userMsg = { id: `u-${Date.now()}`, role: 'user', text: clean }
    const reply = buildReply(clean)
    const botMsg = { id: `b-${Date.now() + 1}`, role: 'bot', ...reply }
    setMessages((prev) => [...prev, userMsg, botMsg])
    setInput('')
  }

  const handleJump = (target) => {
    onNavigate?.(target)
    if (window.innerWidth < 640) {
      setOpen(false)
    }
  }

  const handleProductPick = (productName) => {
    if (!productName) return
    setSelectedProductCode('')
    sendMessage(productName)
  }

  return (
    <>
      {/* 4-BUTTON BOTTOM BAR: WhatsApp · Call · Location · Ask AI (Responsive Mobile & Desktop) */}
      <div
        className={`fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-2 right-2 sm:left-auto sm:bottom-5 sm:right-5 z-40 flex items-center justify-between sm:justify-end gap-1 sm:gap-2 transition-all duration-300 ${
          scrolling && !open
            ? 'opacity-0 translate-y-4 pointer-events-none'
            : 'opacity-95 hover:opacity-100 translate-y-0'
        }`}
      >
        {/* 1. WhatsApp */}
        <a
          href={getWhatsAppUrl('uPVC, Aluminium & ACP products', b)}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackEvent('action', 'whatsappClicks')}
          aria-label="WhatsApp A-One Aluminium"
          className="inline-flex h-9 sm:h-10 shrink-0 items-center justify-center gap-1 sm:gap-1.5 rounded-full bg-[#16794c]/90 px-2.5 sm:px-3.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wide sm:tracking-wider text-white whitespace-nowrap shadow-lg backdrop-blur-md transition hover:scale-105 hover:bg-[#16794c]"
        >
          <MessageCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
          <span>WhatsApp</span>
        </a>

        {/* 2. Call */}
        <a
          href={`tel:${b.mobilePhone}`}
          onClick={() => trackEvent('action', 'callClicks')}
          aria-label="Call A-One Aluminium"
          className="inline-flex h-9 sm:h-10 shrink-0 items-center justify-center gap-1 sm:gap-1.5 rounded-full bg-[#111111]/90 px-2.5 sm:px-3.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wide sm:tracking-wider text-white whitespace-nowrap shadow-lg backdrop-blur-md transition hover:scale-105 hover:bg-[#111111]"
        >
          <Phone className="h-3.5 w-3.5 shrink-0" />
          <span>Call</span>
        </a>

        {/* 3. Location */}
        <a
          href={b.mapsUrl}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackEvent('action', 'mapClicks')}
          aria-label="Location — Open Google Maps"
          className="inline-flex h-9 sm:h-10 shrink-0 items-center justify-center gap-1 sm:gap-1.5 rounded-full border border-black/15 bg-white/95 px-2.5 sm:px-3.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wide sm:tracking-wider text-[#111111] whitespace-nowrap shadow-lg backdrop-blur-md transition hover:scale-105 hover:border-[#e44620] hover:text-[#e44620]"
        >
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#e44620]" />
          <span>Location</span>
        </a>

        {/* 4. Ask AI */}
        <button
          type="button"
          onClick={toggleOpen}
          aria-label={open ? 'Close Ask AI' : 'Open Ask AI'}
          className="inline-flex h-9 sm:h-10 shrink-0 items-center justify-center gap-1 sm:gap-1.5 rounded-full bg-[#e44620]/95 px-2.5 sm:px-3.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wide sm:tracking-wider text-white whitespace-nowrap shadow-lg backdrop-blur-md transition hover:scale-105 hover:bg-[#e44620]"
        >
          {open ? <X className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" /> : <Bot className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />}
          <span>{open ? 'Close' : 'Ask AI'}</span>
        </button>
      </div>

      {/* Compact Responsive Light-Theme A1 AI Assistant Drawer */}
      {open && (
        <div
          role="dialog"
          aria-label={`${ai.botName} Assistant`}
          className="fixed bottom-[62px] right-3 sm:bottom-[72px] sm:right-5 z-50 w-[min(350px,calc(100vw-24px))] sm:w-[395px] h-[min(440px,58svh)] sm:h-[min(545px,74vh)] rounded-3xl border border-black/15 bg-white text-[#111111] shadow-[0_24px_70px_rgba(0,0,0,0.22)] overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-black/10 bg-[#f3f2ef] px-4 py-3 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white p-1 border border-black/10">
                <img
                  src="/assets/brand/a1-almino-logo.png"
                  alt={ai.botName}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#111111]">
                  <span>{ai.botName}</span>
                  <Sparkles className="h-3.5 w-3.5 text-[#e44620]" />
                </div>
                <div className="text-[10px] text-[#5b5b58] truncate">{ai.subtitle}</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Minimize Ask AI"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white text-[#111111] hover:bg-[#111111] hover:text-white transition"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages Stream */}
          <div
            ref={scrollRef}
            className="flex-1 min-h-0 overflow-y-auto px-3.5 py-3 space-y-3 text-xs leading-relaxed bg-[#fafaf9]"
          >
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[94%] rounded-2xl px-3.5 py-2.5 whitespace-pre-line ${
                    m.role === 'user'
                      ? 'bg-[#111111] text-white font-semibold'
                      : 'border border-black/10 bg-white text-[#111111] shadow-2xs'
                  }`}
                >
                  {m.role === 'user' ? m.text : renderLinkedText(m.text)}
                </div>

                {m.productCard && (
                  <button
                    type="button"
                    onClick={() =>
                      handleJump({
                        page: 'products',
                        categoryId: m.productCard.categoryId,
                        subId: m.productCard.subId,
                        itemCode: m.productCard.code,
                      })
                    }
                    className="mt-2 w-[94%] rounded-2xl border border-black/10 bg-white p-2.5 space-y-2 text-left hover:border-[#e44620] transition shadow-2xs"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-black/5 bg-[#f3f2ef]">
                      <img
                        src={m.productCard.img}
                        alt={m.productCard.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-[#e44620]">
                          {m.productCard.code} · {m.productCard.price}
                        </div>
                        <div className="text-xs font-bold text-[#111111] mt-0.5 truncate">
                          {m.productCard.name}
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#e44620] shrink-0" />
                    </div>
                  </button>
                )}

                {m.photos && m.photos.length > 0 && (
                  <div className="mt-2 w-[96%] flex gap-2 overflow-x-auto no-scrollbar pb-1">
                    {m.photos.map((p) => (
                      <button
                        key={`${p.code}-${p.name}`}
                        type="button"
                        onClick={() =>
                          handleJump({
                            page: 'products',
                            categoryId: p.categoryId,
                            subId: p.subId,
                            itemCode: p.code,
                          })
                        }
                        className="group w-[114px] shrink-0 rounded-xl border border-black/10 bg-white overflow-hidden text-left hover:border-[#e44620] transition shadow-2xs"
                      >
                        <div className="h-[68px] w-full overflow-hidden bg-[#f3f2ef]">
                          <img
                            src={p.img}
                            alt={p.name}
                            className="h-full w-full object-cover group-hover:scale-105 transition-transform"
                          />
                        </div>
                        <div className="p-1.5">
                          <div className="text-[9px] font-bold uppercase text-[#e44620] truncate">
                            {p.price}
                          </div>
                          <div className="text-[10px] font-bold text-[#111111] truncate">
                            {p.name}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {m.showSelector && (
                  <div className="mt-2 w-[96%] rounded-2xl border border-black/10 bg-white p-2.5 space-y-2 shadow-2xs">
                    <div className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#5b5b58]">
                      Browse Categories &amp; Sub-Categories:
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {categories.map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => {
                            sendMessage(cat.shortLabel || cat.label)
                            onNavigate?.({ page: 'products', categoryId: cat.id, subId: 'all' })
                          }}
                          className="rounded-lg border border-black/10 bg-[#f3f2ef] px-2.5 py-1.5 text-left text-[10px] font-bold uppercase tracking-wider text-[#111111] hover:bg-[#111111] hover:text-white transition truncate"
                        >
                          {cat.shortLabel || cat.label} ↗
                        </button>
                      ))}
                    </div>

                    <div className="relative">
                      <select
                        aria-label="Select product from dropdown"
                        value={selectedProductCode}
                        onChange={(e) => handleProductPick(e.target.value)}
                        className="w-full appearance-none rounded-lg border border-black/15 bg-[#fafaf9] px-2.5 py-1.5 pr-7 text-[11px] font-semibold text-[#111111] focus:border-[#e44620] focus:outline-none"
                      >
                        <option value="">▾ Select specific product to view photo...</option>
                        {categories.map((cat) =>
                          (cat.subCategories || []).map((sub) => (
                            <optgroup key={sub.id} label={`${cat.shortLabel || cat.label} › ${sub.label}`}>
                              {(sub.items || []).map((item) => (
                                <option key={item.code} value={item.name}>
                                  {item.name} ({item.price})
                                </option>
                              ))}
                            </optgroup>
                          ))
                        )}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#5b5b58]" />
                    </div>
                  </div>
                )}

                {m.downloadPdf && (
                  <a
                    href={b.catalogPdfUrl || '/catalog/A1-Almino-Catalog.pdf'}
                    download="A1-Almino-Catalog.pdf"
                    onClick={() => trackEvent('action', 'catalogDownloads')}
                    className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-[#e44620] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white"
                  >
                    <Download className="h-3 w-3" />
                    Download Catalog PDF
                  </a>
                )}

                {m.href && (
                  <a
                    href={m.href}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => trackEvent('action', 'mapClicks')}
                    className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-bold text-[#e44620] hover:underline underline-offset-4"
                  >
                    {m.linkLabel}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}

                {(m.pageTarget || m.whatsappTopic || m.showCall) && (
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    {m.pageTarget && (
                      <button
                        type="button"
                        onClick={() => handleJump(m.pageTarget)}
                        className="inline-flex items-center gap-1 rounded-full bg-[#111111] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white hover:bg-[#e44620] transition"
                      >
                        {m.pageTarget.label}
                        <ArrowUpRight className="h-3 w-3" />
                      </button>
                    )}
                    {m.whatsappTopic && (
                      <a
                        href={getWhatsAppUrl(m.whatsappTopic, b)}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => trackEvent('action', 'whatsappClicks')}
                        className="inline-flex items-center gap-1 rounded-full bg-[#16794c]/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#16794c] hover:bg-[#16794c] hover:text-white transition"
                      >
                        <MessageCircle className="h-3 w-3" />
                        WhatsApp ↗
                      </a>
                    )}
                    {m.showCall && (
                      <a
                        href={`tel:${b.mobilePhone}`}
                        onClick={() => trackEvent('action', 'callClicks')}
                        className="inline-flex items-center gap-1 rounded-full border border-black/15 bg-white px-2.5 py-1 text-[10px] font-bold text-[#111111]"
                      >
                        <Phone className="h-3 w-3" />
                        {b.mobilePhoneFormatted}
                      </a>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Quick Chips */}
          <div className="border-t border-black/10 bg-white px-3 py-1.5 flex gap-1.5 overflow-x-auto no-scrollbar shrink-0">
            {(ai.quickChips || []).map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => sendMessage(chip)}
                className="shrink-0 rounded-full border border-black/10 bg-[#f3f2ef] px-2.5 py-1 text-[10px] font-bold text-[#111111] hover:border-[#e44620] transition"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              sendMessage(input)
            }}
            className="flex items-center gap-2 border-t border-black/10 bg-white px-3 py-2 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Ask ${ai.botName} about uPVC, ACP, prices...`}
              className="flex-1 min-w-0 bg-transparent px-2 py-1 text-xs text-[#111111] placeholder:text-[#5b5b58] focus:outline-none"
            />
            <button
              type="submit"
              aria-label={`Send to ${ai.botName}`}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e44620] text-white hover:bg-[#c83916] transition"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  )
}
