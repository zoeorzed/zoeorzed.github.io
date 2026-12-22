'use strict'
const $ = id => document.getElementById(id)
const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]))

const icons = {
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
  moon: 'M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z',
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
  close: 'M6 6l12 12M6 18 18 6',
  star: 'M12 3l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.8 6.2 20.9l1.1-6.5-4.7-4.6 6.5-.9Z',
  shuffle: 'M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5',
  eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  plus: 'M12 5v14M5 12h14',
  archive: 'M3 4h18v5H3zM5 9v11h14V9m-9 4h4',
  edit: 'M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z',
  external: 'M6 18 18 6M7 6h11v11',
  book: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z'
}
const icon = name => icons[name] ? `<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path d="${icons[name]}"/></svg>` : ''
document.querySelectorAll('[data-icon]').forEach(el => { el.outerHTML = icon(el.dataset.icon) })

// Shared theme & palette sync with Personal Hub
const html = document.documentElement
const system = matchMedia('(prefers-color-scheme: dark)')
let themeChoice = html.dataset.theme
function applyTheme() {
  const dark = themeChoice ? themeChoice === 'dark' : system.matches
  html.dataset.theme = dark ? 'dark' : 'light'
  $('theme').innerHTML = icon(dark ? 'sun' : 'moon')
  $('theme').title = dark ? '切换至浅色' : '切换至深色'
}
applyTheme()
system.addEventListener('change', applyTheme)
$('theme').onclick = () => {
  themeChoice = html.dataset.theme === 'light' ? 'dark' : 'light'
  try { localStorage.setItem('hub-theme', themeChoice) } catch {}
  applyTheme()
}

const palettes = [
  { id: 'forest', label: '山林', title: '山林绿 · 清爽文艺' },
  { id: 'warm', label: '暖纸', title: '暖纸陶 · 温暖陪伴' },
  { id: 'geek', label: '极客', title: '夜空靛 · 极客硬核' }
]
let paletteId = palettes.some(p => p.id === html.dataset.palette) ? html.dataset.palette : 'forest'
function applyPalette() {
  html.dataset.palette = paletteId
  const cur = palettes.find(p => p.id === paletteId) || palettes[0]
  $('palette').innerHTML = `<i class="swatch" aria-hidden="true"></i><span>${cur.label}</span>`
  $('palette').title = `当前色板：${cur.title}（点击切换）`
}
applyPalette()
$('palette').onclick = () => {
  const idx = palettes.findIndex(p => p.id === paletteId)
  paletteId = palettes[(idx + 1) % palettes.length].id
  try { localStorage.setItem('hub-palette', paletteId) } catch {}
  applyPalette()
}
window.addEventListener('storage', event => {
  if (event.key === 'hub-theme' && (event.newValue === 'dark' || event.newValue === 'light')) {
    themeChoice = event.newValue
    applyTheme()
  }
  if (event.key === 'hub-palette' && palettes.some(p => p.id === event.newValue)) {
    paletteId = event.newValue
    applyPalette()
  }
})
window.addEventListener('pageshow', event => {
  if (!event.persisted) return
  try {
    const savedTheme = localStorage.getItem('hub-theme')
    if (savedTheme === 'dark' || savedTheme === 'light') { themeChoice = savedTheme; applyTheme() }
    const savedPal = localStorage.getItem('hub-palette')
    if (palettes.some(p => p.id === savedPal)) { paletteId = savedPal; applyPalette() }
  } catch {}
})
document.addEventListener('click', event => {
  const a = event.target.closest('a[href]')
  if (!a) return
  const raw = a.getAttribute('href')
  if (!raw || raw.startsWith('#')) return
  if (/^http:\/\/(?:127\.0\.0\.1|localhost):417[3-9](?:\/|$)/i.test(raw)) {
    try {
      const u = new URL(raw)
      if (u.origin !== location.origin) {
        u.searchParams.set('theme', html.dataset.theme || 'light')
        u.searchParams.set('palette', paletteId)
        a.href = u.href
      }
    } catch {}
  } else if (location.protocol === 'file:' && !/^(?:https?|mailto|javascript):/i.test(raw)) {
    try {
      const u = new URL(raw, location.href)
      if (u.protocol === 'file:' && u.pathname !== location.pathname && /\.html?$/i.test(u.pathname)) {
        u.searchParams.set('theme', html.dataset.theme || 'light')
        u.searchParams.set('palette', paletteId)
        a.href = u.href
      }
    } catch {}
  }
}, true)

// Unified top-right cross-site navigation
const siteNav = $('siteNav')
const isFile = location.protocol === 'file:'
const isLocal = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)
const samePortMount = !isFile && location.pathname.startsWith('/backend-cards/')
if (siteNav && (isFile || isLocal || samePortMount)) {
  const links = samePortMount ? [
    { label: '总览', href: '/' },
    { label: '书桌', href: '/study-desk/' },
    { label: '概念卡', href: './index.html', current: true },
    { label: '陈列馆', href: '/curio-gallery/' },
    { label: '时间轴', href: '/project-timeline/' }
  ] : [
    { label: '总览', href: isFile ? '../personal-hub/index.html' : 'http://127.0.0.1:4174/' },
    { label: '书桌', href: isFile ? '../study-desk/dist/index.html' : 'http://127.0.0.1:4175/' },
    { label: '概念卡', href: './index.html', current: true },
    { label: '陈列馆', href: isFile ? '../curio-gallery/index.html' : 'http://127.0.0.1:4176/' },
    { label: '时间轴', href: isFile ? '../project-timeline/index.html' : 'http://127.0.0.1:4173/' }
  ]
  siteNav.innerHTML = links.map(l => l.current
    ? `<a href="${l.href}" aria-current="page">${l.label}</a>`
    : `<a href="${l.href}">${l.label}</a>`).join('')
}

function deskLinkFor(card) {
  if (!isFile && !isLocal && !samePortMount) return null
  const base = samePortMount ? '/study-desk/learn/' : (isFile ? '../study-desk/dist/learn/' : 'http://127.0.0.1:4175/learn/')
  if (card.id === 'ai-rag' || card.id === 'ai-agent-bounds') return { href: base + 'project-evaluation.html', label: '去书桌看《NexusOps 评测与排障》' }
  const direct = {
    'java-hashmap': ['interview-map.html?question=hashmap', '去考点地图练《HashMap 冲突与并发》'],
    'redis-caffeine-l2': ['interview-map.html?question=caffeine-l2', '去考点地图练《二级缓存与多节点失效》'],
    'redis-rate-limit': ['interview-map.html?question=rate-limit', '去考点地图练《限流四大算法选型》'],
    'mq-kafka-zerocopy': ['interview-map.html?question=kafka-fast', '去考点地图练《Kafka 高吞吐与异步选型》']
  }
  if (direct[card.id]) return { href: base + direct[card.id][0], label: direct[card.id][1] }
  const map = {
    'Java 与并发': ['tea-backend.html', '去书桌看《后端核心图解课》'],
    'JVM': ['tea-backend.html', '去书桌看《后端核心图解课》'],
    'MySQL': ['tea-backend.html', '去书桌看《后端核心图解课》'],
    '网络与 HTTP': ['tea-backend.html', '去书桌看《后端核心图解课》'],
    'Redis': ['spring-redis.html', '去书桌看《Spring 与 Redis 请求实验室》'],
    'Spring': ['spring-basics.html', '去书桌看《Spring 从请求到容器》'],
    '操作系统': ['tea-backend.html', '去书桌看《后端核心图解课》'],
    '分布式与消息': ['project-flows.html', '去书桌看《项目交互链路图》'],
    'AI 与 Agent': ['project-flows.html', '去书桌看《NexusOps 交互链路图》']
  }
  const hit = map[card.category] || ['interview-recap.html', '去书桌看《真实面试复盘》']
  return { href: base + hit[0], label: hit[1] }
}

