import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import {
  BUSINESS,
  FAQS,
  MOVING_GALLERY_PHOTOS,
  PRODUCT_CATEGORIES,
} from '../data/a1Data'

const CMS_STORAGE_KEY = 'a1_almino_cms_v10'
const CMS_SCHEMA_VERSION = 10
const ANALYTICS_STORAGE_KEY = 'a1_almino_analytics_v1'

export const DEFAULT_AI_CONFIG = {
  botName: 'A1 AI',
  subtitle: 'Instant Help · Click any link to view on site',
  welcomeText:
    'Namaste! I am A1 AI for A-One Aluminium & Fabrication (Bariatu, Ranchi).\n\nExplore our 5 categories: Profiles, Windows, Hardware (UPVC & Aluminium), ACP (Exterior & Interior), and Machines & Tools — or ask about ACP starting ₹55/sq.ft rates, showroom map, or PDF download:',
  quickChips: [
    'Profiles (UPVC & Aluminium)',
    'Windows & Patio Doors',
    'Hardware, Locks & Silicone',
    'ACP Exterior Starting ₹55/sq.ft',
    'ACP Interior Marble & 3D',
    'Machines & Tools',
    'Bariatu Address & Map',
    'Download Catalog PDF',
  ],
  customFaqs: [
    {
      id: 'ai-pay',
      keywords: 'pay, payment, upi, neft, rtgs, gst, bill, bank, order, buy, moq, deliver',
      answer:
        'Orders & Payments at Bariatu, Ranchi:\n• Both retail showroom purchases & wholesale fabricator bulk orders welcome.\n• Accepted: Showroom GST Billing, UPI, NEFT / RTGS.\n• Send your inquiry on WhatsApp or use the Contact Us email form for proforma estimates.',
      whatsappTopic: 'Order, Payment & Proforma Invoice Inquiry',
    },
  ],
}

export function createDefaultCms() {
  return {
    schemaVersion: CMS_SCHEMA_VERSION,
    business: BUSINESS,
    categories: PRODUCT_CATEGORIES,
    movingGallery: MOVING_GALLERY_PHOTOS,
    faqs: FAQS,
    aiConfig: DEFAULT_AI_CONFIG,
  }
}

const CmsContext = createContext(null)

