import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'

const DEFAULT_PASS = 'A1Almino@2026'

function hashPass(password, salt) {
  return crypto.scryptSync(password, salt, 32).toString('hex')
}

function readJson(filePath, fallback) {
  try {
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, 'utf8'))
    }
  } catch {
    // ignore corrupt read and return fallback
  }
  return fallback
}

function writeJsonAtomic(filePath, obj) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  const tmp = `${filePath}.tmp`
  fs.writeFileSync(tmp, JSON.stringify(obj, null, 2), 'utf8')
  fs.renameSync(tmp, filePath)
}

function readBody(req, limitBytes = 25 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = []
    let size = 0
    req.on('data', (chunk) => {
      size += chunk.length
      if (size > limitBytes) {
        reject(new Error('Payload too large'))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    req.on('error', reject)
  })
}

function defaultAnalytics() {
  return {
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
    },
    chatQueries: {},
    recentEvents: [],
  }
}

export function cmsApiPlugin() {
  const tokens = new Set()

  return {
    name: 'a1-almino-cms-api',
    closeBundle() {
      const outDir = path.resolve(process.cwd(), 'dist')
      const idx = path.join(outDir, 'index.html')
      const adminDir = path.join(outDir, 'admin')
      if (fs.existsSync(idx)) {
        fs.mkdirSync(adminDir, { recursive: true })
        fs.copyFileSync(idx, path.join(adminDir, 'index.html'))
        fs.copyFileSync(idx, path.join(outDir, 'admin.html'))
      }
    },
    configureServer(server) {
      const root = server.config.root
      const storeDir = path.join(root, '.cms-store')
      const cmsDataPath = path.join(storeDir, 'cms-data.json')
      const authPath = path.join(storeDir, 'cms-auth.json')
      const analyticsPath = path.join(storeDir, 'cms-analytics.json')
      const uploadsDir = path.join(root, 'public', 'assets', 'uploads')

      if (!fs.existsSync(authPath)) {
        const salt = crypto.randomBytes(16).toString('hex')
        writeJsonAtomic(authPath, {
          salt,
          hash: hashPass(DEFAULT_PASS, salt),
          updatedAt: new Date().toISOString(),
        })
      }

      if (!fs.existsSync(analyticsPath)) {
        writeJsonAtomic(analyticsPath, defaultAnalytics())
      }

      const sendJson = (res, status, payload) => {
        res.statusCode = status
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify(payload))
      }

      const requireAuth = (req, res) => {
        const token = req.headers['x-admin-token']
        if (!token || !tokens.has(token)) {
          sendJson(res, 401, { ok: false, error: 'Unauthorized' })
          return false
        }
        return true
      }

      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith('/api/')) return next()

        const urlPath = req.url.split('?')[0]

        try {
          if (req.method === 'GET' && urlPath === '/api/cms') {
            const data = readJson(cmsDataPath, null)
            return sendJson(res, 200, { ok: true, data })
          }

          if (req.method === 'POST' && urlPath === '/api/cms/auth/login') {
            const raw = await readBody(req)
            const { password } = JSON.parse(raw || '{}')
            const auth = readJson(authPath, null)
            if (!auth || !password) {
              return sendJson(res, 401, { ok: false, error: 'Invalid credentials' })
            }
            const candidate = hashPass(String(password), auth.salt)
            if (candidate !== auth.hash) {
              return sendJson(res, 401, { ok: false, error: 'Incorrect password' })
            }
            const token = crypto.randomBytes(24).toString('hex')
            tokens.add(token)
            return sendJson(res, 200, { ok: true, token })
          }

          if (req.method === 'POST' && urlPath === '/api/cms/auth/check') {
            const token = req.headers['x-admin-token']
            return sendJson(res, 200, { ok: Boolean(token && tokens.has(token)) })
          }

          if (req.method === 'POST' && urlPath === '/api/cms/auth/change-password') {
            if (!requireAuth(req, res)) return
            const raw = await readBody(req)
            const { currentPassword, newPassword } = JSON.parse(raw || '{}')
            const auth = readJson(authPath, null)
            if (!auth || hashPass(String(currentPassword || ''), auth.salt) !== auth.hash) {
              return sendJson(res, 400, { ok: false, error: 'Current password is incorrect' })
            }
            if (!newPassword || String(newPassword).length < 4) {
              return sendJson(res, 400, { ok: false, error: 'New password must be at least 4 characters' })
            }
            const salt = crypto.randomBytes(16).toString('hex')
            writeJsonAtomic(authPath, {
              salt,
              hash: hashPass(String(newPassword), salt),
              updatedAt: new Date().toISOString(),
            })
            return sendJson(res, 200, { ok: true })
          }

          if (req.method === 'POST' && urlPath === '/api/cms/save') {
            if (!requireAuth(req, res)) return
            const raw = await readBody(req)
            const { data } = JSON.parse(raw || '{}')
            if (!data || typeof data !== 'object') {
              return sendJson(res, 400, { ok: false, error: 'Invalid payload' })
            }
            writeJsonAtomic(cmsDataPath, data)
            return sendJson(res, 200, { ok: true })
          }

          if (req.method === 'POST' && urlPath === '/api/cms/upload') {
            if (!requireAuth(req, res)) return
            const raw = await readBody(req, 30 * 1024 * 1024)
            const { filename, dataUrl } = JSON.parse(raw || '{}')
            if (!filename || !dataUrl) {
              return sendJson(res, 400, { ok: false, error: 'Missing file data' })
            }
            const match = String(dataUrl).match(/^data:image\/([a-zA-Z0-9+]+);base64,(.+)$/)
            if (!match) {
              return sendJson(res, 400, { ok: false, error: 'Invalid image format' })
            }
            const ext = match[1].replace('jpeg', 'jpg')
            const base = path
              .basename(filename, path.extname(filename))
              .replace(/[^a-zA-Z0-9_-]/g, '-')
              .toLowerCase()
              .slice(0, 48)
            const finalName = `${Date.now()}-${base || 'photo'}.${ext}`
            fs.mkdirSync(uploadsDir, { recursive: true })
            fs.writeFileSync(path.join(uploadsDir, finalName), Buffer.from(match[2], 'base64'))
            return sendJson(res, 200, { ok: true, url: `/assets/uploads/${finalName}` })
          }

          if (req.method === 'POST' && urlPath === '/api/analytics/event') {
            const raw = await readBody(req, 256 * 1024)
            const evt = JSON.parse(raw || '{}')
            const db = readJson(analyticsPath, defaultAnalytics())
            const today = new Date().toISOString().slice(0, 10)

            if (evt.type === 'visit') {
              db.totalVisits = (db.totalVisits || 0) + 1
              db.dailyVisits[today] = (db.dailyVisits[today] || 0) + 1
              if (evt.visitorId && !db.uniqueVisitors.includes(evt.visitorId)) {
                db.uniqueVisitors.push(evt.visitorId)
                if (db.uniqueVisitors.length > 5000) db.uniqueVisitors.shift()
              }
              const dev = evt.device === 'mobile' ? 'mobile' : 'desktop'
              db.devices[dev] = (db.devices[dev] || 0) + 1
            } else if (evt.type === 'section' && evt.target) {
              db.sections[evt.target] = (db.sections[evt.target] || 0) + 1
            } else if (evt.type === 'category' && evt.target) {
              db.categories[evt.target] = (db.categories[evt.target] || 0) + 1
            } else if (evt.type === 'product' && evt.target) {
              db.products[evt.target] = (db.products[evt.target] || 0) + 1
            } else if (evt.type === 'action' && evt.target) {
              db.actions[evt.target] = (db.actions[evt.target] || 0) + 1
              if (evt.type === 'action' && evt.query) {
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

            writeJsonAtomic(analyticsPath, db)
            return sendJson(res, 200, { ok: true })
          }

          if (req.method === 'GET' && urlPath === '/api/analytics/summary') {
            if (!requireAuth(req, res)) return
            const db = readJson(analyticsPath, defaultAnalytics())
            return sendJson(res, 200, {
              ok: true,
              summary: {
                ...db,
                uniqueCount: db.uniqueVisitors?.length || 0,
              },
            })
          }

          if (req.method === 'POST' && urlPath === '/api/analytics/reset') {
            if (!requireAuth(req, res)) return
            writeJsonAtomic(analyticsPath, defaultAnalytics())
            return sendJson(res, 200, { ok: true })
          }

          return sendJson(res, 404, { ok: false, error: 'Not found' })
        } catch (err) {
          return sendJson(res, 500, { ok: false, error: err.message })
        }
      })
    },
  }
}