const ITEMS_KEY = 'bc-items-v1'
const DIRTY_KEY = 'bc-dirty-v1'
const SEED_SIG_KEY = 'bc-seed-sig-v1'
const SEED_BASE_KEY = 'bc-seed-base-v1'
const META_KEY = 'bc-local-meta-v1'
const STARS_KEY = 'bc-stars-v1'
const MASTERY_KEY = 'bc-mastery-v1'

let toastTimer
let pendingUndo = null
function showToast(msg, undoAction = null) {
  const el = $('toast')
  pendingUndo = undoAction
  if (undoAction) {
    el.innerHTML = `<span>${esc(msg)}</span><button type="button" class="toastBtn" id="toastUndoBtn">撤销</button>`
    $('toastUndoBtn').onclick = () => {
      const fn = pendingUndo
      pendingUndo = null
      clearTimeout(toastTimer)
      el.hidden = true
      if (fn) fn()
    }
  } else {
    el.textContent = msg
  }
  el.hidden = false
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { el.hidden = true; pendingUndo = null }, undoAction ? 5200 : 2400)
}

function readStore(key, fallback) {
  try { const raw = localStorage.getItem(key); return raw == null ? fallback : JSON.parse(raw) } catch { return fallback }
}
function writeStore(key, val, silent = false) {
  try {
    localStorage.setItem(key, JSON.stringify(val))
    return true
  } catch {
    if (!silent) showToast('保存失败：本地存储空间不足或已禁用，当前修改未写入，建议先导出 JSON 备份')
    return false
  }
}

function hashString(s) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return (h >>> 0).toString(36)
}

function seedSignature(list) {
  return `${list.length}:${hashString(JSON.stringify(list))}`
}

function cloneCard(c) {
  return { ...c, points: [...c.points], followup: [...c.followup] }
}

function cardHash(c) {
  return hashString(JSON.stringify({
    id: c.id,
    category: c.category,
    group: c.group,
    title: c.title,
    en: c.en,
    diagram: c.diagram,
    scenario: c.scenario,
    points: c.points,
    followup: c.followup
  }))
}

function buildSeedHashes(list) {
  const map = {}
  for (const c of list) map[c.id] = cardHash(c)
  return map
}

function sanitizeId(rawId, usedIds) {
  let id = typeof rawId === 'string' ? rawId.trim().replace(/[^a-z0-9-]+/gi, '-').replace(/^-+|-+$/g, '') : ''
  if (!id || !/^[a-z0-9-]+$/i.test(id)) {
    id = 'custom-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 5)
  }
  if (usedIds) {
    let cand = id
    let n = 2
    while (usedIds.has(cand)) cand = `${id}-${n++}`
    usedIds.add(cand)
    return cand
  }
  return id
}

function normalizeCard(raw, usedIds = null) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null
  const str = v => typeof v === 'string' ? v.trim() : ''
  const title = str(raw.title), en = str(raw.en), category = str(raw.category), group = str(raw.group), scenario = str(raw.scenario)
  const points = Array.isArray(raw.points) ? raw.points.map(str).filter(Boolean) : []
  if (!title || !en || !category || !group || !scenario || !points.length) return null
  const followup = Array.isArray(raw.followup) ? raw.followup.map(str).filter(Boolean) : []
  const diagram = str(raw.diagram) || 'flow:' + title
  const id = sanitizeId(raw.id, usedIds)
  return { id, category, group, title, en, diagram, scenario, points, followup }
}

function validateCardStrict(raw, idx, seenIds) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { error: `第 ${idx + 1} 张卡片不是有效对象` }
  }
  const str = v => typeof v === 'string' ? v.trim() : ''
  const missing = []
  if (!str(raw.title)) missing.push('title')
  if (!str(raw.en)) missing.push('en')
  if (!str(raw.category)) missing.push('category')
  if (!str(raw.group)) missing.push('group')
  if (!str(raw.scenario)) missing.push('scenario')
  if (!Array.isArray(raw.points) || !raw.points.length || !raw.points.every(p => typeof p === 'string' && p.trim().length > 0)) {
    missing.push('points')
  }
  if (raw.followup !== undefined && (!Array.isArray(raw.followup) || !raw.followup.every(f => typeof f === 'string'))) {
    return { error: `第 ${idx + 1} 张卡片（${str(raw.title) || str(raw.id) || '未命名'}）的 followup 必须是字符串数组` }
  }
  if (missing.length) {
    return { error: `第 ${idx + 1} 张卡片（${str(raw.title) || str(raw.id) || '未命名'}）缺少有效字段：${missing.join('/')}` }
  }
  let explicitId = ''
  if (raw.id !== undefined && raw.id !== null && String(raw.id).trim() !== '') {
    if (typeof raw.id !== 'string') return { error: `第 ${idx + 1} 张卡片 id 必须是字符串` }
    explicitId = raw.id.trim().replace(/[^a-z0-9-]+/gi, '-').replace(/^-+|-+$/g, '')
    if (!explicitId) return { error: `第 ${idx + 1} 张卡片 id 无效：${raw.id}` }
    if (seenIds.has(explicitId)) return { error: `第 ${idx + 1} 张卡片存在重复 ID：${explicitId}` }
    seenIds.add(explicitId)
  }
  const id = explicitId || sanitizeId('', seenIds)
  const followup = Array.isArray(raw.followup) ? raw.followup.map(str).filter(Boolean) : []
  const diagram = str(raw.diagram) || 'flow:' + str(raw.title)
  return {
    card: {
      id,
      category: str(raw.category),
      group: str(raw.group),
      title: str(raw.title),
      en: str(raw.en),
      diagram,
      scenario: str(raw.scenario),
      points: raw.points.map(str),
      followup
    }
  }
}

function armConfirm(btn, confirmText) {
  if (!btn) return false
  if (btn.dataset.confirmArmed === '1') {
    clearTimeout(btn._confirmTimer)
    delete btn.dataset.confirmArmed
    btn.classList.remove('confirming')
    if (btn.dataset.origText) btn.textContent = btn.dataset.origText
    return true
  }
  btn.dataset.origText = btn.textContent
  btn.dataset.confirmArmed = '1'
  btn.classList.add('confirming')
  btn.textContent = confirmText
  clearTimeout(btn._confirmTimer)
  btn._confirmTimer = setTimeout(() => {
    delete btn.dataset.confirmArmed
    btn.classList.remove('confirming')
    if (btn.dataset.origText) btn.textContent = btn.dataset.origText
  }, 3200)
  return false
}

function resetConfirm(btn, label) {
  if (!btn) return
  clearTimeout(btn._confirmTimer)
  delete btn.dataset.confirmArmed
  btn.classList.remove('confirming')
  if (label !== undefined) {
    btn.textContent = label
    btn.dataset.origText = label
  } else if (btn.dataset.origText) {
    btn.textContent = btn.dataset.origText
  }
}

function renderCustomFlow(spec) {
  const raw = spec.startsWith('flow:') ? spec.slice(5) : spec
  const steps = raw.split(/\s*(?:->|→|=>)\s*/).map(s => s.trim()).filter(Boolean).slice(0, 4)
  if (!steps.length) return `<div class="dgHint">概念要点速查</div>`
  const tones = ['blue', 'purple', 'green', 'amber']
  return `<div class="dgFlow">${steps.map((s, i) =>
    `${i > 0 ? '<span class="dgArr">→</span>' : ''}<div class="dgNode ${tones[i % tones.length]} sm"><b>${esc(s)}</b></div>`
  ).join('')}</div>`
}

function renderDiagram(key) {
  if (typeof diagrams[key] === 'function') return diagrams[key]()
  if (typeof key === 'string' && key.startsWith('flow:')) return renderCustomFlow(key)
  return renderCustomFlow(key || '')
}

