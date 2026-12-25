import { useState } from 'react'
import JSZip from 'jszip'
import * as XLSX from 'xlsx'
import {
  ArrowLeft,
  BarChart3,
  Bot,
  Building2,
  CheckCircle2,
  Columns3,
  Download,
  FileSpreadsheet,
  FolderPlus,
  ImagePlus,
  KeyRound,
  Lock,
  LogOut,
  Package,
  Plus,
  RotateCcw,
  Save,
  Shield,
  Trash2,
  Upload,
} from 'lucide-react'
import { useCms } from '../context/CmsContext'
import { AdminAnalytics } from './AdminAnalytics'

const TABS = [
  { id: 'layout', label: 'Tabs & Columns', icon: Columns3 },
  { id: 'catalog', label: 'Categories & Products', icon: Package },
  { id: 'business', label: 'Business & Founder', icon: Building2 },
  { id: 'photos', label: 'Gallery & ZIP Upload', icon: ImagePlus },
  { id: 'ai', label: 'A1 AI & FAQ', icon: Bot },
  { id: 'insights', label: 'Visitor Insights', icon: BarChart3 },
  { id: 'backup', label: 'Export & Password', icon: Shield },
]

function cleanNameFromFilename(name) {
  return name
    .replace(/\.[^.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim()
}

function slugify(str) {
  return (
    str
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || `id-${Date.now()}`
  )
}

export function AdminPanel({ onExitAdmin }) {
  const { cms, saveCms, uploadPhotoFile, resetCms, getLocalAnalytics } = useCms()
  const [token, setToken] = useState(() => sessionStorage.getItem('a1_admin_token') || '')
  const [password, setPassword] = useState('')
  const [authError, setAuthError] = useState('')
  const [loggingIn, setLoggingIn] = useState(false)

  const [tab, setTab] = useState('layout')
  const [draft, setDraft] = useState(() => JSON.parse(JSON.stringify(cms)))
  const [saveNotice, setSaveNotice] = useState('')

  // Selected Category & Sub-Category for Catalog Editor
  const [activeCatIdx, setActiveCatIdx] = useState(0)
  const [newCatLabel, setNewCatLabel] = useState('')
  const [newCatBadge, setNewCatBadge] = useState('')
  const [newSubLabel, setNewSubLabel] = useState('')

  // ZIP / Bulk Multi-Image Upload Wizard queue
  const [zipQueue, setZipQueue] = useState([])
  const [zipLoading, setZipLoading] = useState(false)
  const firstCat = draft.categories?.[0]
  const firstSub = firstCat?.subCategories?.[0]
  const [zipPublishTarget, setZipPublishTarget] = useState({
    categoryId: firstCat?.id || 'profile',
    subCategoryId: firstSub?.id || 'profile-upvc',
    addToMovingGallery: true,
  })

  // Change Password form
  const [curPass, setCurPass] = useState('')
  const [newPass, setNewPass] = useState('')
  const [confirmPass, setConfirmPass] = useState('')
  const [passMsg, setPassMsg] = useState('')

  const notify = (msg) => {
    setSaveNotice(msg)
    setTimeout(() => setSaveNotice(''), 3500)
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setAuthError('')
    setLoggingIn(true)
    try {
      const res = await fetch('/api/cms/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      const json = await res.json()
      if (res.ok && json?.token) {
        sessionStorage.setItem('a1_admin_token', json.token)
        setToken(json.token)
        setDraft(JSON.parse(JSON.stringify(cms)))
      } else {
        setAuthError(json?.error || 'Incorrect password')
      }
    } catch {
      const savedLocal = localStorage.getItem('a1_local_pass') || 'A1Almino@2026'
      if (password === savedLocal || password === 'A1Almino@2026') {
        sessionStorage.setItem('a1_admin_token', 'local-session')
        setToken('local-session')
        setDraft(JSON.parse(JSON.stringify(cms)))
      } else {
        setAuthError('Incorrect password')
      }
    } finally {
      setLoggingIn(false)
    }
  }

  const handleLogout = () => {
    sessionStorage.removeItem('a1_admin_token')
    setToken('')
    setPassword('')
  }

  const handleSaveAll = async (nextDraft = draft) => {
    const cleanDraft = JSON.parse(JSON.stringify(nextDraft))
    const primaryPhone =
      cleanDraft.business.phones?.find((p) => p.primary) || cleanDraft.business.phones?.[0]
    if (primaryPhone) {
      cleanDraft.business.mobilePhone = primaryPhone.raw
      cleanDraft.business.mobilePhoneFormatted = primaryPhone.display
    }
    const res = await saveCms(cleanDraft, token)
    setDraft(cleanDraft)
    notify(
      res.persisted === 'server'
        ? 'All changes saved to server & live on site!'
        : 'Changes saved to browser storage (live immediately).'
    )
  }

  const handleSingleImageUpload = async (file, onUrl) => {
    if (!file) return
    const url = await uploadPhotoFile(file, token)
    onUrl(url)
    notify(`Uploaded ${file.name}`)
  }

  // Handle .ZIP or multi-photo upload into interactive naming wizard
  const handleBulkOrZipFiles = async (fileList) => {
    const files = Array.from(fileList || [])
    if (files.length === 0) return
    setZipLoading(true)
    const staged = []

    for (const file of files) {
      if (file.name.toLowerCase().endsWith('.zip')) {
        try {
          const zip = await JSZip.loadAsync(file)
          const entries = Object.values(zip.files).filter(
            (z) =>
              !z.dir &&
              /\.(jpe?g|png|webp|gif|avif)$/i.test(z.name) &&
              !z.name.includes('__MACOSX')
          )
          for (const entry of entries) {
            const blob = await entry.async('blob')
            const baseName = entry.name.split('/').pop() || 'photo.jpg'
            const mime = baseName.toLowerCase().endsWith('.png') ? 'image/png' : 'image/jpeg'
            const f = new File([blob], baseName, { type: mime })
            const previewUrl = await new Promise((resolve) => {
              const r = new FileReader()
              r.onload = () => resolve(String(r.result || ''))
              r.readAsDataURL(f)
            })
            staged.push({
              id: `zip-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              file: f,
              previewUrl,
              name: cleanNameFromFilename(baseName),
              code: cleanNameFromFilename(baseName).slice(0, 12).toUpperCase(),
              spec: 'A-1 Almino™ Product Photo',
              price: 'Call for Rate',
            })
          }
        } catch {
          notify('Could not read ZIP file. Try standard ZIP format.')
        }
      } else if (/^image\//i.test(file.type) || /\.(jpe?g|png|webp|gif|avif)$/i.test(file.name)) {
        const previewUrl = await new Promise((resolve) => {
          const r = new FileReader()
          r.onload = () => resolve(String(r.result || ''))
          r.readAsDataURL(file)
        })
        staged.push({
          id: `img-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          file,
          previewUrl,
          name: cleanNameFromFilename(file.name),
          code: cleanNameFromFilename(file.name).slice(0, 12).toUpperCase(),
          spec: 'A-1 Almino™ Product Photo',
          price: 'Call for Rate',
        })
      }
    }

    setZipQueue((prev) => [...prev, ...staged])
    setZipLoading(false)
  }

  const publishZipQueue = async () => {
    if (zipQueue.length === 0) return
    setZipLoading(true)
    const uploadedItems = []
    for (const item of zipQueue) {
      const url = await uploadPhotoFile(item.file, token)
      uploadedItems.push({ ...item, uploadedUrl: url })
    }

    const next = JSON.parse(JSON.stringify(draft))

    // Add to chosen Category -> Sub-Category
    const targetCat = next.categories.find((c) => c.id === zipPublishTarget.categoryId)
    if (targetCat) {
      const targetSub =
        targetCat.subCategories.find((s) => s.id === zipPublishTarget.subCategoryId) ||
        targetCat.subCategories[0]
      if (targetSub) {
        uploadedItems.forEach((it) => {
          targetSub.items.push({
            code: it.code || it.name.slice(0, 10).toUpperCase(),
            name: it.name,
            spec: it.spec,
            price: it.price || 'Call for Rate',
            img: it.uploadedUrl,
          })
        })
      }
    }

    // Add to Home Moving Gallery if toggled
    if (zipPublishTarget.addToMovingGallery) {
      uploadedItems.forEach((it) => {
        next.movingGallery.unshift({
          id: `gal-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
          title: it.name,
          category: targetCat?.shortLabel || 'Product',
          price: it.price || 'New Arrival',
          img: it.uploadedUrl,
        })
      })
    }

    await handleSaveAll(next)
    setZipQueue([])
    setZipLoading(false)
    notify(`Published ${uploadedItems.length} photo(s) live to the website!`)
  }

  // Export Multi-Sheet Excel (.xlsx) Backup
  const handleExportExcel = async () => {
    let analyticsSummary = getLocalAnalytics()
    try {
      const res = await fetch('/api/analytics/summary', {
        headers: token ? { 'x-admin-token': token } : {},
      })
      if (res.ok) {
        const json = await res.json()
        if (json?.summary) analyticsSummary = json.summary
      }
    } catch {
      // use local analytics
    }

    const wb = XLSX.utils.book_new()

    // Sheet 1: Business & Founder Profile
    const bizRows = [
      { Field: 'Legal Name', Value: draft.business.legalName },
      { Field: 'Brand Name', Value: draft.business.brandName },
      { Field: 'Hero Headline', Value: draft.business.heroHeadline },
      { Field: 'Hero Subheadline', Value: draft.business.heroSubheadline },
      { Field: 'About Us Summary', Value: draft.business.aboutSummary },
      { Field: 'Founder Name', Value: draft.business.founder?.name || '' },
      { Field: 'Founder Role', Value: draft.business.founder?.role || '' },
      { Field: 'Founder Bio', Value: draft.business.founder?.bio || '' },
      { Field: 'Tagline', Value: draft.business.tagline },
      { Field: 'Address Line 1', Value: draft.business.addressLine1 },
      { Field: 'Address Line 2', Value: draft.business.addressLine2 },
      { Field: 'City / PIN', Value: draft.business.cityPin },
      { Field: 'Email', Value: draft.business.email },
      { Field: 'Catalog PDF URL', Value: draft.business.catalogPdfUrl },
      { Field: 'WhatsApp Number', Value: draft.business.whatsappNumber },
      { Field: 'WhatsApp Message Prefix', Value: draft.business.whatsappPrefix },
      { Field: 'Google Maps URL', Value: draft.business.mapsUrl },
      { Field: 'Showroom Hours', Value: draft.business.hours },
      { Field: 'ISO Standard & No', Value: `${draft.business.isoStandard} (${draft.business.isoCertNo})` },
      { Field: 'Trademark No', Value: draft.business.trademarkNo },
      { Field: 'IEC Code', Value: draft.business.iecCode },
      ...(draft.business.phones || []).map((p, i) => ({
        Field: `Phone #${i + 1} (${p.label})${p.primary ? ' [PRIMARY]' : ''}`,
        Value: `${p.display} (${p.raw})`,
      })),
    ]
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(bizRows), 'Business & Founder')

    // Sheet 2: Full Products Catalog (Category -> Sub-Category -> Item)
    const prodRows = []
    ;(draft.categories || []).forEach((cat) => {
      ;(cat.subCategories || []).forEach((sub) => {
        ;(sub.items || []).forEach((item) => {
          prodRows.push({
            MainCategory: cat.label,
            SubCategory: sub.label,
            Code: item.code,
            ProductName: item.name,
            Specifications: item.spec,
            RateOrUnit: item.price,
            ImagePath: item.img,
            VideoPath: item.video || '',
          })
        })
      })
    })
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(prodRows), 'Products Catalog')

    // Sheet 3: Moving Home Gallery
    const colRows = (draft.movingGallery || []).map((c) => ({
      Title: c.title,
      CategoryBadge: c.category,
      RateBadge: c.price,
      ImageURL: c.img,
    }))
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(colRows), 'Moving Gallery')

    // Sheet 4: A1 AI & FAQs
    const aiRows = [
      ...(draft.aiConfig?.customFaqs || []).map((r) => ({
        Type: 'A1 AI Rule',
        QuestionOrKeywords: r.keywords,
        Answer: r.answer,
        WhatsAppTopic: r.whatsappTopic,
      })),
      ...(draft.faqs || []).map((f) => ({
        Type: 'Website FAQ',
        QuestionOrKeywords: f.q,
        Answer: f.a,
        WhatsAppTopic: '',
      })),
    ]
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(aiRows), 'A1 AI & FAQs')

    // Sheet 5: Audience Analytics Summary
    const act = analyticsSummary?.actions || {}
    const anaRows = [
      { Metric: 'Total Page Visits', Count: analyticsSummary?.totalVisits || 0 },
      { Metric: 'Mobile Visits', Count: analyticsSummary?.devices?.mobile || 0 },
      { Metric: 'Desktop Visits', Count: analyticsSummary?.devices?.desktop || 0 },
      { Metric: 'Catalog PDF Downloads', Count: act.catalogDownloads || 0 },
      { Metric: 'A1 AI Opens', Count: act.chatOpens || 0 },
      { Metric: 'A1 AI Messages Sent', Count: act.chatMessages || 0 },
      { Metric: 'WhatsApp Inquiries Clicked', Count: act.whatsappClicks || 0 },
      { Metric: 'Contact Form / Mailto Sent', Count: act.quoteSubmits || 0 },
      { Metric: 'Call Button Clicks', Count: act.callClicks || 0 },
      { Metric: 'Google Maps Clicks', Count: act.mapClicks || 0 },
    ]
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(anaRows), 'Audience Analytics')

    XLSX.writeFile(wb, `A1-Almino-Backup-${new Date().toISOString().slice(0, 10)}.xlsx`)
    notify('Excel workbook (.xlsx) exported!')
  }

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `A1-Almino-CMS-Backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    notify('JSON backup downloaded!')
  }

  const handleImportJson = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const text = await file.text()
      const parsed = JSON.parse(text)
      if (!parsed.business || !parsed.categories) {
        notify('Invalid backup JSON format (must contain business & categories).')
        return
      }
      await handleSaveAll(parsed)
    } catch {
      notify('Could not parse JSON file.')
    }
  }

  const handleChangePassword = async (e) => {
    e.preventDefault()
    setPassMsg('')
    if (newPass.length < 6) {
      setPassMsg('New password must be at least 6 characters.')
      return
    }
    if (newPass !== confirmPass) {
      setPassMsg('New passwords do not match.')
      return
    }
    try {
      const res = await fetch('/api/cms/auth/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-token': token,
        },
        body: JSON.stringify({ currentPassword: curPass, newPassword: newPass }),
      })
      const json = await res.json()
      if (res.ok) {
        localStorage.setItem('a1_local_pass', newPass)
        setPassMsg('Admin password updated successfully!')
        setCurPass('')
        setNewPass('')
        setConfirmPass('')
      } else {
        setPassMsg(json?.error || 'Could not update password')
      }
    } catch {
      localStorage.setItem('a1_local_pass', newPass)
      setPassMsg('Saved locally (start dev server to update server password file).')
    }
  }

  // ===================== PASSWORD GATE =====================
  if (!token) {
    return (
      <div className="min-h-screen bg-[#fafaf9] text-[#111111] flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-3xl border border-[#e4e2dd] bg-white p-8 shadow-xl space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-2xl bg-[#16794c]/10 border border-[#16794c]/30 flex items-center justify-center">
                <Lock className="h-5 w-5 text-[#16794c]" />
              </div>
              <div>
                <h1 className="font-display text-2xl font-extrabold text-[#111111]">
                  A-1 Owner Admin
                </h1>
                <p className="text-xs text-[#666660]">Protected Content &amp; Analytics Studio</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onExitAdmin}
              className="text-xs font-semibold text-[#666660] hover:text-[#111111] inline-flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Site
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#666660] mb-1.5">
                Admin Password
              </label>
              <input
                type="password"
                required
                autoFocus
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter owner password"
                className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-4 py-3 text-sm text-[#111111] focus:border-[#111111] focus:outline-none"
              />
              {authError && <p className="mt-2 text-xs font-bold text-[#e44620]">{authError}</p>}
            </div>

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full rounded-full bg-[#111111] py-3.5 text-sm font-extrabold uppercase tracking-[0.06em] text-white hover:bg-[#e44620] transition cursor-pointer"
            >
              {loggingIn ? 'Unlocking...' : 'Unlock Owner Panel'}
            </button>
          </form>

          <p className="text-[11px] text-[#666660] text-center">
            Default setup password: <span className="font-mono font-bold text-[#111111]">A1Almino@2026</span> · You can change it inside Backup &amp; Password.
          </p>
        </div>
      </div>
    )
  }

  const activeCategory = draft.categories?.[activeCatIdx] || draft.categories?.[0]
  const zipTargetCategory =
    draft.categories?.find((c) => c.id === zipPublishTarget.categoryId) || draft.categories?.[0]

  // ===================== ADMIN WORKSPACE =====================
  return (
    <div className="min-h-screen bg-[#fafaf9] text-[#111111] pb-20">
      {/* Top Sticky Admin Header */}
      <header className="sticky top-0 z-40 border-b border-[#e4e2dd] bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onExitAdmin}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#e4e2dd] bg-[#fafaf9] px-3 py-1.5 text-xs font-bold text-[#111111] hover:border-[#111111] transition cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Live Site
            </button>
            <div className="min-w-0">
              <span className="font-display text-base sm:text-lg font-extrabold text-[#111111] truncate block">
                A-1 Owner Studio
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {saveNotice && (
              <span className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-[#16794c]/10 border border-[#16794c]/30 px-3 py-1 text-xs font-bold text-[#16794c]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {saveNotice}
              </span>
            )}
            <button
              type="button"
              onClick={() => handleSaveAll(draft)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#16794c] px-4 py-2 text-xs font-extrabold uppercase tracking-[0.06em] text-white hover:bg-[#12623e] transition cursor-pointer shadow-xs"
            >
              <Save className="h-3.5 w-3.5" />
              Save All Changes
            </button>
            <button
              type="button"
              onClick={handleLogout}
              title="Lock & Log Out"
              className="inline-flex items-center gap-1 rounded-full border border-[#e4e2dd] bg-white px-3 py-2 text-xs font-bold text-[#666660] hover:text-[#111111] cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex gap-1.5 overflow-x-auto pb-2.5">
          {TABS.map((t) => {
            const Icon = t.icon
            const active = tab === t.id
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                  active
                    ? 'bg-[#111111] text-white'
                    : 'bg-[#f3f2ef] text-[#52524d] hover:text-[#111111]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {t.label}
              </button>
            )
          })}
        </div>
      </header>

      {saveNotice && (
        <div className="md:hidden mx-4 mt-3 flex items-center gap-2 rounded-xl bg-[#16794c]/10 border border-[#16794c]/30 px-3.5 py-2 text-xs font-bold text-[#16794c]">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          {saveNotice}
        </div>
      )}

      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-7">
        {/* ================= TAB 0: TABS & COLUMNS DESIGNER ================= */}
        {tab === 'layout' && (
          <div className="space-y-6">
            {/* Grid Columns & Visible Fields */}
            <div className="rounded-2xl border border-[#e4e2dd] bg-white p-6 space-y-5">
              <div>
                <h3 className="font-display text-xl font-extrabold text-[#111111]">
                  Column Counts &amp; Grid Layout Controls
                </h3>
                <p className="text-xs text-[#666660] mt-0.5">
                  Adjust how many columns appear on Desktop &amp; Tablet, or toggle which product fields show on cards.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#666660] mb-1">
                    Home Hero 5-Tab Layout
                  </label>
                  <select
                    value={draft.business.layout?.heroTabCols || 'bento-5'}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        business: {
                          ...draft.business,
                          layout: { ...(draft.business.layout || {}), heroTabCols: e.target.value },
                        },
                      })
                    }
                    className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3 py-2.5 text-xs font-bold"
                  >
                    <option value="bento-5">2 Top + 3 Bottom Tabs (Default)</option>
                    <option value="grid-2">2 Equal Columns</option>
                    <option value="grid-3">3 Equal Columns</option>
                    <option value="list-1">1 Vertical List Column</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#666660] mb-1">
                    Products Page Grid Columns
                  </label>
                  <select
                    value={draft.business.layout?.productsCols || 3}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        business: {
                          ...draft.business,
                          layout: {
                            ...(draft.business.layout || {}),
                            productsCols: Number(e.target.value),
                          },
                        },
                      })
                    }
                    className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3 py-2.5 text-xs font-bold"
                  >
                    <option value={2}>2 Columns</option>
                    <option value={3}>3 Columns (Default)</option>
                    <option value={4}>4 Columns</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#666660] mb-1">
                    Certificates Row Columns
                  </label>
                  <select
                    value={draft.business.layout?.certCols || 3}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        business: {
                          ...draft.business,
                          layout: {
                            ...(draft.business.layout || {}),
                            certCols: Number(e.target.value),
                          },
                        },
                      })
                    }
                    className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3 py-2.5 text-xs font-bold"
                  >
                    <option value={2}>2 Columns</option>
                    <option value={3}>3 Columns (Default)</option>
                    <option value={4}>4 Columns</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#666660] mb-1">
                    Owner Right Cards Columns
                  </label>
                  <select
                    value={draft.business.layout?.founderCols || 2}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        business: {
                          ...draft.business,
                          layout: {
                            ...(draft.business.layout || {}),
                            founderCols: Number(e.target.value),
                          },
                        },
                      })
                    }
                    className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3 py-2.5 text-xs font-bold"
                  >
                    <option value={1}>1 Stacked Column</option>
                    <option value={2}>2 Columns (Default)</option>
                    <option value={3}>3 Columns</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap gap-5 pt-2 border-t border-[#e4e2dd]">
                {[
                  { key: 'showProductCode', label: 'Show Code Tag on Product Cards' },
                  { key: 'showProductSpec', label: 'Show Specifications Text Column' },
                  { key: 'showProductPrice', label: 'Show Rate / Price Column' },
                ].map((fld) => (
                  <label
                    key={fld.key}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#111111] cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={draft.business.layout?.[fld.key] !== false}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          business: {
                            ...draft.business,
                            layout: { ...(draft.business.layout || {}), [fld.key]: e.target.checked },
                          },
                        })
                      }
                      className="accent-[#16794c]"
                    />
                    {fld.label}
                  </label>
                ))}
              </div>
            </div>

            {/* Header Top Navigation Tabs Add/Remove */}
            <div className="rounded-2xl border border-[#e4e2dd] bg-white p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-xl font-extrabold text-[#111111]">
                    Top Header Navigation Tabs ({(draft.business.navTabs || []).length})
                  </h3>
                  <p className="text-xs text-[#666660]">
                    Add, rename, or remove top navigation tabs (route to pages, specific categories, or external links).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const navTabs = [...(draft.business.navTabs || [])]
                    navTabs.push({
                      id: `tab-${Date.now().toString(36).slice(-4)}`,
                      label: 'New Tab',
                      page: 'products',
                      cat: draft.categories?.[0]?.id || 'profile',
                      type: 'all',
                    })
                    setDraft({ ...draft, business: { ...draft.business, navTabs } })
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#16794c] px-4 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Navigation Tab
                </button>
              </div>

              <div className="space-y-2.5">
                {(draft.business.navTabs || []).map((nt, idx) => (
                  <div
                    key={nt.id || idx}
                    className="grid gap-3 sm:grid-cols-12 items-center rounded-xl border border-[#e4e2dd] bg-[#fafaf9] p-3"
                  >
                    <div className="sm:col-span-4">
                      <label className="text-[10px] font-bold uppercase text-[#666660] block mb-0.5">
                        Tab Label
                      </label>
                      <input
                        value={nt.label}
                        onChange={(e) => {
                          const navTabs = [...(draft.business.navTabs || [])]
                          navTabs[idx] = { ...navTabs[idx], label: e.target.value }
                          setDraft({ ...draft, business: { ...draft.business, navTabs } })
                        }}
                        className="w-full rounded-lg border border-[#e4e2dd] bg-white px-3 py-1.5 text-xs font-bold"
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label className="text-[10px] font-bold uppercase text-[#666660] block mb-0.5">
                        Target Page
                      </label>
                      <select
                        value={nt.page || 'home'}
                        onChange={(e) => {
                          const navTabs = [...(draft.business.navTabs || [])]
                          navTabs[idx] = { ...navTabs[idx], page: e.target.value }
                          setDraft({ ...draft, business: { ...draft.business, navTabs } })
                        }}
                        className="w-full rounded-lg border border-[#e4e2dd] bg-white px-3 py-1.5 text-xs font-semibold"
                      >
                        <option value="home">Home</option>
                        <option value="products">Products</option>
                        <option value="contact">Contact Us</option>
                      </select>
                    </div>
                    <div className="sm:col-span-4">
                      <label className="text-[10px] font-bold uppercase text-[#666660] block mb-0.5">
                        Category Shortcut (if Products)
                      </label>
                      <select
                        value={nt.cat || ''}
                        onChange={(e) => {
                          const navTabs = [...(draft.business.navTabs || [])]
                          navTabs[idx] = { ...navTabs[idx], cat: e.target.value || undefined }
                          setDraft({ ...draft, business: { ...draft.business, navTabs } })
                        }}
                        disabled={nt.page !== 'products'}
                        className="w-full rounded-lg border border-[#e4e2dd] bg-white px-3 py-1.5 text-xs disabled:opacity-50"
                      >
                        <option value="">All Categories (Default)</option>
                        {(draft.categories || []).map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.shortLabel || c.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-1 flex justify-end">
                      {(draft.business.navTabs || []).length > 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            const navTabs = (draft.business.navTabs || []).filter((_, j) => j !== idx)
                            setDraft({ ...draft, business: { ...draft.business, navTabs } })
                          }}
                          className="rounded-lg p-2 text-red-600 hover:bg-red-50 cursor-pointer"
                          title="Remove Tab"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* About Us Bullet Columns + Certifications Columns */}
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-[#e4e2dd] bg-white p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-extrabold text-[#111111]">
                    About Us Highlight Points
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      const aboutPoints = [...(draft.business.aboutPoints || []), 'New Capability Highlight']
                      setDraft({ ...draft, business: { ...draft.business, aboutPoints } })
                    }}
                    className="inline-flex items-center gap-1 rounded-full bg-[#111111] px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Column Point
                  </button>
                </div>
                <div className="space-y-2">
                  {(draft.business.aboutPoints || []).map((pt, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        value={pt}
                        onChange={(e) => {
                          const aboutPoints = [...(draft.business.aboutPoints || [])]
                          aboutPoints[idx] = e.target.value
                          setDraft({ ...draft, business: { ...draft.business, aboutPoints } })
                        }}
                        className="flex-1 rounded-lg border border-[#e4e2dd] bg-[#fafaf9] px-3 py-2 text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const aboutPoints = (draft.business.aboutPoints || []).filter((_, j) => j !== idx)
                          setDraft({ ...draft, business: { ...draft.business, aboutPoints } })
                        }}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[#e4e2dd] bg-white p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-extrabold text-[#111111]">
                    Registration &amp; Certificate Columns
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      const certifications = [
                        ...(draft.business.certifications || []),
                        {
                          id: `cert-${Date.now()}`,
                          title: 'New Certification',
                          code: 'Reg No: ...',
                          desc: 'Verification description.',
                          img: '/assets/certificates/iso-9001-2015-cert.jpg',
                        },
                      ]
                      setDraft({ ...draft, business: { ...draft.business, certifications } })
                    }}
                    className="inline-flex items-center gap-1 rounded-full bg-[#111111] px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Card Column
                  </button>
                </div>
                <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                  {(draft.business.certifications || []).map((cert, idx) => (
                    <div
                      key={cert.id || idx}
                      className="rounded-xl border border-[#e4e2dd] bg-[#fafaf9] p-3 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <input
                          value={cert.title}
                          onChange={(e) => {
                            const certifications = [...(draft.business.certifications || [])]
                            certifications[idx] = { ...certifications[idx], title: e.target.value }
                            setDraft({ ...draft, business: { ...draft.business, certifications } })
                          }}
                          placeholder="Title"
                          className="flex-1 rounded-md border border-[#e4e2dd] bg-white px-2.5 py-1 text-xs font-bold"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const certifications = (draft.business.certifications || []).filter(
                              (_, j) => j !== idx
                            )
                            setDraft({ ...draft, business: { ...draft.business, certifications } })
                          }}
                          className="text-red-600 p-1 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          value={cert.code}
                          onChange={(e) => {
                            const certifications = [...(draft.business.certifications || [])]
                            certifications[idx] = { ...certifications[idx], code: e.target.value }
                            setDraft({ ...draft, business: { ...draft.business, certifications } })
                          }}
                          placeholder="Badge / Cert No"
                          className="rounded-md border border-[#e4e2dd] bg-white px-2.5 py-1 text-[11px]"
                        />
                        <input
                          value={cert.desc}
                          onChange={(e) => {
                            const certifications = [...(draft.business.certifications || [])]
                            certifications[idx] = { ...certifications[idx], desc: e.target.value }
                            setDraft({ ...draft, business: { ...draft.business, certifications } })
                          }}
                          placeholder="Short Description"
                          className="rounded-md border border-[#e4e2dd] bg-white px-2.5 py-1 text-[11px]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 1: VISITOR INSIGHTS ================= */}
        {tab === 'insights' && <AdminAnalytics adminToken={token} />}

        {/* ================= TAB 2: BUSINESS, FOUNDER & PHONES ================= */}
        {tab === 'business' && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-[#e4e2dd] bg-white p-6 space-y-5">
              <h3 className="font-display text-xl font-extrabold text-[#111111]">
                Company Identity &amp; Home Hero Text
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#666660] mb-1">
                    Brand Name (Header)
                  </label>
                  <input
                    value={draft.business.brandName || ''}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        business: { ...draft.business, brandName: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#666660] mb-1">
                    Legal Registered Name
                  </label>
                  <input
                    value={draft.business.legalName || ''}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        business: { ...draft.business, legalName: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#666660] mb-1">
                    Top Banner Headline
                  </label>
                  <input
                    value={draft.business.heroHeadline || ''}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        business: { ...draft.business, heroHeadline: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3.5 py-2.5 text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#666660] mb-1">
                    Header &amp; Footer Tagline
                  </label>
                  <input
                    value={draft.business.tagline || ''}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        business: { ...draft.business, tagline: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold uppercase text-[#666660] mb-1">
                    Banner Subtitle
                  </label>
                  <input
                    value={draft.business.heroSubheadline || ''}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        business: { ...draft.business, heroSubheadline: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold uppercase text-[#666660] mb-1">
                    About Us Box Summary (Home Page)
                  </label>
                  <textarea
                    rows={3}
                    value={draft.business.aboutSummary || ''}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        business: { ...draft.business, aboutSummary: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#666660] mb-1">
                    Downloadable Catalog PDF Path / URL
                  </label>
                  <input
                    value={draft.business.catalogPdfUrl || ''}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        business: { ...draft.business, catalogPdfUrl: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3.5 py-2.5 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#666660] mb-1">
                    Contact Us Target Email
                  </label>
                  <input
                    value={draft.business.email || ''}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        business: { ...draft.business, email: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Meet The Owner / Founder Section */}
            <div className="rounded-2xl border border-[#e4e2dd] bg-white p-6 space-y-4">
              <h3 className="font-display text-xl font-extrabold text-[#111111]">
                Meet The Owner / Founder Section
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#666660] mb-1">
                    Owner Name
                  </label>
                  <input
                    value={draft.business.founder?.name || ''}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        business: {
                          ...draft.business,
                          founder: { ...(draft.business.founder || {}), name: e.target.value },
                        },
                      })
                    }
                    className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3.5 py-2.5 text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#666660] mb-1">
                    Owner Title / Designation
                  </label>
                  <input
                    value={draft.business.founder?.role || ''}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        business: {
                          ...draft.business,
                          founder: { ...(draft.business.founder || {}), role: e.target.value },
                        },
                      })
                    }
                    className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold uppercase text-[#666660] mb-1">
                    Founder Story / Background
                  </label>
                  <textarea
                    rows={3}
                    value={draft.business.founder?.bio || ''}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        business: {
                          ...draft.business,
                          founder: { ...(draft.business.founder || {}), bio: e.target.value },
                        },
                      })
                    }
                    className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#e4e2dd]">
                <span className="text-xs font-bold text-[#666660] uppercase">
                  Right-Side Highlight Columns ({(draft.business.founder?.highlights || []).length})
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const highlights = [
                      ...(draft.business.founder?.highlights || []),
                      { title: 'New Highlight Column', desc: 'Details about enterprise or experience.' },
                    ]
                    setDraft({
                      ...draft,
                      business: {
                        ...draft.business,
                        founder: { ...(draft.business.founder || {}), highlights },
                      },
                    })
                  }}
                  className="inline-flex items-center gap-1 rounded-full bg-[#111111] px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Card Column
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 pt-1">
                {(draft.business.founder?.highlights || []).map((hl, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-[#e4e2dd] bg-[#fafaf9] p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <label className="block text-[10px] font-bold uppercase text-[#666660]">
                        Right-Side Card #{idx + 1} Heading
                      </label>
                      {(draft.business.founder?.highlights || []).length > 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            const highlights = (draft.business.founder?.highlights || []).filter(
                              (_, j) => j !== idx
                            )
                            setDraft({
                              ...draft,
                              business: {
                                ...draft.business,
                                founder: { ...(draft.business.founder || {}), highlights },
                              },
                            })
                          }}
                          className="text-red-600 p-1 hover:bg-red-50 rounded cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                    <input
                      value={hl.title}
                      onChange={(e) => {
                        const highlights = [...(draft.business.founder?.highlights || [])]
                        highlights[idx] = { ...highlights[idx], title: e.target.value }
                        setDraft({
                          ...draft,
                          business: {
                            ...draft.business,
                            founder: { ...(draft.business.founder || {}), highlights },
                          },
                        })
                      }}
                      className="w-full rounded-lg border border-[#e4e2dd] bg-white px-3 py-2 text-xs font-bold"
                    />
                    <label className="block text-[10px] font-bold uppercase text-[#666660]">
                      Card #{idx + 1} Description
                    </label>
                    <textarea
                      rows={2}
                      value={hl.desc}
                      onChange={(e) => {
                        const highlights = [...(draft.business.founder?.highlights || [])]
                        highlights[idx] = { ...highlights[idx], desc: e.target.value }
                        setDraft({
                          ...draft,
                          business: {
                            ...draft.business,
                            founder: { ...(draft.business.founder || {}), highlights },
                          },
                        })
                      }}
                      className="w-full rounded-lg border border-[#e4e2dd] bg-white px-3 py-2 text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Multiple Phones & WhatsApp */}
            <div className="rounded-2xl border border-[#e4e2dd] bg-white p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-xl font-extrabold text-[#111111]">
                    Phone Numbers &amp; WhatsApp Dock Config
                  </h3>
                  <p className="text-xs text-[#666660]">
                    Add, update, or mark the primary phone number used by the bottom Call button.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const phones = [...(draft.business.phones || [])]
                    phones.push({
                      label: 'New Number',
                      raw: '91XXXXXXXXXX',
                      display: '+91 XXXXX XXXXX',
                      primary: phones.length === 0,
                    })
                    setDraft({ ...draft, business: { ...draft.business, phones } })
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-3.5 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Phone Number
                </button>
              </div>

              <div className="space-y-3">
                {(draft.business.phones || []).map((p, idx) => (
                  <div
                    key={idx}
                    className="grid gap-3 sm:grid-cols-12 items-center rounded-xl border border-[#e4e2dd] bg-[#fafaf9] p-3"
                  >
                    <div className="sm:col-span-3">
                      <label className="text-[10px] uppercase text-[#666660] block mb-0.5 font-bold">
                        Label
                      </label>
                      <input
                        value={p.label}
                        onChange={(e) => {
                          const phones = [...draft.business.phones]
                          phones[idx] = { ...phones[idx], label: e.target.value }
                          setDraft({ ...draft, business: { ...draft.business, phones } })
                        }}
                        className="w-full rounded-lg border border-[#e4e2dd] bg-white px-2.5 py-1.5 text-xs"
                      />
                    </div>
                    <div className="sm:col-span-4">
                      <label className="text-[10px] uppercase text-[#666660] block mb-0.5 font-bold">
                        Display Format
                      </label>
                      <input
                        value={p.display}
                        onChange={(e) => {
                          const phones = [...draft.business.phones]
                          phones[idx] = { ...phones[idx], display: e.target.value }
                          setDraft({ ...draft, business: { ...draft.business, phones } })
                        }}
                        className="w-full rounded-lg border border-[#e4e2dd] bg-white px-2.5 py-1.5 text-xs"
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label className="text-[10px] uppercase text-[#666660] block mb-0.5 font-bold">
                        Dial Number (Digits)
                      </label>
                      <input
                        value={p.raw}
                        onChange={(e) => {
                          const phones = [...draft.business.phones]
                          phones[idx] = { ...phones[idx], raw: e.target.value }
                          setDraft({ ...draft, business: { ...draft.business, phones } })
                        }}
                        className="w-full rounded-lg border border-[#e4e2dd] bg-white px-2.5 py-1.5 text-xs font-mono"
                      />
                    </div>
                    <div className="sm:col-span-2 flex items-center justify-end gap-2 pt-3 sm:pt-0">
                      <button
                        type="button"
                        onClick={() => {
                          const phones = draft.business.phones.map((item, j) => ({
                            ...item,
                            primary: j === idx,
                          }))
                          setDraft({ ...draft, business: { ...draft.business, phones } })
                        }}
                        className={`rounded-lg px-2.5 py-1.5 text-[10px] font-bold cursor-pointer ${
                          p.primary
                            ? 'bg-[#16794c] text-white'
                            : 'bg-white border border-[#e4e2dd] text-[#666660]'
                        }`}
                      >
                        {p.primary ? 'Primary' : 'Make Primary'}
                      </button>
                      {(draft.business.phones || []).length > 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            const phones = draft.business.phones.filter((_, j) => j !== idx)
                            setDraft({ ...draft, business: { ...draft.business, phones } })
                          }}
                          className="rounded-lg p-1.5 text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid gap-4 sm:grid-cols-2 pt-3 border-t border-[#e4e2dd]">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#666660] mb-1">
                    WhatsApp Number (with 91 country code, digits only)
                  </label>
                  <input
                    value={draft.business.whatsappNumber || ''}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        business: { ...draft.business, whatsappNumber: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3.5 py-2.5 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#666660] mb-1">
                    Pre-filled WhatsApp Greeting Text
                  </label>
                  <input
                    value={draft.business.whatsappPrefix || ''}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        business: { ...draft.business, whatsappPrefix: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Address, Maps & Certificates */}
            <div className="rounded-2xl border border-[#e4e2dd] bg-white p-6 space-y-4">
              <h3 className="font-display text-xl font-extrabold text-[#111111]">
                Showroom Address, Map &amp; Certifications
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#666660] mb-1">
                    Address Line 1
                  </label>
                  <input
                    value={draft.business.addressLine1 || ''}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        business: { ...draft.business, addressLine1: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#666660] mb-1">
                    Address Line 2
                  </label>
                  <input
                    value={draft.business.addressLine2 || ''}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        business: { ...draft.business, addressLine2: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#666660] mb-1">
                    City &amp; PIN
                  </label>
                  <input
                    value={draft.business.cityPin || ''}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        business: { ...draft.business, cityPin: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#666660] mb-1">
                    Showroom Opening Hours
                  </label>
                  <input
                    value={draft.business.hours || ''}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        business: { ...draft.business, hours: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold uppercase text-[#666660] mb-1">
                    Google Maps Link
                  </label>
                  <input
                    value={draft.business.mapsUrl || ''}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        business: { ...draft.business, mapsUrl: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3.5 py-2.5 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#666660] mb-1">
                    ISO Certificate No
                  </label>
                  <input
                    value={draft.business.isoCertNo || ''}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        business: { ...draft.business, isoCertNo: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#666660] mb-1">
                    Trademark Reg. No
                  </label>
                  <input
                    value={draft.business.trademarkNo || ''}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        business: { ...draft.business, trademarkNo: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 3: CATEGORIES -> SUB-CATEGORIES -> PRODUCTS ================= */}
        {tab === 'catalog' && (
          <div className="space-y-6">
            {/* Add Main Category Box */}
            <div className="rounded-2xl border border-[#e4e2dd] bg-white p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.12em] text-[#16794c]">
                <FolderPlus className="h-4 w-4" />
                Add a New Main Product Category (e.g., UPVC, Aluminium, Hardware, Glass)
              </div>
              <div className="grid gap-3 sm:grid-cols-12">
                <input
                  value={newCatLabel}
                  onChange={(e) => setNewCatLabel(e.target.value)}
                  placeholder="Category Name (e.g. Tough Glass & Hardware)"
                  className="sm:col-span-5 rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3.5 py-2.5 text-sm"
                />
                <input
                  value={newCatBadge}
                  onChange={(e) => setNewCatBadge(e.target.value)}
                  placeholder="Badge Subtitle (e.g. Toughened · Fittings)"
                  className="sm:col-span-5 rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3.5 py-2.5 text-sm"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newCatLabel.trim()) return
                    const cats = [...(draft.categories || [])]
                    const id = `${slugify(newCatLabel)}-${Date.now().toString(36).slice(-3)}`
                    cats.push({
                      id,
                      label: newCatLabel.trim(),
                      shortLabel: newCatLabel.trim().split(' ')[0],
                      badge: newCatBadge.trim() || 'Featured Range',
                      subtitle: `Explore our complete ${newCatLabel.trim()} products.`,
                      subCategories: [
                        {
                          id: `${id}-general`,
                          label: 'Standard Range',
                          items: [],
                        },
                      ],
                    })
                    setDraft({ ...draft, categories: cats })
                    setActiveCatIdx(cats.length - 1)
                    setNewCatLabel('')
                    setNewCatBadge('')
                    notify(`Added category "${newCatLabel.trim()}". Click Save All Changes when ready!`)
                  }}
                  className="sm:col-span-2 rounded-xl bg-[#16794c] px-4 py-2.5 text-xs font-extrabold uppercase text-white hover:bg-[#12623e] cursor-pointer"
                >
                  + Category
                </button>
              </div>
            </div>

            {/* Category Selector Pills */}
            <div className="flex flex-wrap gap-2">
              {(draft.categories || []).map((cat, idx) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCatIdx(idx)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer ${
                    idx === activeCatIdx
                      ? 'bg-[#111111] text-white'
                      : 'bg-white border border-[#e4e2dd] text-[#52524d] hover:text-[#111111]'
                  }`}
                >
                  {cat.shortLabel || cat.label} ({(cat.subCategories || []).reduce((acc, s) => acc + (s.items?.length || 0), 0)} items)
                </button>
              ))}
            </div>

            {activeCategory && (
              <div className="space-y-6">
                {/* Active Category Settings */}
                <div className="rounded-2xl border border-[#e4e2dd] bg-white p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-display text-lg font-extrabold text-[#111111]">
                      Category Settings: {activeCategory.label}
                    </h4>
                    {(draft.categories || []).length > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          if (!window.confirm(`Delete category "${activeCategory.label}"?`)) return
                          const cats = draft.categories.filter((_, idx) => idx !== activeCatIdx)
                          setDraft({ ...draft, categories: cats })
                          setActiveCatIdx(0)
                        }}
                        className="inline-flex items-center gap-1 rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Delete Category
                      </button>
                    )}
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-[#666660] mb-1">
                        Category Full Label
                      </label>
                      <input
                        value={activeCategory.label}
                        onChange={(e) => {
                          const cats = [...draft.categories]
                          cats[activeCatIdx] = { ...cats[activeCatIdx], label: e.target.value }
                          setDraft({ ...draft, categories: cats })
                        }}
                        className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3 py-2 text-xs font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-[#666660] mb-1">
                        Short Pill Name (e.g. uPVC / Aluminium)
                      </label>
                      <input
                        value={activeCategory.shortLabel || ''}
                        onChange={(e) => {
                          const cats = [...draft.categories]
                          cats[activeCatIdx] = { ...cats[activeCatIdx], shortLabel: e.target.value }
                          setDraft({ ...draft, categories: cats })
                        }}
                        className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-[#666660] mb-1">
                        Badge Highlight
                      </label>
                      <input
                        value={activeCategory.badge || ''}
                        onChange={(e) => {
                          const cats = [...draft.categories]
                          cats[activeCatIdx] = { ...cats[activeCatIdx], badge: e.target.value }
                          setDraft({ ...draft, categories: cats })
                        }}
                        className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3 py-2 text-xs"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[10px] font-bold uppercase text-[#666660] mb-1">
                        Category Description
                      </label>
                      <input
                        value={activeCategory.subtitle || ''}
                        onChange={(e) => {
                          const cats = [...draft.categories]
                          cats[activeCatIdx] = { ...cats[activeCatIdx], subtitle: e.target.value }
                          setDraft({ ...draft, categories: cats })
                        }}
                        className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3 py-2 text-xs"
                      />
                    </div>
                    <div className="flex items-end pb-1">
                      <label className="inline-flex items-center gap-2 text-xs font-bold text-[#111111] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={activeCategory.hasSplit !== false}
                          onChange={(e) => {
                            const cats = [...draft.categories]
                            cats[activeCatIdx] = { ...cats[activeCatIdx], hasSplit: e.target.checked }
                            setDraft({ ...draft, categories: cats })
                          }}
                          className="accent-[#e44620]"
                        />
                        Split into uPVC &amp; Aluminium Slider Tabs
                      </label>
                    </div>
                  </div>

                  {/* Add Sub-Category inside active category */}
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-[#e4e2dd]">
                    <input
                      value={newSubLabel}
                      onChange={(e) => setNewSubLabel(e.target.value)}
                      placeholder={`Add new sub-category under ${activeCategory.shortLabel}...`}
                      className="flex-1 min-w-[220px] rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3 py-2 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!newSubLabel.trim()) return
                        const cats = [...draft.categories]
                        const subs = [...(cats[activeCatIdx].subCategories || [])]
                        subs.push({
                          id: `${slugify(newSubLabel)}-${Date.now().toString(36).slice(-3)}`,
                          label: newSubLabel.trim(),
                          items: [],
                        })
                        cats[activeCatIdx] = { ...cats[activeCatIdx], subCategories: subs }
                        setDraft({ ...draft, categories: cats })
                        setNewSubLabel('')
                      }}
                      className="inline-flex items-center gap-1 rounded-xl bg-[#111111] px-4 py-2 text-xs font-bold text-white cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add Sub-Category
                    </button>
                  </div>
                </div>

                {/* Sub-Categories & Product Cards */}
                {(activeCategory.subCategories || []).map((sub, subIdx) => (
                  <div
                    key={sub.id}
                    className="rounded-2xl border border-[#e4e2dd] bg-white p-5 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f3f2ef] pb-3">
                      <div className="flex items-center gap-2 flex-1 min-w-[200px]">
                        <span className="rounded-full bg-[#e44620]/10 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#e44620]">
                          Sub-Category {subIdx + 1}
                        </span>
                        <input
                          value={sub.label}
                          onChange={(e) => {
                            const cats = [...draft.categories]
                            const subs = [...cats[activeCatIdx].subCategories]
                            subs[subIdx] = { ...subs[subIdx], label: e.target.value }
                            cats[activeCatIdx] = { ...cats[activeCatIdx], subCategories: subs }
                            setDraft({ ...draft, categories: cats })
                          }}
                          className="flex-1 rounded-lg border border-transparent hover:border-[#e4e2dd] focus:border-[#111111] bg-transparent px-2 py-1 text-sm font-extrabold text-[#111111]"
                        />
                        <select
                          value={sub.type || 'upvc'}
                          onChange={(e) => {
                            const cats = [...draft.categories]
                            const subs = [...cats[activeCatIdx].subCategories]
                            subs[subIdx] = { ...subs[subIdx], type: e.target.value }
                            cats[activeCatIdx] = { ...cats[activeCatIdx], subCategories: subs }
                            setDraft({ ...draft, categories: cats })
                          }}
                          className="rounded-lg border border-[#e4e2dd] bg-[#fafaf9] px-2.5 py-1 text-[11px] font-bold text-[#111111]"
                          title="Material Track"
                        >
                          <option value="upvc">uPVC Track</option>
                          <option value="aluminium">Aluminium Track</option>
                          <option value="exterior">Exterior Track</option>
                          <option value="interior">Interior Track</option>
                          <option value="machines">Direct / Tools</option>
                        </select>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            const cats = [...draft.categories]
                            const subs = [...cats[activeCatIdx].subCategories]
                            subs[subIdx] = {
                              ...subs[subIdx],
                              items: [
                                ...(subs[subIdx].items || []),
                                {
                                  code: `A1-${Date.now().toString().slice(-4)}`,
                                  name: 'New Product Item',
                                  spec: 'Details / dimensions / finish',
                                  price: '₹0 / unit',
                                  img: '/assets/acp/royal-champagne-101.png',
                                },
                              ],
                            }
                            cats[activeCatIdx] = { ...cats[activeCatIdx], subCategories: subs }
                            setDraft({ ...draft, categories: cats })
                          }}
                          className="inline-flex items-center gap-1 rounded-full bg-[#16794c] px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          Add Product
                        </button>
                        {(activeCategory.subCategories || []).length > 1 && (
                          <button
                            type="button"
                            onClick={() => {
                              if (!window.confirm(`Delete sub-category "${sub.label}"?`)) return
                              const cats = [...draft.categories]
                              const subs = cats[activeCatIdx].subCategories.filter(
                                (_, idx) => idx !== subIdx
                              )
                              cats[activeCatIdx] = { ...cats[activeCatIdx], subCategories: subs }
                              setDraft({ ...draft, categories: cats })
                            }}
                            className="rounded-lg p-1.5 text-red-600 hover:bg-red-50 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      {(sub.items || []).map((item, iIdx) => (
                        <div
                          key={`${item.code}-${iIdx}`}
                          className="rounded-xl border border-[#e4e2dd] bg-[#fafaf9] p-3.5 flex gap-3"
                        >
                          <div className="w-24 shrink-0 space-y-1.5">
                            <div className="h-24 w-24 rounded-lg overflow-hidden bg-white border border-[#e4e2dd]">
                              <img
                                src={item.img}
                                alt={item.name}
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <label className="block text-center rounded-md border border-[#e4e2dd] bg-white px-2 py-1 text-[10px] font-bold text-[#111111] hover:border-[#111111] cursor-pointer">
                              Upload Img
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => {
                                  const f = e.target.files?.[0]
                                  handleSingleImageUpload(f, (url) => {
                                    const cats = [...draft.categories]
                                    const subs = [...cats[activeCatIdx].subCategories]
                                    const items = [...subs[subIdx].items]
                                    items[iIdx] = { ...items[iIdx], img: url }
                                    subs[subIdx] = { ...subs[subIdx], items }
                                    cats[activeCatIdx] = { ...cats[activeCatIdx], subCategories: subs }
                                    setDraft({ ...draft, categories: cats })
                                  })
                                }}
                              />
                            </label>
                          </div>

                          <div className="flex-1 min-w-0 space-y-2">
                            <div className="flex items-center justify-between gap-2">
                              <input
                                value={item.code}
                                onChange={(e) => {
                                  const cats = [...draft.categories]
                                  const subs = [...cats[activeCatIdx].subCategories]
                                  const items = [...subs[subIdx].items]
                                  items[iIdx] = { ...items[iIdx], code: e.target.value }
                                  subs[subIdx] = { ...subs[subIdx], items }
                                  cats[activeCatIdx] = { ...cats[activeCatIdx], subCategories: subs }
                                  setDraft({ ...draft, categories: cats })
                                }}
                                placeholder="Code"
                                className="w-28 rounded-md border border-[#e4e2dd] bg-white px-2 py-1 text-[11px] font-mono text-[#16794c] font-bold"
                              />
                              <input
                                value={item.price}
                                onChange={(e) => {
                                  const cats = [...draft.categories]
                                  const subs = [...cats[activeCatIdx].subCategories]
                                  const items = [...subs[subIdx].items]
                                  items[iIdx] = { ...items[iIdx], price: e.target.value }
                                  subs[subIdx] = { ...subs[subIdx], items }
                                  cats[activeCatIdx] = { ...cats[activeCatIdx], subCategories: subs }
                                  setDraft({ ...draft, categories: cats })
                                }}
                                placeholder="Rate / Unit"
                                className="flex-1 rounded-md border border-[#e4e2dd] bg-white px-2 py-1 text-[11px] font-bold"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  const cats = [...draft.categories]
                                  const subs = [...cats[activeCatIdx].subCategories]
                                  subs[subIdx] = {
                                    ...subs[subIdx],
                                    items: subs[subIdx].items.filter((_, x) => x !== iIdx),
                                  }
                                  cats[activeCatIdx] = { ...cats[activeCatIdx], subCategories: subs }
                                  setDraft({ ...draft, categories: cats })
                                }}
                                className="text-red-600 hover:text-red-700 p-1 cursor-pointer"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <input
                              value={item.name}
                              onChange={(e) => {
                                const cats = [...draft.categories]
                                const subs = [...cats[activeCatIdx].subCategories]
                                const items = [...subs[subIdx].items]
                                items[iIdx] = { ...items[iIdx], name: e.target.value }
                                subs[subIdx] = { ...subs[subIdx], items }
                                cats[activeCatIdx] = { ...cats[activeCatIdx], subCategories: subs }
                                setDraft({ ...draft, categories: cats })
                              }}
                              placeholder="Product Name"
                              className="w-full rounded-md border border-[#e4e2dd] bg-white px-2.5 py-1.5 text-xs font-bold text-[#111111]"
                            />
                            <input
                              value={item.spec}
                              onChange={(e) => {
                                const cats = [...draft.categories]
                                const subs = [...cats[activeCatIdx].subCategories]
                                const items = [...subs[subIdx].items]
                                items[iIdx] = { ...items[iIdx], spec: e.target.value }
                                subs[subIdx] = { ...subs[subIdx], items }
                                cats[activeCatIdx] = { ...cats[activeCatIdx], subCategories: subs }
                                setDraft({ ...draft, categories: cats })
                              }}
                              placeholder="Specs / Finish / Size"
                              className="w-full rounded-md border border-[#e4e2dd] bg-white px-2.5 py-1.5 text-[11px] text-[#52524d]"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ================= TAB 4: MOVING GALLERY & BULK ZIP UPLOAD ================= */}
        {tab === 'photos' && (
          <div className="space-y-6">
            {/* Bulk / ZIP Uploader */}
            <div className="rounded-2xl border border-[#16794c]/30 bg-white p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#16794c]">
                    <Upload className="h-3.5 w-3.5" />
                    Bulk Photo &amp; .ZIP Package Uploader
                  </span>
                  <h3 className="font-display text-2xl font-extrabold text-[#111111] mt-1">
                    Upload Product Photos or a .ZIP Archive
                  </h3>
                  <p className="text-xs text-[#666660] max-w-2xl mt-1">
                    Drop a `.zip` file OR select multiple product photos at once. Enter each photo&apos;s Name, Specs, and Rate below before publishing straight to Products &amp; the Home Moving Gallery!
                  </p>
                </div>

                <label className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-3 text-xs font-extrabold uppercase tracking-[0.06em] text-white hover:bg-[#e44620] transition cursor-pointer shrink-0">
                  <ImagePlus className="h-4 w-4" />
                  {zipLoading ? 'Unpacking...' : 'Choose Photos or .ZIP'}
                  <input
                    type="file"
                    multiple
                    accept="image/*,.zip"
                    className="hidden"
                    onChange={(e) => handleBulkOrZipFiles(e.target.files)}
                  />
                </label>
              </div>

              <div className="grid gap-3 sm:grid-cols-3 rounded-xl border border-[#e4e2dd] bg-[#fafaf9] p-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-[#666660] mb-1">
                    Target Main Category
                  </label>
                  <select
                    value={zipPublishTarget.categoryId}
                    onChange={(e) => {
                      const nextCat = draft.categories.find((c) => c.id === e.target.value)
                      setZipPublishTarget({
                        ...zipPublishTarget,
                        categoryId: e.target.value,
                        subCategoryId: nextCat?.subCategories?.[0]?.id || '',
                      })
                    }}
                    className="w-full rounded-lg border border-[#e4e2dd] bg-white px-3 py-2 text-xs font-bold"
                  >
                    {(draft.categories || []).map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-[#666660] mb-1">
                    Target Sub-Category
                  </label>
                  <select
                    value={zipPublishTarget.subCategoryId}
                    onChange={(e) =>
                      setZipPublishTarget({ ...zipPublishTarget, subCategoryId: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#e4e2dd] bg-white px-3 py-2 text-xs font-bold"
                  >
                    {(zipTargetCategory?.subCategories || []).map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>

                <label className="flex items-center gap-2 text-xs font-bold text-[#111111] pt-4 sm:pt-5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={zipPublishTarget.addToMovingGallery}
                    onChange={(e) =>
                      setZipPublishTarget({
                        ...zipPublishTarget,
                        addToMovingGallery: e.target.checked,
                      })
                    }
                    className="accent-[#16794c]"
                  />
                  Also feature in Home Auto-Moving Gallery
                </label>
              </div>

              {zipQueue.length > 0 && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-[#16794c]">
                      {zipQueue.length} photo(s) staged — edit Name, Specs &amp; Rate below:
                    </span>
                    <button
                      type="button"
                      onClick={publishZipQueue}
                      disabled={zipLoading}
                      className="rounded-full bg-[#16794c] px-5 py-2.5 text-xs font-extrabold uppercase text-white hover:bg-[#12623e] cursor-pointer"
                    >
                      {zipLoading ? 'Uploading...' : `Publish All ${zipQueue.length} Live`}
                    </button>
                  </div>

                  <div className="grid gap-3 md:grid-cols-2">
                    {zipQueue.map((item, idx) => (
                      <div
                        key={item.id}
                        className="rounded-xl border border-[#e4e2dd] bg-[#fafaf9] p-3 flex gap-3"
                      >
                        <img
                          src={item.previewUrl}
                          alt={item.name}
                          className="h-24 w-24 rounded-lg object-cover bg-white shrink-0 border border-[#e4e2dd]"
                        />
                        <div className="flex-1 min-w-0 space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <input
                              value={item.name}
                              onChange={(e) => {
                                const next = [...zipQueue]
                                next[idx] = { ...next[idx], name: e.target.value }
                                setZipQueue(next)
                              }}
                              placeholder="Product / Photo Name *"
                              className="flex-1 rounded-md border border-[#e4e2dd] bg-white px-2.5 py-1 text-xs font-bold"
                            />
                            <button
                              type="button"
                              onClick={() => setZipQueue(zipQueue.filter((q) => q.id !== item.id))}
                              className="text-red-600 p-1 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <input
                            value={item.spec}
                            onChange={(e) => {
                              const next = [...zipQueue]
                              next[idx] = { ...next[idx], spec: e.target.value }
                              setZipQueue(next)
                            }}
                            placeholder="Details / Specs"
                            className="w-full rounded-md border border-[#e4e2dd] bg-white px-2.5 py-1 text-[11px]"
                          />
                          <div className="grid grid-cols-2 gap-1.5">
                            <input
                              value={item.code}
                              onChange={(e) => {
                                const next = [...zipQueue]
                                next[idx] = { ...next[idx], code: e.target.value }
                                setZipQueue(next)
                              }}
                              placeholder="Code"
                              className="rounded-md border border-[#e4e2dd] bg-white px-2 py-1 text-[11px] font-mono"
                            />
                            <input
                              value={item.price}
                              onChange={(e) => {
                                const next = [...zipQueue]
                                next[idx] = { ...next[idx], price: e.target.value }
                                setZipQueue(next)
                              }}
                              placeholder="Price / Rate"
                              className="rounded-md border border-[#e4e2dd] bg-white px-2 py-1 text-[11px]"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Existing Moving Gallery Cards */}
            <div className="rounded-2xl border border-[#e4e2dd] bg-white p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-xl font-extrabold text-[#111111]">
                    Home Page Auto-Moving &amp; Shuffling Gallery ({(draft.movingGallery || []).length})
                  </h3>
                  <p className="text-xs text-[#666660]">
                    These photos scroll smoothly right below the A-ONE ALUMINIUM Home Banner and shuffle automatically.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const next = [...(draft.movingGallery || [])]
                    next.unshift({
                      id: `gal-${Date.now()}`,
                      title: 'New Product Highlight',
                      category: 'ACP',
                      price: 'Starting ₹55 / sq.ft',
                      img: '/assets/acp/royal-champagne-101.png',
                    })
                    setDraft({ ...draft, movingGallery: next })
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-4 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Gallery Photo
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {(draft.movingGallery || []).map((item, idx) => (
                  <div
                    key={item.id || idx}
                    className="rounded-xl border border-[#e4e2dd] bg-[#fafaf9] p-3 flex gap-3"
                  >
                    <div className="w-20 shrink-0 space-y-1.5">
                      <img
                        src={item.img}
                        alt={item.title}
                        className="h-20 w-20 rounded-lg object-cover bg-white border border-[#e4e2dd]"
                      />
                      <label className="block text-center rounded-md border border-[#e4e2dd] bg-white px-1.5 py-1 text-[10px] font-bold cursor-pointer">
                        Replace
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0]
                            handleSingleImageUpload(f, (url) => {
                              const next = [...draft.movingGallery]
                              next[idx] = { ...next[idx], img: url }
                              setDraft({ ...draft, movingGallery: next })
                            })
                          }}
                        />
                      </label>
                    </div>
                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex justify-between gap-1">
                        <input
                          value={item.title}
                          onChange={(e) => {
                            const next = [...draft.movingGallery]
                            next[idx] = { ...next[idx], title: e.target.value }
                            setDraft({ ...draft, movingGallery: next })
                          }}
                          className="w-full rounded-md border border-[#e4e2dd] bg-white px-2 py-1 text-xs font-bold"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setDraft({
                              ...draft,
                              movingGallery: draft.movingGallery.filter((_, j) => j !== idx),
                            })
                          }
                          className="text-red-600 p-1 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <input
                        value={item.category}
                        onChange={(e) => {
                          const next = [...draft.movingGallery]
                          next[idx] = { ...next[idx], category: e.target.value }
                          setDraft({ ...draft, movingGallery: next })
                        }}
                        placeholder="Category Badge"
                        className="w-full rounded-md border border-[#e4e2dd] bg-white px-2 py-1 text-[11px]"
                      />
                      <input
                        value={item.price}
                        onChange={(e) => {
                          const next = [...draft.movingGallery]
                          next[idx] = { ...next[idx], price: e.target.value }
                          setDraft({ ...draft, movingGallery: next })
                        }}
                        placeholder="Price / Unit"
                        className="w-full rounded-md border border-[#e4e2dd] bg-white px-2 py-1 text-[11px] font-semibold text-[#16794c]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 5: A1 AI & FAQS ================= */}
        {tab === 'ai' && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-[#e4e2dd] bg-white p-6 space-y-4">
              <h3 className="font-display text-xl font-extrabold text-[#111111]">
                A1 AI Chatbot Personality &amp; Quick Chips
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#666660] mb-1">
                    Assistant Name
                  </label>
                  <input
                    value={draft.aiConfig?.botName || 'A1 AI'}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        aiConfig: { ...draft.aiConfig, botName: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#666660] mb-1">
                    Quick Chips (comma separated)
                  </label>
                  <input
                    value={(draft.aiConfig?.quickChips || []).join(', ')}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        aiConfig: {
                          ...draft.aiConfig,
                          quickChips: e.target.value
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        },
                      })
                    }
                    className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold uppercase text-[#666660] mb-1">
                    Opening Welcome Message
                  </label>
                  <textarea
                    rows={3}
                    value={draft.aiConfig?.welcomeText || ''}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        aiConfig: { ...draft.aiConfig, welcomeText: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#e4e2dd] bg-white p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-xl font-extrabold text-[#111111]">
                    Teach A1 AI New Custom Answers
                  </h3>
                  <p className="text-xs text-[#666660]">
                    When a customer types any matching keyword, A1 AI replies with your answer immediately.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const rules = [...(draft.aiConfig?.customFaqs || [])]
                    rules.push({
                      id: `rule-${Date.now()}`,
                      keywords: 'new keyword, warranty, delivery',
                      answer: 'Custom showroom response goes here.',
                      whatsappTopic: 'Customer Inquiry',
                    })
                    setDraft({
                      ...draft,
                      aiConfig: { ...draft.aiConfig, customFaqs: rules },
                    })
                  }}
                  className="inline-flex items-center gap-1 rounded-full bg-[#16794c] px-4 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add AI Answer Rule
                </button>
              </div>

              <div className="space-y-3">
                {(draft.aiConfig?.customFaqs || []).map((rule, idx) => (
                  <div
                    key={rule.id || idx}
                    className="rounded-xl border border-[#e4e2dd] bg-[#fafaf9] p-4 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <input
                        value={rule.keywords}
                        onChange={(e) => {
                          const rules = [...draft.aiConfig.customFaqs]
                          rules[idx] = { ...rules[idx], keywords: e.target.value }
                          setDraft({ ...draft, aiConfig: { ...draft.aiConfig, customFaqs: rules } })
                        }}
                        placeholder="Trigger Keywords (comma separated)"
                        className="flex-1 rounded-lg border border-[#e4e2dd] bg-white px-3 py-1.5 text-xs font-semibold"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const rules = draft.aiConfig.customFaqs.filter((_, j) => j !== idx)
                          setDraft({ ...draft, aiConfig: { ...draft.aiConfig, customFaqs: rules } })
                        }}
                        className="text-red-600 p-1 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      value={rule.answer}
                      onChange={(e) => {
                        const rules = [...draft.aiConfig.customFaqs]
                        rules[idx] = { ...rules[idx], answer: e.target.value }
                        setDraft({ ...draft, aiConfig: { ...draft.aiConfig, customFaqs: rules } })
                      }}
                      className="w-full rounded-lg border border-[#e4e2dd] bg-white px-3 py-2 text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 6: BACKUP, EXCEL EXPORT & PASSWORD ================= */}
        {tab === 'backup' && (
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-[#e4e2dd] bg-white p-6 space-y-4">
              <h3 className="font-display text-xl font-extrabold text-[#111111]">
                Download Spreadsheet &amp; Backups
              </h3>
              <p className="text-xs text-[#666660] leading-relaxed">
                Export your entire catalog (Categories, Sub-Categories, Products, Moving Gallery, Founder details, and Visitor Analytics) as a clean multi-sheet Excel workbook or full JSON backup.
              </p>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleExportExcel}
                  className="inline-flex items-center gap-2 rounded-full bg-[#16794c] px-5 py-3 text-xs font-extrabold uppercase tracking-[0.06em] text-white hover:bg-[#12623e] transition cursor-pointer"
                >
                  <FileSpreadsheet className="h-4 w-4" />
                  Download Excel (.xlsx)
                </button>
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="inline-flex items-center gap-2 rounded-full border border-[#e4e2dd] bg-[#fafaf9] px-5 py-3 text-xs font-bold text-[#111111] hover:border-[#111111] transition cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  Export JSON Backup
                </button>
              </div>

              <div className="border-t border-[#e4e2dd] pt-4 flex flex-wrap items-center justify-between gap-3">
                <label className="inline-flex items-center gap-2 rounded-full border border-[#e4e2dd] bg-white px-4 py-2 text-xs font-bold text-[#111111] hover:border-[#111111] cursor-pointer">
                  <Upload className="h-3.5 w-3.5" />
                  Restore from JSON File
                  <input type="file" accept=".json" className="hidden" onChange={handleImportJson} />
                </label>

                <button
                  type="button"
                  onClick={async () => {
                    if (!window.confirm('Reset website content to default A-One catalog?')) return
                    const fresh = await resetCms(token)
                    setDraft(JSON.parse(JSON.stringify(fresh)))
                    notify('Reset to clean default A-1 Almino catalog.')
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-4 py-2 text-xs font-bold text-red-700 hover:bg-red-100 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Default Data
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-[#e4e2dd] bg-white p-6 space-y-4">
              <div className="flex items-center gap-2">
                <KeyRound className="h-5 w-5 text-[#16794c]" />
                <h3 className="font-display text-xl font-extrabold text-[#111111]">
                  Change Owner Password
                </h3>
              </div>
              <form onSubmit={handleChangePassword} className="space-y-3">
                <input
                  type="password"
                  required
                  value={curPass}
                  onChange={(e) => setCurPass(e.target.value)}
                  placeholder="Current Password (default: A1Almino@2026)"
                  className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3.5 py-2.5 text-sm"
                />
                <input
                  type="password"
                  required
                  value={newPass}
                  onChange={(e) => setNewPass(e.target.value)}
                  placeholder="New Password (min 6 characters)"
                  className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3.5 py-2.5 text-sm"
                />
                <input
                  type="password"
                  required
                  value={confirmPass}
                  onChange={(e) => setConfirmPass(e.target.value)}
                  placeholder="Confirm New Password"
                  className="w-full rounded-xl border border-[#e4e2dd] bg-[#fafaf9] px-3.5 py-2.5 text-sm"
                />
                {passMsg && <p className="text-xs font-bold text-[#16794c]">{passMsg}</p>}
                <button
                  type="submit"
                  className="rounded-full bg-[#111111] px-6 py-2.5 text-xs font-extrabold uppercase tracking-[0.06em] text-white hover:bg-[#e44620] transition cursor-pointer"
                >
                  Update Password
                </button>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
