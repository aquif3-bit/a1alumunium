import { useEffect, useState } from 'react'
import {
  Activity,
  Bot,
  Download,
  Eye,
  MapPin,
  MessageCircle,
  Monitor,
  MousePointerClick,
  Phone,
  RefreshCw,
  Smartphone,
  Trash2,
} from 'lucide-react'
import { useCms } from '../context/CmsContext'

export function AdminAnalytics({ adminToken }) {
  const { getLocalAnalytics } = useCms()
  const [summary, setSummary] = useState(null)
  const [loading, setLoading] = useState(true)

  const loadSummary = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/analytics/summary', {
        headers: adminToken ? { 'x-admin-token': adminToken } : {},
      })
      if (res.ok) {
        const json = await res.json()
        if (json?.summary) {
          setSummary(json.summary)
          setLoading(false)
          return
        }
      }
    } catch {
      // fallback to localStorage metrics on static hosting
    }
    const local = getLocalAnalytics()
    setSummary({
      totalVisits: local.totalVisits || 0,
      uniqueCount: local.uniqueVisitors?.length || 0,
      devices: local.devices || { mobile: 0, desktop: 0 },
      dailyVisits: local.dailyVisits || {},
      sections: local.sections || {},
      categories: local.categories || {},
      products: local.products || {},
      actions: local.actions || {},
      chatQueries: local.chatQueries || {},
      recentEvents: local.recentEvents || [],
    })
    setLoading(false)
  }

  useEffect(() => {
    loadSummary()
  }, [adminToken])

  const resetAnalytics = async () => {
    if (!window.confirm('Clear all visitor & click tracking counters?')) return
    localStorage.removeItem('a1_almino_analytics_v1')
    try {
      await fetch('/api/analytics/reset', {
        method: 'POST',
        headers: adminToken ? { 'x-admin-token': adminToken } : {},
      })
    } catch {
      // ignore on static hosting
    }
    loadSummary()
  }

  if (loading || !summary) {
    return (
      <div className="rounded-2xl border border-[#e4e2dd] bg-white p-8 text-center text-sm text-[#666660]">
        Loading live audience insights...
      </div>
    )
  }

  const actions = summary.actions || {}
  const totalEngagements =
    (actions.whatsappClicks || 0) +
    (actions.chatOpens || 0) +
    (actions.quoteSubmits || 0) +
    (actions.callClicks || 0) +
    (actions.mapClicks || 0) +
    (actions.catalogDownloads || 0)

  const desktopCount = summary.devices?.desktop || 0
  const mobileCount = summary.devices?.mobile || 0
  const totalDev = Math.max(1, desktopCount + mobileCount)
  const mobilePct = Math.round((mobileCount / totalDev) * 100)
  const desktopPct = 100 - mobilePct

  const sectionEntries = Object.entries(summary.sections || {}).sort((a, b) => b[1] - a[1])
  const maxSection = Math.max(1, ...sectionEntries.map((s) => s[1]))

  const categoryEntries = Object.entries(summary.categories || {}).sort((a, b) => b[1] - a[1])
  const productEntries = Object.entries(summary.products || {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
  const chatQueryEntries = Object.entries(summary.chatQueries || {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
  const dailyEntries = Object.entries(summary.dailyVisits || {}).slice(-7)
  const maxDaily = Math.max(1, ...dailyEntries.map((d) => d[1]))

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-2xl font-extrabold text-[#111111] tracking-tight">
            Audience &amp; Engagement Insights
          </h3>
          <p className="text-xs text-[#666660]">
            Real-time view of visitor traffic, catalog downloads, top products, A1 AI chats, and WhatsApp/Call taps.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={loadSummary}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#e4e2dd] bg-white px-3.5 py-2 text-xs font-bold text-[#111111] hover:border-[#111111] transition cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh
          </button>
          <button
            type="button"
            onClick={resetAnalytics}
            className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-bold text-red-700 hover:bg-red-100 transition cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Reset Stats
          </button>
        </div>
      </div>

      {/* KPI Bento Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
        {[
          {
            label: 'Total Visits',
            val: summary.totalVisits || 0,
            sub: `${summary.uniqueCount || 0} unique visitors`,
            icon: Eye,
            accent: 'text-[#111111]',
          },
          {
            label: 'Catalog PDF',
            val: actions.catalogDownloads || 0,
            sub: 'Brochure downloads',
            icon: Download,
            accent: 'text-[#e44620]',
          },
          {
            label: 'A1 AI Chats',
            val: `${actions.chatOpens || 0} / ${actions.chatMessages || 0}`,
            sub: 'Opens / Questions',
            icon: Bot,
            accent: 'text-[#111111]',
          },
          {
            label: 'WhatsApp',
            val: actions.whatsappClicks || 0,
            sub: 'Direct WA taps',
            icon: MessageCircle,
            accent: 'text-[#16794c]',
          },
          {
            label: 'Email & Calls',
            val: `${actions.quoteSubmits || 0} / ${actions.callClicks || 0}`,
            sub: 'Forms / Phone taps',
            icon: Phone,
            accent: 'text-[#111111]',
          },
          {
            label: 'Total Actions',
            val: totalEngagements,
            sub: `${actions.mapClicks || 0} Map taps`,
            icon: MapPin,
            accent: 'text-[#16794c]',
          },
        ].map((kpi) => {
          const Icon = kpi.icon
          return (
            <div
              key={kpi.label}
              className="rounded-2xl border border-[#e4e2dd] bg-white p-4 space-y-1.5 shadow-xs"
            >
              <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#666660]">
                <span>{kpi.label}</span>
                <Icon className="h-3.5 w-3.5 text-[#16794c]" />
              </div>
              <div className={`font-display text-2xl font-extrabold tabular-nums ${kpi.accent}`}>
                {kpi.val}
              </div>
              <div className="text-[11px] text-[#666660]">{kpi.sub}</div>
            </div>
          )
        })}
      </div>

      {/* Charts Row */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-[#e4e2dd] bg-white p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#111111] flex items-center gap-2">
              <MousePointerClick className="h-4 w-4 text-[#16794c]" />
              Where Your Visitors Scroll (Section Reach)
            </h4>
            <span className="text-[11px] text-[#666660]">Views per section</span>
          </div>

          {sectionEntries.length === 0 ? (
            <p className="text-xs text-[#666660] py-6">
              Browse the live home page to record section scroll views automatically.
            </p>
          ) : (
            <div className="space-y-3">
              {sectionEntries.map(([name, count]) => {
                const pct = Math.max(8, Math.round((count / maxSection) * 100))
                return (
                  <div key={name} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#111111]">{name}</span>
                      <span className="font-mono text-[#16794c] font-bold">{count} views</span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-[#f3f2ef] overflow-hidden border border-[#e4e2dd]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#16794c]/70 to-[#16794c] transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl border border-[#e4e2dd] bg-white p-5 space-y-4">
            <h4 className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#111111]">
              Visitor Devices (Phone vs Desktop)
            </h4>
            <div className="h-3.5 w-full rounded-full bg-[#f3f2ef] overflow-hidden flex border border-[#e4e2dd]">
              <div
                className="h-full bg-[#16794c]"
                style={{ width: `${mobilePct}%` }}
                title={`Mobile: ${mobilePct}%`}
              />
              <div
                className="h-full bg-[#111111]"
                style={{ width: `${desktopPct}%` }}
                title={`Desktop: ${desktopPct}%`}
              />
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 text-[#16794c] font-bold">
                <Smartphone className="h-3.5 w-3.5" />
                Mobile: {mobileCount} ({mobilePct}%)
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#111111] font-bold">
                <Monitor className="h-3.5 w-3.5" />
                Desktop: {desktopCount} ({desktopPct}%)
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-[#e4e2dd] bg-white p-5 space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#111111]">
              Daily Visits (Last 7 Days)
            </h4>
            {dailyEntries.length === 0 ? (
              <p className="text-xs text-[#666660]">No visits logged yet.</p>
            ) : (
              <div className="flex items-end gap-2 h-28 pt-3">
                {dailyEntries.map(([day, cnt]) => {
                  const hPct = Math.max(12, Math.round((cnt / maxDaily) * 100))
                  return (
                    <div
                      key={day}
                      className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end"
                    >
                      <span className="text-[10px] font-bold text-[#111111]">{cnt}</span>
                      <div
                        className="w-full rounded-t bg-[#16794c]/85"
                        style={{ height: `${hPct}%` }}
                      />
                      <span className="text-[9px] text-[#666660] truncate max-w-full">
                        {day.slice(5)}
                      </span>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom 3 Columns */}
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="rounded-2xl border border-[#e4e2dd] bg-white p-5 space-y-3">
          <h4 className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#111111]">
            Most Clicked Products
          </h4>
          {productEntries.length === 0 ? (
            <p className="text-xs text-[#666660]">Product clicks appear here automatically.</p>
          ) : (
            <ul className="divide-y divide-[#f3f2ef] text-xs">
              {productEntries.map(([name, cnt]) => (
                <li key={name} className="py-2 flex items-center justify-between gap-2">
                  <span className="text-[#111111] font-medium truncate">{name}</span>
                  <span className="rounded-full bg-[#16794c]/10 px-2 py-0.5 text-[10px] font-bold text-[#16794c] shrink-0">
                    {cnt}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-[#e4e2dd] bg-white p-5 space-y-4">
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#111111] mb-2">
              Category Interest
            </h4>
            {categoryEntries.length === 0 ? (
              <p className="text-xs text-[#666660]">No category clicks yet.</p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {categoryEntries.map(([cat, cnt]) => (
                  <span
                    key={cat}
                    className="rounded-full border border-[#e4e2dd] bg-[#f3f2ef] px-2.5 py-1 text-[11px] font-semibold text-[#111111]"
                  >
                    {cat} · <span className="text-[#16794c] font-bold">{cnt}</span>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-[#e4e2dd] pt-3">
            <h4 className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#111111] mb-2">
              Top Questions Asked to A1 AI
            </h4>
            {chatQueryEntries.length === 0 ? (
              <p className="text-xs text-[#666660]">No AI questions recorded yet.</p>
            ) : (
              <ul className="space-y-1.5 text-xs text-[#333330]">
                {chatQueryEntries.map(([q, cnt]) => (
                  <li key={q} className="flex items-center justify-between gap-2">
                    <span className="truncate">“{q}”</span>
                    <span className="text-[10px] font-bold text-[#16794c] shrink-0">{cnt}×</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-[#e4e2dd] bg-white p-5 space-y-3">
          <h4 className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#111111] flex items-center gap-2">
            <Activity className="h-3.5 w-3.5 text-[#16794c]" />
            Recent Visitor Activity
          </h4>
          {(summary.recentEvents || []).length === 0 ? (
            <p className="text-xs text-[#666660]">Recent clicks and visits appear here.</p>
          ) : (
            <ul className="space-y-2 text-[11px] max-h-56 overflow-y-auto pr-1">
              {(summary.recentEvents || []).slice(0, 14).map((ev, i) => (
                <li
                  key={i}
                  className="flex items-center justify-between gap-2 border-b border-[#f3f2ef] pb-1.5"
                >
                  <span className="text-[#111111] truncate">
                    <span className="uppercase text-[9px] font-bold text-[#16794c] mr-1.5">
                      {ev.type}
                    </span>
                    {ev.target || ev.device}
                  </span>
                  <span className="text-[10px] text-[#666660] shrink-0">
                    {ev.at
                      ? new Date(ev.at).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })
                      : ''}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
