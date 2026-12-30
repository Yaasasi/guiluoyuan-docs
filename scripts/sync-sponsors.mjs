import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'

const AFDIAN_API_URL = 'https://afdian.com/api/open/query-sponsor'
const OUT_FILE = path.resolve('data/sponsors.json')
const MAX_PAGES = 20

function loadLocalEnv() {
  const envPath = path.resolve('.env.local')
  if (!fs.existsSync(envPath)) return
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/)
  for (const raw of lines) {
    const line = raw.trim()
    if (!line || line.startsWith('#')) continue
    const idx = line.indexOf('=')
    if (idx <= 0) continue
    const key = line.slice(0, idx).trim()
    const val = line.slice(idx + 1).trim()
    if (!process.env[key]) {
      process.env[key] = val
    }
  }
}

function createSign({ token, userId, paramsStr, ts }) {
  const raw = `${token}params${paramsStr}ts${ts}user_id${userId}`
  return crypto.createHash('md5').update(raw, 'utf8').digest('hex')
}

async function fetchSponsorPage({ userId, token, page }) {
  const ts = Math.floor(Date.now() / 1000)
  const paramsStr = JSON.stringify({ page })
  const sign = createSign({ token, userId, paramsStr, ts })

  const res = await fetch(AFDIAN_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      user_id: userId,
      params: paramsStr,
      ts,
      sign
    })
  })

  if (!res.ok) {
    throw new Error(`Afdian API HTTP error: ${res.status}`)
  }

  const json = await res.json()
  if (json?.ec !== 200) {
    throw new Error(json?.em || `Afdian API error code: ${json?.ec}`)
  }

  return json.data || {}
}

async function main() {
  loadLocalEnv()
  const userId = process.env.AFDIAN_USER_ID?.trim()
  const token = process.env.AFDIAN_TOKEN?.trim()

  if (!userId || !token) {
    if (fs.existsSync(OUT_FILE)) {
      console.log('[sync-sponsors] Missing AFDIAN credentials; keeping existing data/sponsors.json.')
    } else {
      fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true })
      fs.writeFileSync(OUT_FILE, '[]\n', 'utf8')
      console.log('[sync-sponsors] Missing AFDIAN credentials; wrote empty data/sponsors.json.')
    }
    return
  }

  try {
    const firstPage = await fetchSponsorPage({ userId, token, page: 1 })
    const totalPage = Math.min(Number(firstPage.total_page) || 1, MAX_PAGES)
    const rawList = Array.isArray(firstPage.list) ? [...firstPage.list] : []

    if (totalPage > 1) {
      const restPages = await Promise.all(
        Array.from({ length: totalPage - 1 }, (_, i) =>
          fetchSponsorPage({ userId, token, page: i + 2 })
        )
      )
      for (const pageData of restPages) {
        if (Array.isArray(pageData.list)) {
          rawList.push(...pageData.list)
        }
      }
    }

    const seen = new Set()
    const sponsors = []

    for (const item of rawList) {
      const user = item?.user || {}
      const id = String(user.user_id ?? item?.user_id ?? '').trim()
      const name = String(user.name ?? item?.name ?? id).trim()
      const avatar = String(user.avatar ?? item?.avatar ?? '').trim()

      const dedupeKey = id || name
      if (!dedupeKey || seen.has(dedupeKey)) continue
      seen.add(dedupeKey)

      sponsors.push({
        id,
        name,
        avatar,
        _amount: Number.parseFloat(item?.all_sum_amount) || 0,
        _firstPayTime: Number(item?.first_pay_time) || 0
      })
    }

    // 仅在构建时按累计赞助金额降序排列（金额相同时按首次赞助时间从早到晚）
    sponsors.sort((a, b) => {
      if (b._amount !== a._amount) return b._amount - a._amount
      return a._firstPayTime - b._firstPayTime
    })

    const publicSponsors = sponsors.map(({ id, name, avatar }) => ({
      id,
      name,
      avatar
    }))

    fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true })
    fs.writeFileSync(OUT_FILE, `${JSON.stringify(publicSponsors, null, 2)}\n`, 'utf8')
    console.log(`[sync-sponsors] Saved ${publicSponsors.length} sponsors to data/sponsors.json.`)
  } catch (error) {
    if (fs.existsSync(OUT_FILE)) {
      console.warn(`[sync-sponsors] Fetch failed (${error.message}); keeping existing data/sponsors.json.`)
    } else {
      fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true })
      fs.writeFileSync(OUT_FILE, '[]\n', 'utf8')
      console.warn(`[sync-sponsors] Fetch failed (${error.message}); wrote empty data/sponsors.json.`)
    }
  }
}

main()