function getVisitorId() {
  try {
    let id = localStorage.getItem('a1_visitor_id')
    if (!id) {
      id = `v-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
      localStorage.setItem('a1_visitor_id', id)
    }
    return id
  } catch {
    return 'v-anon'
  }
}

function getDeviceType() {
  if (typeof window === 'undefined') return 'desktop'
  return window.innerWidth < 768 ? 'mobile' : 'desktop'
}

function updateLocalAnalytics(evt) {
  try {
    const raw = localStorage.getItem(ANALYTICS_STORAGE_KEY)
    const db = raw
      ? JSON.parse(raw)
      : {
          totalVisits: 0,
          uniqueVisitors: [],
          devices: { mobile: 0, desktop: 0 },
          dailyVisits: {},
          sections: {},
          categories: {},
          products: {},
          actions: {
            whatsappClicks: 0,
            chatOpens: 0,
            chatMessages: 0,
            quoteOpens: 0,
            quoteSubmits: 0,
            callClicks: 0,
            mapClicks: 0,
            catalogDownloads: 0,
          },
          chatQueries: {},
          recentEvents: [],
        }
    const today = new Date().toISOString().slice(0, 10)
    if (evt.type === 'visit') {
      db.totalVisits = (db.totalVisits || 0) + 1
      db.dailyVisits[today] = (db.dailyVisits[today] || 0) + 1
      if (evt.visitorId && !db.uniqueVisitors.includes(evt.visitorId)) {
        db.uniqueVisitors.push(evt.visitorId)
      }
      db.devices[evt.device === 'mobile' ? 'mobile' : 'desktop'] += 1
    } else if (evt.type === 'section' && evt.target) {
      db.sections[evt.target] = (db.sections[evt.target] || 0) + 1
    } else if (evt.type === 'category' && evt.target) {
      db.categories[evt.target] = (db.categories[evt.target] || 0) + 1
    } else if (evt.type === 'product' && evt.target) {
      db.products[evt.target] = (db.products[evt.target] || 0) + 1
    } else if (evt.type === 'action' && evt.target) {
      db.actions[evt.target] = (db.actions[evt.target] || 0) + 1
      if (evt.query) {
        const key = String(evt.query).slice(0, 80)
        db.chatQueries[key] = (db.chatQueries[key] || 0) + 1
      }
    }
    if (evt.type !== 'section') {
      db.recentEvents.unshift({
        type: evt.type,
        target: evt.target || evt.query || '',
        device: evt.device || 'desktop',
        at: new Date().toISOString(),
      })
      db.recentEvents = db.recentEvents.slice(0, 40)
    }
    localStorage.setItem(ANALYTICS_STORAGE_KEY, JSON.stringify(db))
  } catch {
    // ignore storage quota errors
  }
}

export async function compressImageToDataUrl(blobOrFile, maxDim = 1280, quality = 0.84) {
  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = reject
    reader.readAsDataURL(blobOrFile)
  })

  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => {
      let { width, height } = img
      if (width <= maxDim && height <= maxDim && String(dataUrl).length < 450000) {
        resolve(dataUrl)
        return
      }
      if (width > height && width > maxDim) {
        height = Math.round((height * maxDim) / width)
        width = maxDim
      } else if (height > maxDim) {
        width = Math.round((width * maxDim) / height)
        height = maxDim
      }
      const canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = height
      const ctx = canvas.getContext('2d')
      ctx.drawImage(img, 0, 0, width, height)
      resolve(canvas.toDataURL('image/jpeg', quality))
    }
    img.onerror = () => resolve(dataUrl)
    img.src = dataUrl
  })
}

export function CmsProvider({ children }) {
  const [cms, setCms] = useState(() => {
    try {
      const cached = localStorage.getItem(CMS_STORAGE_KEY)
      if (cached) {
        const parsed = JSON.parse(cached)
        if (parsed?.schemaVersion === CMS_SCHEMA_VERSION && parsed?.categories?.length) {
          return { ...createDefaultCms(), ...parsed }
        }
      }
    } catch {
      // ignore
    }
    return createDefaultCms()
  })

  useEffect(() => {
    let cancelled = false
    const isLocalHost =
      typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
    if (!isLocalHost) return

    async function hydrate() {
      try {
        const res = await fetch('/api/cms')
        const ct = res.headers.get('content-type') || ''
        if (res.ok && ct.includes('application/json')) {
          const json = await res.json()
          if (!cancelled && json?.data?.schemaVersion === CMS_SCHEMA_VERSION && json?.data?.categories?.length) {
            const merged = { ...createDefaultCms(), ...json.data }
            setCms(merged)
            localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(merged))
          }
        }
      } catch {
        // use local defaults cleanly
      }
    }
    hydrate()
    return () => {
      cancelled = true
    }
  }, [])

  const trackEvent = useCallback((type, target = '', extra = {}) => {
    const evt = {
      type,
      target,
      visitorId: getVisitorId(),
      device: getDeviceType(),
      ...extra,
    }
    updateLocalAnalytics(evt)
    const isLocalHost =
      typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
    if (!isLocalHost) return
    fetch('/api/analytics/event', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(evt),
      keepalive: true,
    }).catch(() => {})
  }, [])

  const saveCms = useCallback(async (nextState, adminToken) => {
    const merged = { ...createDefaultCms(), ...nextState, schemaVersion: CMS_SCHEMA_VERSION }
    setCms(merged)
    localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(merged))
    try {
      const res = await fetch('/api/cms/save', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(adminToken ? { 'x-admin-token': adminToken } : {}),
        },
        body: JSON.stringify({ data: merged }),
      })
      return { ok: res.ok, persisted: res.ok ? 'server' : 'local' }
    } catch {
      return { ok: true, persisted: 'local' }
    }
  }, [])

  const uploadPhotoFile = useCallback(async (blobOrFile, filenameOrToken, maybeToken) => {
    const filename =
      typeof filenameOrToken === 'string' && maybeToken !== undefined
        ? filenameOrToken
        : blobOrFile?.name || `photo-${Date.now()}.jpg`
    const adminToken = maybeToken !== undefined ? maybeToken : filenameOrToken
    const dataUrl = await compressImageToDataUrl(blobOrFile)
    try {
      const res = await fetch('/api/cms/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(adminToken ? { 'x-admin-token': adminToken } : {}),
        },
        body: JSON.stringify({ filename, dataUrl }),
      })
      if (res.ok) {
        const json = await res.json()
        if (json?.url) return json.url
      }
    } catch {
      // static fallback
    }
    return dataUrl
  }, [])

  const resetCms = useCallback(
    async (adminToken) => {
      const fresh = createDefaultCms()
      await saveCms(fresh, adminToken)
      return fresh
    },
    [saveCms]
  )

  return (
    <CmsContext.Provider
      value={{
        cms,
        setCms,
        saveCms,
        uploadPhotoFile,
        resetCms,
        trackEvent,
        getLocalAnalytics: () => {
          try {
            return JSON.parse(localStorage.getItem(ANALYTICS_STORAGE_KEY) || '{}')
          } catch {
            return {}
          }
        },
      }}
    >
      {children}
    </CmsContext.Provider>
  )
}

export function useCms() {
  const ctx = useContext(CmsContext)
  if (!ctx) throw new Error('useCms must be used within CmsProvider')
  return ctx
}
