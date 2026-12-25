import { useEffect, useState } from 'react'
import { Navbar } from './components/Navbar'
import { HomePage } from './components/HomePage'
import { ProductsPage } from './components/ProductsPage'
import { ContactPage } from './components/ContactPage'
import { Footer } from './components/Footer'
import { Modals } from './components/Modals'
import { ChatAssistant } from './components/ChatAssistant'
import { AdminPanel } from './components/AdminPanel'
import { useCms } from './context/CmsContext'

function getInitialRoute() {
  if (typeof window === 'undefined') return 'home'
  const p = window.location.pathname.toLowerCase().replace(/\/+$/, '')
  const h = window.location.hash.toLowerCase()
  const q = window.location.search.toLowerCase()
  if (p === '/admin' || p === '/admin.html' || h === '#/admin' || h === '#admin' || q.includes('admin=1')) {
    return 'admin'
  }
  if (p === '/products' || h === '#/products') return 'products'
  if (p === '/contact' || h === '#/contact') return 'contact'
  return 'home'
}

function getInitialProductState() {
  if (typeof window === 'undefined') return { cat: 'profile', type: 'all' }
  const params = new URLSearchParams(window.location.search)
  return {
    cat: params.get('cat') || 'profile',
    type: params.get('type') || 'all',
  }
}

export default function App() {
  const { trackEvent } = useCms()
  const initialProd = getInitialProductState()
  const [route, setRoute] = useState(getInitialRoute)
  const [activeCategoryId, setActiveCategoryId] = useState(initialProd.cat)
  const [activeMaterialType, setActiveMaterialType] = useState(initialProd.type)
  const [activeSubId, setActiveSubId] = useState('all')
  const [highlightedCode, setHighlightedCode] = useState(null)
  const [mediaModal, setMediaModal] = useState(null)
  const [certOpen, setCertOpen] = useState(false)

  useEffect(() => {
    const sync = () => setRoute(getInitialRoute())
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault()
        window.history.pushState({}, '', '/admin')
        setRoute('admin')
      }
    }
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  // Track page visits & visible section views automatically (outside /admin)
  useEffect(() => {
    if (route === 'admin') return
    trackEvent('visit', `/${route === 'home' ? '' : route}`)

    const seen = new Set()
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const label = entry.target.getAttribute('data-track-section')
            if (label && !seen.has(label)) {
              seen.add(label)
              trackEvent('section', label)
            }
          }
        })
      },
      { threshold: 0.3 }
    )
    const timer = setTimeout(() => {
      document.querySelectorAll('[data-track-section]').forEach((el) => io.observe(el))
    }, 100)
    return () => {
      clearTimeout(timer)
      io.disconnect()
    }
  }, [route, trackEvent])

  const navigatePage = (nextPage, opts = {}) => {
    let url = nextPage === 'home' ? '/' : `/${nextPage}`
    if (nextPage === 'products' && opts.cat) {
      const sp = new URLSearchParams()
      sp.set('cat', opts.cat)
      if (opts.type && opts.type !== 'all') sp.set('type', opts.type)
      url = `/products?${sp.toString()}`
    }
    window.history.pushState({}, '', url)
    setRoute(nextPage)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleChatNavigate = ({ page, categoryId, materialType, subId, itemCode, openCert }) => {
    if (openCert) {
      setCertOpen(true)
      return
    }
    if (categoryId) setActiveCategoryId(categoryId)
    if (materialType) setActiveMaterialType(materialType)
    else if (categoryId) setActiveMaterialType('all')
    if (subId) setActiveSubId(subId)
    if (itemCode) {
      setHighlightedCode(itemCode)
      setTimeout(() => setHighlightedCode(null), 2600)
    }
    if (page) {
      navigatePage(page, { cat: categoryId, type: materialType })
    }
    setTimeout(() => {
      if (itemCode) {
        const el = document.getElementById(`catalog-item-${itemCode}`)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' })
          return
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }, 120)
  }

  if (route === 'admin') {
    return <AdminPanel onExitAdmin={() => navigatePage('home')} />
  }

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[#fafaf9] text-[#111111] flex flex-col">
      <Navbar currentPage={route} onNavigatePage={navigatePage} />

      <main className="flex-1 w-full max-w-full overflow-x-clip">
        {route === 'home' && (
          <HomePage
            onNavigatePage={navigatePage}
            onOpenCategory={(catId, materialType = 'all') => {
              setActiveCategoryId(catId)
              setActiveMaterialType(materialType)
              setActiveSubId('all')
              navigatePage('products', { cat: catId, type: materialType })
            }}
            onOpenMedia={(m) => setMediaModal(m)}
            onOpenCerts={() => setCertOpen(true)}
          />
        )}

        {route === 'products' && (
          <ProductsPage
            activeCategoryId={activeCategoryId}
            onCategoryChange={(catId) => {
              setActiveCategoryId(catId)
              setActiveMaterialType('all')
              setActiveSubId('all')
              navigatePage('products', { cat: catId, type: 'all' })
            }}
            activeMaterialType={activeMaterialType}
            onMaterialTypeChange={(t) => {
              setActiveMaterialType(t)
              setActiveSubId('all')
              navigatePage('products', { cat: activeCategoryId, type: t })
            }}
            activeSubId={activeSubId}
            onSubChange={setActiveSubId}
            highlightedCode={highlightedCode}
            onOpenMedia={(m) => setMediaModal(m)}
          />
        )}

        {route === 'contact' && <ContactPage />}
      </main>

      <Footer
        onNavigatePage={navigatePage}
        onOpenCerts={() => setCertOpen(true)}
        onSecretAdminTrigger={() => navigatePage('admin')}
      />

      <Modals
        mediaModal={mediaModal}
        certOpen={certOpen}
        onCloseAll={() => {
          setMediaModal(null)
          setCertOpen(false)
        }}
      />

      {/* 4-Button Bottom Floating Dock: WhatsApp · Call · Location · Ask AI */}
      <ChatAssistant onNavigate={handleChatNavigate} />
    </div>
  )
}