function writeKeyTransaction(entries) {
  const snapshots = []
  try {
    for (const [key, nextRaw] of entries) {
      snapshots.push({ key, prevRaw: localStorage.getItem(key), nextRaw })
    }
  } catch {
    return { ok: false, rolledBack: true }
  }
  const changed = []
  for (const step of snapshots) {
    if (step.prevRaw === step.nextRaw) continue
    try {
      if (step.nextRaw === null) localStorage.removeItem(step.key)
      else localStorage.setItem(step.key, step.nextRaw)
      changed.push(step)
    } catch {
      const shrinkers = []
      const growers = []
      for (let i = changed.length - 1; i >= 0; i--) {
        const ch = changed[i]
        const prevLen = ch.prevRaw === null ? 0 : ch.prevRaw.length
        const nextLen = ch.nextRaw === null ? 0 : ch.nextRaw.length
        if (ch.prevRaw === null || prevLen <= nextLen) shrinkers.push(ch)
        else growers.push(ch)
      }
      let rolledBack = true
      for (const ch of [...shrinkers, ...growers]) {
        try {
          if (ch.prevRaw === null) localStorage.removeItem(ch.key)
          else localStorage.setItem(ch.key, ch.prevRaw)
          if (localStorage.getItem(ch.key) !== ch.prevRaw) rolledBack = false
        } catch {
          rolledBack = false
        }
      }
      return { ok: false, rolledBack }
    }
  }
  return { ok: true, rolledBack: true }
}

function init(seedRaw) {
  const seedIds = new Set()
  const seedCards = (Array.isArray(seedRaw) ? seedRaw : []).map(c => normalizeCard(c, seedIds)).filter(Boolean)
  const seedById = new Map(seedCards.map(c => [c.id, c]))
  const curSeedSig = seedSignature(seedCards)
  const curSeedHashes = buildSeedHashes(seedCards)
  let cards = []
  let hasLocalCards = false
  let hasDirty = false
  let localMeta = { editedIds: [], deletedIds: [], conflicts: [] }
  let startupConflictCount = 0
  let lastImportSnapshot = null

  function computeLocalMeta(cardList, prevConflicts = []) {
    const byIdMap = new Map(cardList.map(c => [c.id, c]))
    const editedIds = []
    for (const c of cardList) {
      if (seedById.has(c.id) && cardHash(c) !== curSeedHashes[c.id]) {
        editedIds.push(c.id)
      }
    }
    const deletedIds = []
    for (const sc of seedCards) {
      if (!byIdMap.has(sc.id)) deletedIds.push(sc.id)
    }
    const conflictMap = new Map()
    for (const cf of (Array.isArray(prevConflicts) ? prevConflicts : [])) {
      if (!cf || typeof cf.id !== 'string') continue
      const localCard = byIdMap.get(cf.id)
      const seedCard = seedById.get(cf.id)
      if (localCard && seedCard && cardHash(localCard) !== curSeedHashes[cf.id]) {
        conflictMap.set(cf.id, {
          id: cf.id,
          localTitle: localCard.title,
          upstreamTitle: seedCard.title
        })
      }
    }
    return { editedIds, deletedIds, conflicts: [...conflictMap.values()] }
  }

  try {
    hasDirty = localStorage.getItem(DIRTY_KEY) === '1'
    const savedSig = localStorage.getItem(SEED_SIG_KEY)
    const savedBase = readStore(SEED_BASE_KEY, null)
    const savedMeta = readStore(META_KEY, null)
    const saved = localStorage.getItem(ITEMS_KEY)
    if (saved !== null) {
      const parsed = JSON.parse(saved)
      if (Array.isArray(parsed)) {
        const used = new Set()
        const valid = parsed.map(c => normalizeCard(c, used)).filter(Boolean)
        const isUsableList = parsed.length === 0 || valid.length > 0
        if (isUsableList) {
          if (savedSig !== curSeedSig) {
            // 3-way seed merge: refresh only untouched seed cards, preserve local edits/deletes, surface conflicts
            const prevHashes = savedBase && typeof savedBase.hashes === 'object' && savedBase.hashes ? savedBase.hashes : null
            const editedSet = new Set(Array.isArray(savedMeta?.editedIds) ? savedMeta.editedIds : [])
            const deletedSet = new Set(Array.isArray(savedMeta?.deletedIds) ? savedMeta.deletedIds : [])
            const merged = []
            const seen = new Set()
            const conflicts = []
            for (const c of valid) {
              if (!seedById.has(c.id)) {
                merged.push(c)
              } else {
                const fresh = seedById.get(c.id)
                const localH = cardHash(c)
                const curH = curSeedHashes[c.id]
                const prevH = prevHashes ? prevHashes[c.id] : undefined
                if (localH === curH) {
                  merged.push(c)
                } else {
                  const localModified = editedSet.has(c.id) || (prevH !== undefined ? localH !== prevH : true)
                  const upstreamChanged = prevH !== undefined ? curH !== prevH : false
                  if (!localModified) {
                    merged.push(cloneCard(fresh))
                  } else if (upstreamChanged) {
                    merged.push(c)
                    conflicts.push({ id: c.id, localTitle: c.title, upstreamTitle: fresh.title })
                  } else {
                    merged.push(c)
                  }
                }
              }
              seen.add(c.id)
            }
            for (const sc of seedCards) {
              if (!seen.has(sc.id)) {
                const wasInPrevSeed = prevHashes !== null && Object.prototype.hasOwnProperty.call(prevHashes, sc.id)
                const localDeleted = deletedSet.has(sc.id) || wasInPrevSeed
                if (!localDeleted) {
                  merged.push(cloneCard(sc))
                  seen.add(sc.id)
                }
              }
            }
            cards = merged
            hasLocalCards = true
            localMeta = computeLocalMeta(cards, [...(savedMeta?.conflicts || []), ...conflicts])
            startupConflictCount = localMeta.conflicts.length
            writeKeyTransaction([
              [ITEMS_KEY, JSON.stringify(cards)],
              [SEED_SIG_KEY, curSeedSig],
              [SEED_BASE_KEY, JSON.stringify({ sig: curSeedSig, hashes: curSeedHashes })],
              [META_KEY, JSON.stringify(localMeta)]
            ])
          } else {
            cards = valid
            hasLocalCards = true
            localMeta = computeLocalMeta(cards, savedMeta?.conflicts || [])
            if (!savedBase || savedBase.sig !== curSeedSig || !savedMeta) {
              writeKeyTransaction([
                [SEED_BASE_KEY, JSON.stringify({ sig: curSeedSig, hashes: curSeedHashes })],
                [META_KEY, JSON.stringify(localMeta)]
              ])
            }
          }
        }
      }
    }
    if (!hasLocalCards) {
      localStorage.setItem(SEED_SIG_KEY, curSeedSig)
      localStorage.setItem(SEED_BASE_KEY, JSON.stringify({ sig: curSeedSig, hashes: curSeedHashes }))
    }
  } catch {}
  if (!hasLocalCards) cards = seedCards.map(cloneCard)

  const stars = new Set(Array.isArray(readStore(STARS_KEY, [])) ? readStore(STARS_KEY, []) : [])
  const rawMastery = readStore(MASTERY_KEY, {})
  const mastery = rawMastery && typeof rawMastery === 'object' && !Array.isArray(rawMastery) ? { ...rawMastery } : {}

  function computePrunedProgress(cardList, starSet, masteryObj) {
    const validIds = new Set(cardList.map(c => c.id))
    const nextStars = new Set([...starSet].filter(id => validIds.has(id)))
    const nextMastery = {}
    for (const [id, v] of Object.entries(masteryObj)) {
      if (validIds.has(id) && (v === 'ok' || v === 'fuzzy')) nextMastery[id] = v
    }
    return { nextStars, nextMastery }
  }

  function pruneProgress() {
    const validIds = new Set(cards.map(c => c.id))
    let changedStars = false
    for (const id of [...stars]) {
      if (!validIds.has(id)) { stars.delete(id); changedStars = true }
    }
    if (changedStars) writeStore(STARS_KEY, [...stars], true)
    let changedMastery = false
    for (const id of Object.keys(mastery)) {
      if (!validIds.has(id) || !['ok', 'fuzzy'].includes(mastery[id])) { delete mastery[id]; changedMastery = true }
    }
    if (changedMastery) writeStore(MASTERY_KEY, mastery, true)
  }
  pruneProgress()

  function syncDirty() {
    $('backupDot').hidden = !hasDirty && !localMeta.conflicts.length
    $('backupBtn').title = localMeta.conflicts.length
      ? `预置更新存在 ${localMeta.conflicts.length} 张同 ID 冲突，点击备份面板查看`
      : (hasDirty ? '有未导出的自定义卡片，点击备份' : '导出 / 导入概念卡 JSON')
  }
  syncDirty()

  function persistCards(markDirty, nextCards, { conflicts = localMeta.conflicts, action = '保存' } = {}) {
    const { nextStars, nextMastery } = computePrunedProgress(nextCards, stars, mastery)
    // Only deletions can invalidate progress. Leave unrelated progress keys alone on edits.
    const progressChanged = nextStars.size !== stars.size || Object.keys(nextMastery).length !== Object.keys(mastery).length
    const tx = commitAtomicBundle(nextCards, nextStars, nextMastery, markDirty, conflicts, { writeProgress: progressChanged })
    if (!tx.ok) {
      const error = $('cardEditor').open ? $('editorError') : $('backupError')
      error.textContent = tx.rolledBack
        ? action + '失败，原有概念卡和学习进度未改动。请检查浏览器存储权限或剩余空间后重试。'
        : action + '失败，旧数据未能完整恢复。请勿刷新或关闭页面，请立即在备份面板点击「导出含进度备份」保存操作前的数据。'
      error.hidden = false
      return false
    }
    return true
  }

  let activeCat = ''
  let viewMode = 'browse'
  let quizWeakOnly = false
  let quizList = []
  let quizIdx = 0
  let quizRevealed = false
  let quizRoundStats = { ok: 0, fuzzy: 0, done: 0 }
  let scrollRaf = 0
  const q = $('query')

  function byId(id) { return cards.find(c => c.id === id) }

  function ensureActiveCat() {
    if (activeCat && activeCat !== '__star__' && !cards.some(c => c.category === activeCat)) {
      activeCat = ''
    }
  }

  function filteredCards() {
    const term = q.value.trim().toLowerCase()
    return cards.filter(c => {
      if (activeCat === '__star__' && !stars.has(c.id)) return false
      if (activeCat && activeCat !== '__star__' && c.category !== activeCat) return false
      if (!term) return true
      return [c.title, c.en, c.category, c.group, c.scenario, ...c.points, ...c.followup]
        .join(' ').toLowerCase().includes(term)
    })
  }

  function syncViewTabs() {
    document.querySelectorAll('[data-view]').forEach(btn => {
      btn.setAttribute('aria-selected', String(btn.dataset.view === viewMode))
    })
  }

  function renderTabs() {
    ensureActiveCat()
    const categories = [...new Set(cards.map(c => c.category))]
    const counts = new Map()
    for (const c of cards) counts.set(c.category, (counts.get(c.category) || 0) + 1)
    const okCount = cards.filter(c => mastery[c.id] === 'ok').length
    const fuzzyCount = cards.filter(c => mastery[c.id] === 'fuzzy').length
    const starCount = cards.filter(c => stars.has(c.id)).length
    $('masteryStat').textContent = `已稳 ${okCount}/${cards.length}${fuzzyCount ? ` · 模糊 ${fuzzyCount}` : ''}`
    const tabs = [
      `<button type="button" data-cat="" aria-pressed="${activeCat === ''}">全部<span class="cnt">${cards.length}</span></button>`,
      ...categories.map(cat =>
        `<button type="button" data-cat="${esc(cat)}" aria-pressed="${activeCat === cat}">${esc(cat)}<span class="cnt">${counts.get(cat)}</span></button>`
      ),
      `<button type="button" class="starTab" data-cat="__star__" aria-pressed="${activeCat === '__star__'}">${icon('star')}收藏<span class="cnt">${starCount}</span></button>`
    ]
    $('catTabs').innerHTML = tabs.join('')
    $('catList').innerHTML = categories.map(cat => `<option value="${esc(cat)}"></option>`).join('')
  }

  function cardHtml(c) {
    const starred = stars.has(c.id)
    const m = mastery[c.id] || 'none'
    const dotTitle = m === 'ok' ? '已掌握' : (m === 'fuzzy' ? '还模糊，建议重练' : '未标记掌握度')
    return `<article class="termCard" data-open="${esc(c.id)}" tabindex="0" role="button" aria-label="查看概念卡：${esc(c.title)}">
      <div class="termHead">
        <div class="termTitleWrap"><h3>${esc(c.title)}</h3><span class="termEn">${esc(c.en)}</span></div>
        <div class="cardRightIcons">
          <span class="masterDot ${m}" title="${dotTitle}" aria-label="${dotTitle}"></span>
          <button type="button" class="starBtn${starred ? ' active' : ''}" data-star="${esc(c.id)}" data-stop aria-pressed="${starred}" title="${starred ? '取消收藏' : '加入收藏'}" aria-label="收藏">${icon('star')}</button>
        </div>
      </div>
      <p class="scenario">${esc(c.scenario)}</p>
      <div class="diagramBox">${renderDiagram(c.diagram)}</div>
    </article>`
  }

  function updateScrollSpy() {
    if (viewMode !== 'browse') return
    const blocks = [...$('groups').querySelectorAll('.groupBlock')]
    if (!blocks.length) return
    const headerH = document.querySelector('header')?.offsetHeight || 68
    const threshold = headerH + 36
    let activeId = blocks[0].id
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24
    if (atBottom) {
      activeId = blocks[blocks.length - 1].id
    } else {
      for (const b of blocks) {
        if (b.getBoundingClientRect().top <= threshold) activeId = b.id
        else break
      }
    }
    $('sideToc').querySelectorAll('a').forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + activeId)
    })
  }
  window.addEventListener('scroll', () => {
    if (scrollRaf) return
    scrollRaf = requestAnimationFrame(() => { scrollRaf = 0; updateScrollSpy() })
  }, { passive: true })

  function setupScrollSpy() {
    updateScrollSpy()
  }

  function renderBrowse(shown) {
    $('cardIntro').hidden = !shown.length
    $('browseLayout').hidden = shown.length === 0
    $('quizView').hidden = true
    $('empty').hidden = shown.length > 0
    if (!shown.length) return

    const grouped = new Map()
    for (const c of shown) {
      const gKey = activeCat && activeCat !== '__star__' ? c.group : `${c.category} · ${c.group}`
      if (!grouped.has(gKey)) grouped.set(gKey, { label: c.group, cat: c.category, list: [] })
      grouped.get(gKey).list.push(c)
    }

    const entries = [...grouped.entries()]
    $('jumpGroup').innerHTML = '<option value="">专题目录</option>' + entries.map(([key], i) =>
      `<option value="grp-${i}">${esc(key)}</option>`).join('')
    $('sideToc').innerHTML = `<div class="tocTitle">专题目录</div>` + entries.map(([key, g], idx) =>
      `<a href="#grp-${idx}" class="${idx === 0 ? 'active' : ''}" data-toc="${idx}">${esc(g.label)}</a>`
    ).join('')

    $('groups').innerHTML = entries.map(([key, g], idx) =>
      `<section class="groupBlock" id="grp-${idx}">
        <div class="groupHead"><h2>${esc(activeCat && activeCat !== '__star__' ? g.label : `${g.cat} · ${g.label}`)}</h2><small>${g.list.length} 个条目</small></div>
        <div class="cardGrid">${g.list.map(cardHtml).join('')}</div>
      </section>`
    ).join('')
    setupScrollSpy()
  }

  function buildQuizPool() {
    const base = filteredCards()
    return quizWeakOnly ? base.filter(c => mastery[c.id] !== 'ok') : base
  }

  function startQuiz(shuffle = true) {
    syncViewTabs()
    renderTabs()
    quizList = [...buildQuizPool()]
    if (shuffle) {
      for (let i = quizList.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[quizList[i], quizList[j]] = [quizList[j], quizList[i]]
      }
    }
    quizIdx = 0
    quizRevealed = false
    quizRoundStats = { ok: 0, fuzzy: 0, done: 0 }
    renderQuiz()
  }

  function renderQuiz() {
    $('cardIntro').hidden = true
    $('browseLayout').hidden = true
    const hasCards = quizList.length > 0
    $('quizView').hidden = false
    $('empty').hidden = true
    const scopeLabel = activeCat === '__star__' ? '收藏卡片' : (activeCat || '全部概念')
    const roundBadge = quizRoundStats.done > 0 ? ` · 本轮稳 ${quizRoundStats.ok} / 模糊 ${quizRoundStats.fuzzy}` : ''
    const topBar = `<div class="quizTop">
      <span class="quizProgress">${hasCards ? `抽背进度：${(quizIdx % quizList.length) + 1} / ${quizList.length}` : '当前筛选下全部已稳！'} · 范围：${esc(scopeLabel)}${roundBadge}</span>
      <div class="quizTopRight">
        <button type="button" class="quizToggle" data-quiz-weak aria-pressed="${quizWeakOnly}">仅抽未稳 / 模糊</button>
        <button type="button" class="outlineBtn" data-quiz-shuffle>${icon('shuffle')}重新洗牌</button>
      </div>
    </div>`
    if (!hasCards) {
      $('quizView').innerHTML = topBar + `<article class="quizCard"><p class="quizScenario">${quizWeakOnly ? '这个范围内所有概念卡都已经标为「稳了」，可以关闭「仅抽未稳」再全量过一遍。' : '当前筛选下没有可抽背的卡片。'}</p></article>`
      return
    }
    const c = quizList[quizIdx % quizList.length]
    const starred = stars.has(c.id)
    const m = mastery[c.id] || 'none'
    const desk = deskLinkFor(c)
    $('quizView').innerHTML = topBar + `
      <article class="quizCard">
        <div class="modalMeta"><span class="tagBadge">${esc(c.category)}</span><span>${esc(c.group)}</span></div>
        <div class="quizTerm"><h2>${esc(c.title)}</h2><span class="termEn">${esc(c.en)}</span></div>
        <p class="quizScenario">${esc(c.scenario)}</p>
        ${quizRevealed ? `<div class="quizReveal">
          <div class="diagramBox">${renderDiagram(c.diagram)}</div>
          <div class="modalPoints"><h3>30 秒核心口述要点</h3><ul>${c.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>
          ${c.followup.length ? `<div class="modalFollow"><h3>面试官高频追问</h3><ul>${c.followup.map(f => `<li>${esc(f)}</li>`).join('')}</ul></div>` : ''}
          ${desk ? `<a class="deskLinkBar" href="${esc(desk.href)}">${icon('book')}<span>${esc(desk.label)}</span>${icon('external')}</a>` : ''}
        </div>` : `<div><button type="button" class="primary" data-quiz-reveal>${icon('eye')}展开微图解与 30 秒要点</button></div>`}
        <div class="quizActions">
          <div class="quizBtns">
            <button type="button" class="mBtn fuzzy" data-quiz-mark="fuzzy" aria-pressed="${m === 'fuzzy'}">1 · 还模糊</button>
            <button type="button" class="mBtn ok" data-quiz-mark="ok" aria-pressed="${m === 'ok'}">2 · 已稳了</button>
            <button type="button" class="starBtn${starred ? ' active' : ''}" data-star="${esc(c.id)}" aria-pressed="${starred}" title="收藏 (S)">${icon('star')}</button>
          </div>
          <div class="quizBtns">
            <button type="button" class="outlineBtn" data-quiz-prev>上一张</button>
            <button type="button" class="primary" data-quiz-next>下一张</button>
          </div>
        </div>
        <div class="quizKeys">
          <span><kbd>↓</kbd> 展开解析</span>
          <span><kbd>↑</kbd> 收起解析</span>
          <span><kbd>1</kbd> 模糊</span>
          <span><kbd>2</kbd> 稳了</span>
          <span><kbd>←</kbd><kbd>→</kbd> 切换</span>
          <span><kbd>S</kbd> 收藏</span>
        </div>
      </article>`
  }

  function render() {
    renderTabs()
    syncViewTabs()
    const shown = filteredCards()
    if (viewMode === 'quiz') {
      quizList = buildQuizPool()
      if (quizIdx >= quizList.length) quizIdx = 0
      quizRevealed = false
      renderQuiz()
    } else {
      renderBrowse(shown)
    }
  }

  function toggleStar(id) {
    if (!id) return
    const removing = stars.has(id)
    const nextStars = new Set(stars)
    if (removing) nextStars.delete(id)
    else nextStars.add(id)
    if (!writeStore(STARS_KEY, [...nextStars])) return
    stars.clear()
    for (const s of nextStars) stars.add(s)
    if (viewMode === 'quiz') {
      if (activeCat === '__star__' && removing) {
        const curCard = quizList[quizIdx % Math.max(1, quizList.length)]
        quizList = quizList.filter(x => x.id !== id)
        if (quizIdx >= quizList.length) quizIdx = 0
        if (curCard?.id === id) quizRevealed = false
      }
      renderTabs()
      renderQuiz()
    } else {
      render()
    }
  }

  $('jumpGroup').onchange = event => {
    const target = $(event.target.value)
    if (target) {
      target.tabIndex = -1
      target.focus({preventScroll:true})
      target.scrollIntoView({block:'start'})
    }
    event.target.value = ''
  }
  let lastDrawn = ''
  $('drawCard').onclick = () => {
    const shown = filteredCards()
    const pool = shown.length > 1 ? shown.filter(c => c.id !== lastDrawn) : shown
    if (!pool.length) return
    const card = pool[Math.floor(Math.random() * pool.length)]
    lastDrawn = card.id
    openCardModal(card)
  }

  function openCardModal(c) {
    if (!c) return
    const starred = stars.has(c.id)
    const m = mastery[c.id] || 'none'
    const desk = deskLinkFor(c)
    $('modalHead').innerHTML = `<h2 id="modalTitle">${esc(c.title)}</h2><span class="termEn">${esc(c.en)}</span>`
    $('modalBody').innerHTML = `
      <div class="modalMeta"><span class="tagBadge">${esc(c.category)}</span><span>${esc(c.group)}</span></div>
      <p class="quizScenario">${esc(c.scenario)}</p>
      <div class="diagramBox">${renderDiagram(c.diagram)}</div>
      <div class="modalPoints"><h3>30 秒核心口述要点</h3><ul>${c.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>
      ${c.followup.length ? `<div class="modalFollow"><h3>面试官高频追问</h3><ul>${c.followup.map(f => `<li>${esc(f)}</li>`).join('')}</ul></div>` : ''}
      ${desk ? `<a class="deskLinkBar" href="${esc(desk.href)}">${icon('book')}<span>${esc(desk.label)}</span>${icon('external')}</a>` : ''}
      <button type="button" class="outlineBtn" id="drawAgain">再抽一张 ↗</button>
      <div class="modalFoot">
        <div class="masteryGroup">
          <button type="button" class="mBtn none" data-master="${esc(c.id)}:none" aria-pressed="${m === 'none'}">未标记</button>
          <button type="button" class="mBtn fuzzy" data-master="${esc(c.id)}:fuzzy" aria-pressed="${m === 'fuzzy'}">还模糊</button>
          <button type="button" class="mBtn ok" data-master="${esc(c.id)}:ok" aria-pressed="${m === 'ok'}">已稳了</button>
        </div>
        <div class="modalFootRight">
          <button type="button" class="outlineBtn" data-edit-card="${esc(c.id)}">${icon('edit')}<span>编辑</span></button>
          <button type="button" class="outlineBtn" data-modal-star="${esc(c.id)}">${icon('star')}<span>${starred ? '已收藏' : '加入收藏'}</span></button>
        </div>
      </div>`
    $('drawAgain').onclick = () => $('drawCard').click()
    $('modalBody').scrollTop = 0
    if (!$('cardModal').open) $('cardModal').showModal()
  }

  // Custom Card Editor
  const form = $('cardForm')
  function openEditor(card = null) {
    form.reset()
    $('editorError').hidden = true
    resetConfirm($('deleteCardBtn'), '删除卡片')
    form.id.value = card?.id || ''
    form.title.value = card?.title || ''
    form.en.value = card?.en || ''
    form.category.value = card?.category || (activeCat && activeCat !== '__star__' ? activeCat : '')
    form.group.value = card?.group || ''
    form.scenario.value = card?.scenario || ''
    const isBuiltinDiagram = !!(card && card.diagram && !card.diagram.startsWith('flow:'))
    form.flow.value = card ? (card.diagram.startsWith('flow:') ? card.diagram.slice(5) : '') : ''
    form.points.value = card ? card.points.join('\n') : ''
    form.followup.value = card ? card.followup.join('\n') : ''
    form.dataset.origDiagram = card?.diagram || ''
    form.dataset.origBuiltin = isBuiltinDiagram ? '1' : '0'
    const hint = $('flowHint')
    if (isBuiltinDiagram) {
      hint.textContent = '当前卡片使用内置专属微图解：留空保存将保留原微图解；填写流程将替换为自定义彩块图。'
      hint.hidden = false
    } else {
      hint.hidden = true
    }
    $('editorTitle').textContent = card ? '编辑概念卡' : '新增概念卡'
    $('deleteCardBtn').hidden = !card
    $('cardEditor').showModal()
    form.title.focus()
  }

  form.onsubmit = event => {
    event.preventDefault()
    const err = $('editorError')
    err.hidden = true
    const flowText = form.flow.value.trim()
    const diagram = flowText
      ? 'flow:' + flowText
      : (form.dataset.origBuiltin === '1' && form.dataset.origDiagram
        ? form.dataset.origDiagram
        : 'flow:' + form.title.value.trim())
    const editingId = form.id.value
    const existingIds = new Set(cards.filter(x => x.id !== editingId).map(x => x.id))
    const clean = normalizeCard({
      id: editingId || undefined,
      title: form.title.value,
      en: form.en.value,
      category: form.category.value,
      group: form.group.value,
      scenario: form.scenario.value,
      diagram,
      points: form.points.value.split('\n'),
      followup: form.followup.value.split('\n')
    }, editingId ? null : existingIds)
    if (!clean) {
      err.textContent = '请把名称、英文词、分类、专题、场景和至少 1 条口述要点填写完整。'
      err.hidden = false
      return
    }
    const nextCards = cards.map(cloneCard)
    const idx = nextCards.findIndex(x => x.id === clean.id)
    if (idx >= 0) nextCards[idx] = clean
    else nextCards.push(clean)
    if (!persistCards(true, nextCards)) return
    ensureActiveCat()
    $('cardEditor').close()
    render()
    showToast(idx >= 0 ? '已更新概念卡' : '已新增概念卡')
  }

  $('deleteCardBtn').onclick = () => {
    const id = form.id.value
    if (!id) return
    if (!armConfirm($('deleteCardBtn'), '再点一次确认删除')) return
    const nextCards = cards.filter(x => x.id !== id)
    if (!persistCards(true, nextCards, { action: '删除' })) return
    ensureActiveCat()
    $('cardEditor').close()
    render()
    showToast('已删除概念卡')
  }

  function downloadJson(filename, payload) {
    const blob = new Blob([JSON.stringify(payload, null, 2) + '\n'], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  function renderConflictBox() {
    const box = $('conflictBox')
    if (!localMeta.conflicts.length) {
      box.hidden = true
      box.innerHTML = ''
      return
    }
    box.hidden = false
    box.innerHTML = `<div><b>预置更新冲突提示</b>：以下 ${localMeta.conflicts.length} 张卡片在本地修改过、且预置版本也更新了。当前已保留你的本地版本：</div>` +
      localMeta.conflicts.map(cf => `<div class="conflictRow">
        <span><code>${esc(cf.id)}</code> 本地：${esc(cf.localTitle)} / 预置：${esc(cf.upstreamTitle)}</span>
        <div class="conflictBtns">
          <button type="button" class="outlineBtn" data-conflict-keep="${esc(cf.id)}">保留本地</button>
          <button type="button" class="outlineBtn" data-conflict-upstream="${esc(cf.id)}">采用预置</button>
        </div>
      </div>`).join('')
  }

  function refreshBackupDialog() {
    const statusText = hasDirty ? '有未导出的本地修改' : (hasLocalCards ? '已导出本地存档' : '使用仓库预置数据')
    $('backupInfo').textContent = `当前共 ${cards.length} 张概念卡 · ${new Set(cards.map(c => c.category)).size} 个分类 · 已稳 ${cards.filter(c => mastery[c.id] === 'ok').length} 张 · ${statusText}`
    $('restoreImportSnapshot').hidden = !lastImportSnapshot
    renderConflictBox()
  }

  function commitAtomicBundle(nextCards, nextStars, nextMastery, markDirty, nextConflicts = [], opts = {}) {
    const { clearLocalItems = false, writeProgress = true } = opts
    const progress = writeProgress ? [
      [STARS_KEY, JSON.stringify([...nextStars])],
      [MASTERY_KEY, JSON.stringify(nextMastery)]
    ] : []
    const nextMeta = clearLocalItems ? { editedIds: [], deletedIds: [], conflicts: [] } : computeLocalMeta(nextCards, nextConflicts)
    const entries = clearLocalItems
      ? [
          [SEED_SIG_KEY, curSeedSig],
          [SEED_BASE_KEY, JSON.stringify({ sig: curSeedSig, hashes: curSeedHashes })],
          ...progress,
          [ITEMS_KEY, null],
          [DIRTY_KEY, null],
          [META_KEY, null]
        ]
      : [
          [ITEMS_KEY, JSON.stringify(nextCards)],
          ...progress,
          [SEED_SIG_KEY, curSeedSig],
          [SEED_BASE_KEY, JSON.stringify({ sig: curSeedSig, hashes: curSeedHashes })],
          [META_KEY, JSON.stringify(nextMeta)],
          [DIRTY_KEY, markDirty ? '1' : null]
        ]
    const tx = writeKeyTransaction(entries)
    if (!tx.ok) return tx
    cards = nextCards
    hasLocalCards = !clearLocalItems
    hasDirty = clearLocalItems ? false : markDirty
    stars.clear()
    for (const s of nextStars) stars.add(s)
    for (const k of Object.keys(mastery)) delete mastery[k]
    for (const [k, v] of Object.entries(nextMastery)) mastery[k] = v
    localMeta = nextMeta
    syncDirty()
    return tx
  }

  function restoreImportSnapshot() {
    if (!lastImportSnapshot) return
    const snap = lastImportSnapshot
    const tx = commitAtomicBundle(snap.cards.map(cloneCard), new Set(snap.stars), { ...snap.mastery }, snap.hasDirty, snap.conflicts)
    if (!tx.ok) {
      showToast(tx.rolledBack
        ? '恢复失败：本地存储空间不足或已禁用，当前数据未改动'
        : '恢复失败且存储空间已满，请立即打开备份面板导出当前数据')
      return
    }
    lastImportSnapshot = null
    ensureActiveCat()
    if ($('backupModal').open) $('backupModal').close()
    render()
    showToast('已恢复导入前的概念卡与学习进度')
  }

  // Backup modal
  $('backupBtn').onclick = () => {
    refreshBackupDialog()
    $('backupError').hidden = true
    resetConfirm($('resetCardsSeed'), `恢复初始 ${seedCards.length} 张`)
    $('importCardsFile').value = ''
    $('backupModal').showModal()
  }
  $('restoreImportSnapshot').onclick = restoreImportSnapshot
  $('exportCardsJson').onclick = () => {
    downloadJson('cards.json', cards)
    hasDirty = false
    try { localStorage.removeItem(DIRTY_KEY) } catch {}
    syncDirty()
    $('backupModal').close()
    showToast('已导出 cards.json')
  }
  $('exportFullBackup').onclick = () => {
    downloadJson('backend-cards-backup.json', {
      version: 1,
      cards,
      stars: [...stars],
      mastery
    })
    hasDirty = false
    try { localStorage.removeItem(DIRTY_KEY) } catch {}
    syncDirty()
    $('backupModal').close()
    showToast('已导出含收藏与掌握度的完整备份')
  }
  $('importCardsFile').onchange = async event => {
    const file = event.target.files?.[0]
    if (!file) return
    $('backupError').hidden = true
    try {
      const parsed = JSON.parse(await file.text())
      const isFullObj = !!parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      const rawList = Array.isArray(parsed) ? parsed : (isFullObj && Array.isArray(parsed.cards) ? parsed.cards : null)
      if (!rawList) throw new Error('JSON 应为概念卡数组或包含 cards 数组的完整备份对象')
      if (!rawList.length) throw new Error('导入文件不包含任何概念卡')
      if (isFullObj) {
        if (parsed.stars !== undefined && (!Array.isArray(parsed.stars) || !parsed.stars.every(id => typeof id === 'string' && id.trim()))) {
          throw new Error('完整备份中的 stars 必须是字符串 ID 数组')
        }
        if (parsed.mastery !== undefined) {
          if (!parsed.mastery || typeof parsed.mastery !== 'object' || Array.isArray(parsed.mastery)) {
            throw new Error('完整备份中的 mastery 必须是对象')
          }
          for (const [k, v] of Object.entries(parsed.mastery)) {
            if (!k || (v !== 'ok' && v !== 'fuzzy')) {
              throw new Error(`mastery["${k}"] 的掌握度值无效：${String(v)}`)
            }
          }
        }
      }
      const seenIds = new Set()
      const incoming = []
      const errors = []
      rawList.forEach((raw, idx) => {
        const res = validateCardStrict(raw, idx, seenIds)
        if (res.error) errors.push(res.error)
        else incoming.push(res.card)
      })
      if (errors.length) {
        const preview = errors.slice(0, 3).join('；')
        throw new Error(`校验未通过（共 ${errors.length} 处异常）：${preview}${errors.length > 3 ? '…' : ''}`)
      }

      const prevById = new Map(cards.map(c => [c.id, c]))
      const nextById = new Map(incoming.map(c => [c.id, c]))
      let added = 0, updated = 0, removed = 0
      for (const c of incoming) {
        if (!prevById.has(c.id)) added++
        else if (cardHash(prevById.get(c.id)) !== cardHash(c)) updated++
      }
      for (const c of cards) {
        if (!nextById.has(c.id)) removed++
      }

      const candidateStars = isFullObj && Array.isArray(parsed.stars)
        ? new Set(parsed.stars.map(s => s.trim()))
        : new Set(stars)
      const candidateMastery = isFullObj && parsed.mastery
        ? { ...parsed.mastery }
        : { ...mastery }
      const { nextStars, nextMastery } = computePrunedProgress(incoming, candidateStars, candidateMastery)
      const prevSnapshot = {
        cards: cards.map(cloneCard),
        stars: [...stars],
        mastery: { ...mastery },
        hasDirty,
        conflicts: [...localMeta.conflicts]
      }
      const tx = commitAtomicBundle(incoming, nextStars, nextMastery, true, [])
      if (!tx.ok) {
        $('backupError').textContent = tx.rolledBack
          ? '导入未能保存：浏览器本地存储空间不足或已禁用，原有概念卡和学习进度已完整回滚。'
          : '导入失败且自动回滚未完全成功（存储空间已满），请立即点击「导出含进度备份」保存当前内存中的旧数据，再清理空间。'
        $('backupError').hidden = false
        return
      }
      lastImportSnapshot = prevSnapshot
      ensureActiveCat()
      $('backupModal').close()
      render()
      showToast(
        `已导入 ${incoming.length} 张概念卡（新增 ${added} · 更新 ${updated} · 移除 ${removed}）`,
        restoreImportSnapshot
      )
    } catch (err) {
      $('backupError').textContent = '导入出错：' + err.message
      $('backupError').hidden = false
    } finally {
      event.target.value = ''
    }
  }
  $('resetCardsSeed').onclick = () => {
    if (!armConfirm($('resetCardsSeed'), '再点一次确认恢复')) return
    const prevSnapshot = {
      cards: cards.map(cloneCard),
      stars: [...stars],
      mastery: { ...mastery },
      hasDirty,
      conflicts: [...localMeta.conflicts]
    }
    const freshCards = seedCards.map(cloneCard)
    const { nextStars, nextMastery } = computePrunedProgress(freshCards, stars, mastery)
    const tx = commitAtomicBundle(freshCards, nextStars, nextMastery, false, [], { clearLocalItems: true })
    if (!tx.ok) {
      $('backupError').textContent = tx.rolledBack
        ? '恢复失败：无法写入浏览器本地存储，原有概念卡与进度已保持不变。'
        : '恢复失败且回滚未完全成功，请立即点击「导出含进度备份」保存当前内存中的旧数据。'
      $('backupError').hidden = false
      return
    }
    lastImportSnapshot = prevSnapshot
    ensureActiveCat()
    $('backupModal').close()
    render()
    showToast(`已恢复初始 ${seedCards.length} 张概念卡`, restoreImportSnapshot)
  }

  function markQuizCard(state) {
    if (!quizList.length) return
    const c = quizList[quizIdx % quizList.length]
    const wasLast = quizIdx === quizList.length - 1
    const nextMastery = { ...mastery, [c.id]: state }
    if (!writeStore(MASTERY_KEY, nextMastery)) return
    mastery[c.id] = state
    quizRoundStats.done++
    if (state === 'ok') quizRoundStats.ok++
    else quizRoundStats.fuzzy++
    if (quizWeakOnly && state === 'ok') {
      quizList = quizList.filter(x => x.id !== c.id)
      if (quizIdx >= quizList.length) quizIdx = 0
    } else {
      quizIdx = (quizIdx + 1) % quizList.length
    }
    if (!quizList.length || (wasLast && quizRoundStats.done >= quizList.length)) {
      showToast(`本轮完成：稳了 ${quizRoundStats.ok} 张，模糊 ${quizRoundStats.fuzzy} 张`)
    } else {
      showToast(state === 'ok' ? '已标为稳了' : '已标为模糊，稍后重练')
    }
    quizRevealed = false
    renderTabs()
    renderQuiz()
  }

  document.addEventListener('click', event => {
    const closeBtn = event.target.closest('[data-close]')
    if (closeBtn) { $(closeBtn.dataset.close)?.close(); return }
    const viewBtn = event.target.closest('[data-view]')
    if (viewBtn) {
      viewMode = viewBtn.dataset.view
      if (viewMode === 'quiz') startQuiz(true)
      else render()
      return
    }
    const catBtn = event.target.closest('[data-cat]')
    if (catBtn) {
      activeCat = catBtn.dataset.cat
      if (viewMode === 'quiz') startQuiz(true)
      else render()
      return
    }
    const tocLink = event.target.closest('[data-toc]')
    if (tocLink) {
      $('sideToc').querySelectorAll('a').forEach(a => a.classList.toggle('active', a === tocLink))
      return
    }
    const starBtn = event.target.closest('[data-star]')
    if (starBtn) {
      toggleStar(starBtn.dataset.star)
      return
    }
    const modalStar = event.target.closest('[data-modal-star]')
    if (modalStar) {
      const id = modalStar.dataset.modalStar
      toggleStar(id)
      openCardModal(byId(id))
      return
    }
    const editBtn = event.target.closest('[data-edit-card]')
    if (editBtn) {
      const c = byId(editBtn.dataset.editCard)
      $('cardModal').close()
      openEditor(c)
      return
    }
    const keepConflict = event.target.closest('[data-conflict-keep]')
    if (keepConflict) {
      const cid = keepConflict.dataset.conflictKeep
      const nextConflicts = localMeta.conflicts.filter(cf => cf.id !== cid)
      if (persistCards(hasDirty, cards, { conflicts: nextConflicts })) {
        refreshBackupDialog()
        showToast('已保留本地版本')
      }
      return
    }
    const useUpstream = event.target.closest('[data-conflict-upstream]')
    if (useUpstream) {
      const cid = useUpstream.dataset.conflictUpstream
      const fresh = seedById.get(cid)
      if (!fresh) return
      const nextCards = cards.map(c => c.id === cid ? cloneCard(fresh) : cloneCard(c))
      const nextConflicts = localMeta.conflicts.filter(cf => cf.id !== cid)
      if (persistCards(true, nextCards, { conflicts: nextConflicts })) {
        refreshBackupDialog()
        render()
        showToast(`已采用新预置版本：${fresh.title}`)
      }
      return
    }
    const masterBtn = event.target.closest('[data-master]')
    if (masterBtn) {
      const [id, state] = masterBtn.dataset.master.split(':')
      const nextMastery = { ...mastery }
      if (state === 'none') delete nextMastery[id]
      else nextMastery[id] = state
      if (!writeStore(MASTERY_KEY, nextMastery)) return
      if (state === 'none') delete mastery[id]
      else mastery[id] = state
      openCardModal(byId(id))
      render()
      return
    }
    if (event.target.closest('[data-quiz-weak]')) {
      quizWeakOnly = !quizWeakOnly
      return startQuiz(true)
    }
    if (event.target.closest('[data-quiz-reveal]')) {
      quizRevealed = true
      return renderQuiz()
    }
    if (event.target.closest('[data-quiz-shuffle]')) {
      showToast('已重新洗牌')
      return startQuiz(true)
    }
    if (event.target.closest('[data-quiz-next]')) {
      if (!quizList.length) return
      quizIdx = (quizIdx + 1) % quizList.length
      quizRevealed = false
      return renderQuiz()
    }
    if (event.target.closest('[data-quiz-prev]')) {
      if (!quizList.length) return
      quizIdx = (quizIdx - 1 + quizList.length) % quizList.length
      quizRevealed = false
      return renderQuiz()
    }
    const qMark = event.target.closest('[data-quiz-mark]')
    if (qMark) return markQuizCard(qMark.dataset.quizMark)
    if (event.target.closest('[data-stop]')) return
    const cardEl = event.target.closest('[data-open]')
    if (cardEl) openCardModal(byId(cardEl.dataset.open))
  })

  $('addCardBtn').onclick = () => openEditor()
  for (const id of ['cardModal', 'cardEditor', 'backupModal']) {
    $(id).addEventListener('click', e => { if (e.target === $(id)) $(id).close() })
  }
  $('reset').onclick = () => { activeCat = ''; q.value = ''; render() }
  q.oninput = render

  document.addEventListener('keydown', event => {
    if ($('cardModal').open || $('cardEditor').open || $('backupModal').open || event.isComposing) return
    const typing = event.target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target.tagName)
    const onControl = !!event.target.closest('button, a, input, textarea, select, label')
    if (!typing && (event.key === 'Enter' || event.key === ' ') && event.target.matches?.('.termCard[data-open]')) {
      event.preventDefault()
      openCardModal(byId(event.target.dataset.open))
      return
    }
    if (event.key === '/' && !typing && !event.ctrlKey && !event.metaKey) {
      event.preventDefault()
      q.focus()
    } else if (event.key === 'Escape' && (q.value || event.target === q)) {
      event.preventDefault()
      q.value = ''
      q.blur()
      render()
    } else if ((event.key === 'q' || event.key === 'Q') && !typing && !event.ctrlKey && !event.metaKey) {
      event.preventDefault()
      viewMode = viewMode === 'quiz' ? 'browse' : 'quiz'
      if (viewMode === 'quiz') startQuiz(true)
      else render()
    } else if (viewMode === 'quiz' && !typing && !event.ctrlKey && !event.metaKey && !event.altKey && quizList.length) {
      if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && !event.shiftKey) {
        event.preventDefault()
        const reveal = event.key === 'ArrowDown'
        if (quizRevealed !== reveal) {
          quizRevealed = reveal
          renderQuiz()
        }
      } else if (event.key === 'Enter' && !onControl) {
        if (!quizRevealed) { event.preventDefault(); quizRevealed = true; renderQuiz() }
      } else if (event.key === '1') {
        event.preventDefault(); markQuizCard('fuzzy')
      } else if (event.key === '2') {
        event.preventDefault(); markQuizCard('ok')
      } else if (event.key === 'ArrowRight') {
        event.preventDefault(); quizIdx = (quizIdx + 1) % quizList.length; quizRevealed = false; renderQuiz()
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault(); quizIdx = (quizIdx - 1 + quizList.length) % quizList.length; quizRevealed = false; renderQuiz()
      } else if (event.key === 's' || event.key === 'S') {
        event.preventDefault()
        toggleStar(quizList[quizIdx % quizList.length].id)
      }
    }
  })

  // URL deep-link initialization: ?cat=...&q=... / #quiz / #card-id
  const initSp = new URLSearchParams(location.search)
  const initCat = initSp.get('cat')
  if (initCat && (initCat === '__star__' || cards.some(c => c.category === initCat))) activeCat = initCat
  const initQ = initSp.get('q')
  if (initQ) q.value = initQ
  let hashTarget = ''
  try { hashTarget = decodeURIComponent(location.hash.replace(/^#/, '')) } catch { hashTarget = location.hash.replace(/^#/, '') }
  if (hashTarget === 'quiz') {
    viewMode = 'quiz'
    startQuiz(true)
  } else {
    render()
    if (hashTarget && byId(hashTarget)) {
      requestAnimationFrame(() => openCardModal(byId(hashTarget)))
    }
  }
  if (startupConflictCount > 0) {
    showToast(`预置更新已合并：保留了 ${startupConflictCount} 张存在冲突的本地卡片，可在备份面板查看差异`)
  }
}

async function boot() {
  let cards = window.__CARDS_DATA__
  if (!cards) {
    const res = await fetch('./data/cards.json')
    if (!res.ok) throw Error('HTTP ' + res.status)
    cards = await res.json()
  }
  init(cards)
}
boot().catch(err => {
  console.error(err)
  $('groups').textContent = '卡片数据加载失败，请先运行 node scripts/sync.mjs 后刷新。'
})
