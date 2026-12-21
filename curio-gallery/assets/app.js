'use strict'
const $ = id => document.getElementById(id)
const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]))

const icons = {
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
  moon: 'M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z',
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
  close: 'M6 6l12 12M6 18 18 6',
  plus: 'M12 5v14M5 12h14',
  back: 'M19 12H5m6-6-6 6 6 6',
  external: 'M6 18 18 6M7 6h11v11',
  spark: 'M12 3v4m0 10v4M3 12h4m10 0h4M6 6l2.5 2.5m7 7L18 18M18 6l-2.5 2.5m-7 7L6 18',
  star: 'M12 3l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.8 6.2 20.9l1.1-6.5-4.7-4.6 6.5-.9Z',
  edit: 'M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z',
  copy: 'M8 8h12v13H8zM4 16V3h11',
  shuffle: 'M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5',
  archive: 'M3 4h18v5H3zM5 9v11h14V9m-9 4h4',
  download: 'M12 3v12m-5-4 5 5 5-5M4 20h16',
  image: 'M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Zm0 11 5-5 4 4 3-3 6 6M8.5 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z'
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

// Unified antfu-style top-right cross-site navigation
const siteNav = $('siteNav')
const isFile = location.protocol === 'file:'
const isLocal = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)
const samePortMount = !isFile && location.pathname.startsWith('/curio-gallery/')
if (siteNav && (isFile || isLocal || samePortMount)) {
  const links = samePortMount ? [
    { label: '总览', href: '/' },
    { label: '书桌', href: '/study-desk/' },
    { label: '概念卡', href: '/backend-cards/' },
    { label: '陈列馆', href: './index.html', current: true },
    { label: '时间轴', href: '/project-timeline/' }
  ] : [
    { label: '总览', href: isFile ? '../personal-hub/index.html' : 'http://127.0.0.1:4174/' },
    { label: '书桌', href: isFile ? '../study-desk/dist/index.html' : 'http://127.0.0.1:4175/' },
    { label: '概念卡', href: isFile ? '../backend-cards/index.html' : 'http://127.0.0.1:4177/' },
    { label: '陈列馆', href: './index.html', current: true },
    { label: '时间轴', href: isFile ? '../project-timeline/index.html' : 'http://127.0.0.1:4173/' }
  ]
  siteNav.innerHTML = links.map(l =>
    l.current
      ? `<a href="${l.href}" aria-current="page">${l.label}</a>`
      : `<a href="${l.href}">${l.label}</a>`
  ).join('')
}

const STORAGE_KEY = 'curio-items-v1'
const DIRTY_KEY = 'curio-dirty-v1'
const SEED_SIG_KEY = 'curio-seed-sig-v1'
const SEED_BASE_KEY = 'curio-seed-base-v1'
const META_KEY = 'curio-local-meta-v1'
const TYPE_META = {
  quote: { label: '灵感摘录', bodyLabel: '摘录 / 灵感正文' },
  visual: { label: '角色画廊', bodyLabel: '角色设定 / 台词 / 赏析' },
  link: { label: '宝藏收藏', bodyLabel: '推荐理由 / 备注' }
}
const ACCENT_SWATCHES = [
  { hex: '', label: '自动' },
  { hex: '#176d50', label: '森绿' },
  { hex: '#2966a8', label: '冬蓝' },
  { hex: '#b95019', label: '暖陶' },
  { hex: '#b84a62', label: '玫瑰' },
  { hex: '#6851bd', label: '靛紫' },
  { hex: '#c48a1a', label: '暖金' }
]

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

function safeUrl(raw, allowDataImage = false) {
  if (typeof raw !== 'string') return ''
  const s = raw.trim()
  if (!s) return ''
  if (allowDataImage && /^data:image\/(png|jpeg|jpg|webp|gif);base64,/i.test(s)) return s
  if (/^\.\.?\/[^\s\\]+$/.test(s)) return s
  try {
    const u = new URL(s)
    if (['http:', 'https:'].includes(u.protocol) && !u.username && !u.password) return u.href
  } catch {}
  return ''
}

function hostLabel(url) {
  if (/^\.\.?\//.test(url)) return url.replace(/^\.\.\//, '').replace(/\/dist\//, '/')
  try { return new URL(url).hostname.replace(/^www\./, '') } catch { return url }
}

function resolveItemHref(url) {
  if (!url) return ''
  if ((isLocal || samePortMount) && !isFile && /^\.\.\//.test(url)) {
    const routes = samePortMount ? [
      [/^\.\.\/study-desk\/dist\/(.*)$/, '/study-desk/'],
      [/^\.\.\/personal-hub\/(.*)$/, '/'],
      [/^\.\.\/backend-cards\/(.*)$/, '/backend-cards/'],
      [/^\.\.\/project-timeline\/(.*)$/, '/project-timeline/'],
      ...(isLocal ? [[/^\.\.\/self-mirror\/(.*)$/, '/self-mirror/']] : [])
    ] : [
      [/^\.\.\/study-desk\/dist\/(.*)$/, 'http://127.0.0.1:4175/'],
      [/^\.\.\/personal-hub\/(.*)$/, 'http://127.0.0.1:4174/'],
      [/^\.\.\/backend-cards\/(.*)$/, 'http://127.0.0.1:4177/'],
      [/^\.\.\/project-timeline\/(.*)$/, 'http://127.0.0.1:4173/'],
      [/^\.\.\/self-mirror\/(.*)$/, 'http://127.0.0.1:4178/']
    ]
    for (const [re, base] of routes) {
      const m = url.match(re)
      if (m) return base + (m[1] === 'index.html' ? '' : m[1])
    }
  }
  return url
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

function cloneItem(x) {
  return { ...x, tags: [...x.tags], ...(x.visual ? { visual: { ...x.visual } } : {}) }
}

function itemHash(x) {
  return hashString(JSON.stringify({
    id: x.id,
    type: x.type,
    title: x.title || '',
    body: x.body || '',
    source: x.source || '',
    tags: x.tags || [],
    pinned: !!x.pinned,
    createdAt: x.createdAt || '',
    accent: x.accent || '',
    url: x.url || '',
    visual: x.visual || null
  }))
}

function buildSeedHashes(list) {
  const map = {}
  for (const it of list) map[it.id] = itemHash(it)
  return map
}

function isValidDateStr(s) {
  if (!/^\d{4}-\d\d-\d\d$/.test(s)) return false
  const [y, m, d] = s.split('-').map(Number)
  const dt = new Date(Date.UTC(y, m - 1, d))
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d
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

function todayIso() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function normalizeItem(raw) {
  if (!raw || typeof raw !== 'object') return null
  const type = TYPE_META[raw.type] ? raw.type : 'quote'
  const body = typeof raw.body === 'string' ? raw.body.trim() : ''
  if (!body) return null
  const tags = Array.isArray(raw.tags)
    ? [...new Set(raw.tags.map(t => String(t).trim()).filter(Boolean))].slice(0, 8)
    : []
  const accent = typeof raw.accent === 'string' && /^#[0-9a-f]{6}$/i.test(raw.accent.trim()) ? raw.accent.trim() : ''
  const item = {
    id: typeof raw.id === 'string' && raw.id.trim() ? raw.id.trim() : 'curio-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6),
    type,
    title: typeof raw.title === 'string' ? raw.title.trim() : '',
    body,
    source: typeof raw.source === 'string' ? raw.source.trim() : '',
    tags,
    pinned: !!raw.pinned,
    createdAt: typeof raw.createdAt === 'string' && /^\d{4}-\d\d-\d\d$/.test(raw.createdAt) ? raw.createdAt : todayIso(),
    ...(accent ? { accent } : {})
  }
  if (type === 'link') {
    const url = safeUrl(raw.url)
    if (!url) return null
    item.url = url
  }
  if (type === 'visual') {
    const v = raw.visual && typeof raw.visual === 'object' ? raw.visual : {}
    if (v.mode === 'image' && safeUrl(v.src, true)) {
      item.visual = { mode: 'image', src: safeUrl(v.src, true), caption: typeof v.caption === 'string' ? v.caption.trim() : '' }
    } else {
      item.visual = { mode: 'preset', preset: art.preset(v.preset).id, caption: typeof v.caption === 'string' ? v.caption.trim() : '' }
    }
  }
  return item
}

function validateItemStrict(raw, idx, seenIds) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { error: `第 ${idx + 1} 张卡片不是有效对象` }
  }
  if (!TYPE_META[raw.type]) {
    return { error: `第 ${idx + 1} 张卡片 type 无效：${String(raw.type)}` }
  }
  const body = typeof raw.body === 'string' ? raw.body.trim() : ''
  if (!body) {
    return { error: `第 ${idx + 1} 张卡片缺少有效正文 body` }
  }
  if (raw.tags !== undefined && (!Array.isArray(raw.tags) || !raw.tags.every(t => typeof t === 'string'))) {
    return { error: `第 ${idx + 1} 张卡片 tags 必须是字符串数组` }
  }
  if (raw.accent !== undefined && raw.accent !== '' && (typeof raw.accent !== 'string' || !/^#[0-9a-f]{6}$/i.test(raw.accent.trim()))) {
    return { error: `第 ${idx + 1} 张卡片 accent 色值无效` }
  }
  if (raw.createdAt !== undefined && raw.createdAt !== '' && (typeof raw.createdAt !== 'string' || !isValidDateStr(raw.createdAt.trim()))) {
    return { error: `第 ${idx + 1} 张卡片 createdAt 日期无效：${String(raw.createdAt)}` }
  }
  if (raw.type === 'link' && !safeUrl(raw.url)) {
    return { error: `第 ${idx + 1} 张宝藏收藏卡片缺少有效链接 url` }
  }
  if (raw.type === 'visual' && raw.visual !== undefined) {
    if (!raw.visual || typeof raw.visual !== 'object' || Array.isArray(raw.visual)) {
      return { error: `第 ${idx + 1} 张画廊卡片 visual 结构无效` }
    }
    if (raw.visual.mode === 'image' && !safeUrl(raw.visual.src, true)) {
      return { error: `第 ${idx + 1} 张画廊卡片图片地址无效` }
    }
  }
  let id = ''
  if (raw.id !== undefined && raw.id !== null && String(raw.id).trim() !== '') {
    if (typeof raw.id !== 'string' || !raw.id.trim()) return { error: `第 ${idx + 1} 张卡片 id 无效` }
    id = raw.id.trim()
    if (seenIds.has(id)) return { error: `第 ${idx + 1} 张卡片存在重复 ID：${id}` }
    seenIds.add(id)
  } else {
    do {
      id = 'curio-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6)
    } while (seenIds.has(id))
    seenIds.add(id)
  }
  const normalized = normalizeItem({ ...raw, id })
  if (!normalized) return { error: `第 ${idx + 1} 张卡片格式不完整` }
  return { item: normalized }
}

function compressImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('读取图片失败'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('图片格式不支持'))
      img.onload = () => {
        const maxSide = 720
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height))
        const w = Math.max(1, Math.round(img.width * scale))
        const h = Math.max(1, Math.round(img.height * scale))
        const canvas = document.createElement('canvas')
        canvas.width = w
        canvas.height = h
        canvas.getContext('2d').drawImage(img, 0, 0, w, h)
        resolve(canvas.toDataURL('image/jpeg', 0.82))
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}

function renderVisualStage(visual, zoomable = false) {
  const v = visual || { mode: 'preset', preset: 'wolf', caption: '' }
  const cap = v.caption ? `<span class="visualCaption">${esc(v.caption)}</span>` : ''
  if (v.mode === 'image' && safeUrl(v.src, true)) {
    const zoomAttr = zoomable ? ` data-lightbox="${esc(v.src)}" data-caption="${esc(v.caption || '')}"` : ''
    const hint = zoomable ? '<span class="zoomHint">点击放大</span>' : ''
    return `<div class="visualStage isFull"><img src="${esc(v.src)}" alt="${esc(v.caption || '收藏图片')}" loading="lazy"${zoomAttr}>${cap}${hint}</div>`
  }
  const p = art.preset(v.preset)
  return `<div class="visualStage${p.full ? ' isFull' : ''}" style="background:${p.bg}">${p.render()}${cap}</div>`
}

// Native Canvas PNG Share Card Renderer (zero dependencies, respects current theme/palette)
function wrapTextLines(ctx, text, maxWidth) {
  const out = []
  for (const para of String(text).split('\n')) {
    if (!para) { out.push(''); continue }
    let line = ''
    for (const ch of para) {
      const test = line + ch
      if (ctx.measureText(test).width > maxWidth && line) {
        out.push(line)
        line = ch
      } else {
        line = test
      }
    }
    if (line) out.push(line)
  }
  return out
}

function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    if (/^https?:/i.test(src)) img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error('图片跨域或加载失败'))
    img.src = src
  })
}

function svgToDataUrl(svgMarkup, cs) {
  const resolved = svgMarkup.replace(/var\((--[\w-]+)\)/g, (_, name) => cs.getPropertyValue(name).trim() || '#888')
  const withNs = resolved.includes('xmlns=') ? resolved : resolved.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(withNs)
}

async function exportCardPng(it) {
  const cs = getComputedStyle(document.documentElement)
  const tok = name => cs.getPropertyValue(name).trim()
  const bg = tok('--bg') || '#f6f8f5'
  const paper = tok('--paper') || '#ffffff'
  const textCol = tok('--text') || '#192720'
  const bodyCol = tok('--body') || '#35433e'
  const mutedCol = tok('--muted') || '#64736d'
  const lineCol = tok('--line') || '#dfe6df'
  const softCol = tok('--soft') || '#f3f6f3'
  const accent = it.accent || tok('--' + it.type) || tok('--brand') || '#176d50'
  const fontFamily = '"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif'

  const W = 960
  const padOut = 48
  const cardX = padOut
  const cardW = W - padOut * 2
  const innerPad = 48
  const contentW = cardW - innerPad * 2

  // Measure layout using offscreen canvas
  const measureCanvas = document.createElement('canvas')
  const mctx = measureCanvas.getContext('2d')

  let visualImg = null
  let visualH = 0
  if (it.type === 'visual') {
    try {
      if (it.visual?.mode === 'image' && safeUrl(it.visual.src, true)) {
        visualImg = await loadImage(it.visual.src)
        visualH = Math.min(420, Math.max(220, Math.round(cardW * (visualImg.height / visualImg.width))))
      } else {
        const p = art.preset(it.visual?.preset)
        visualImg = await loadImage(svgToDataUrl(p.render(), cs))
        visualH = p.full ? 280 : 230
      }
    } catch { visualImg = null; visualH = 0 }
  }

  mctx.font = `700 32px ${fontFamily}`
  const titleLines = it.title ? wrapTextLines(mctx, it.title, contentW) : []
  const bodySize = it.type === 'quote' ? 28 : 25
  const bodyLH = it.type === 'quote' ? 46 : 40
  mctx.font = `${it.type === 'quote' ? 500 : 400} ${bodySize}px ${fontFamily}`
  const bodyLines = wrapTextLines(mctx, it.body, contentW - (it.type === 'quote' ? 28 : 0))

  let cardH = visualH + innerPad
  cardH += 44 // badge row
  if (titleLines.length) cardH += titleLines.length * 44 + 14
  cardH += bodyLines.length * bodyLH + 22
  if (it.type === 'link' && it.url) cardH += 64
  if (it.tags.length) cardH += 46
  cardH += 54 // footer
  cardH += innerPad

  const H = cardH + padOut * 2
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')

  // Outer backdrop
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)

  // Card surface with subtle shadow
  ctx.save()
  ctx.shadowColor = 'rgba(20, 40, 30, 0.10)'
  ctx.shadowBlur = 32
  ctx.shadowOffsetY = 10
  roundRectPath(ctx, cardX, padOut, cardW, cardH, 28)
  ctx.fillStyle = paper
  ctx.fill()
  ctx.restore()

  ctx.save()
  roundRectPath(ctx, cardX, padOut, cardW, cardH, 28)
  ctx.clip()

  let y = padOut
  if (visualImg && visualH > 0) {
    if (it.visual?.mode === 'image') {
      const ratio = Math.max(cardW / visualImg.width, visualH / visualImg.height)
      const dw = visualImg.width * ratio
      const dh = visualImg.height * ratio
      ctx.drawImage(visualImg, cardX + (cardW - dw) / 2, y + (visualH - dh) / 2, dw, dh)
    } else {
      const p = art.preset(it.visual?.preset)
      ctx.fillStyle = tok('--sky') || softCol
      ctx.fillRect(cardX, y, cardW, visualH)
      if (p.full) {
        ctx.drawImage(visualImg, cardX, y, cardW, visualH)
      } else {
        const s = 150
        ctx.imageSmoothingEnabled = false
        ctx.drawImage(visualImg, cardX + (cardW - s) / 2, y + (visualH - s) / 2, s, s)
        ctx.imageSmoothingEnabled = true
      }
    }
    ctx.fillStyle = lineCol
    ctx.fillRect(cardX, y + visualH - 1, cardW, 1)
    y += visualH
  }

  y += innerPad
  const x = cardX + innerPad

  // Type badge pill
  const label = TYPE_META[it.type].label
  ctx.font = `600 20px ${fontFamily}`
  const badgeW = ctx.measureText(label).width + 44
  roundRectPath(ctx, x, y - 2, badgeW, 34, 17)
  ctx.fillStyle = softCol
  ctx.fill()
  ctx.beginPath()
  ctx.arc(x + 17, y + 15, 5, 0, Math.PI * 2)
  ctx.fillStyle = accent
  ctx.fill()
  ctx.fillStyle = accent
  ctx.fillText(label, x + 30, y + 22)

  // Date top-right
  ctx.font = `500 20px Consolas, monospace`
  ctx.fillStyle = mutedCol
  const dateW = ctx.measureText(it.createdAt).width
  ctx.fillText(it.createdAt, cardX + cardW - innerPad - dateW, y + 22)
  y += 54

  // Title
  if (titleLines.length) {
    ctx.font = `700 32px ${fontFamily}`
    ctx.fillStyle = textCol
    for (const line of titleLines) {
      ctx.fillText(line, x, y + 28)
      y += 44
    }
    y += 14
  }

  // Body (with accent quote bar for quote cards)
  if (it.type === 'quote') {
    const barH = Math.max(bodyLH, bodyLines.length * bodyLH - 8)
    roundRectPath(ctx, x, y + 4, 6, barH, 3)
    ctx.fillStyle = accent
    ctx.fill()
  }
  ctx.font = `${it.type === 'quote' ? 500 : 400} ${bodySize}px ${fontFamily}`
  ctx.fillStyle = it.type === 'quote' ? textCol : bodyCol
  for (const line of bodyLines) {
    ctx.fillText(line, x + (it.type === 'quote' ? 26 : 0), y + bodySize + 4)
    y += bodyLH
  }
  y += 16

  // Link pill
  if (it.type === 'link' && it.url) {
    roundRectPath(ctx, x, y, contentW, 48, 12)
    ctx.fillStyle = softCol
    ctx.fill()
    ctx.font = `600 20px Consolas, ${fontFamily}`
    ctx.fillStyle = accent
    const host = hostLabel(it.url).slice(0, 48)
    ctx.fillText(host + '  ↗', x + 18, y + 31)
    y += 64
  }

  // Tags
  if (it.tags.length) {
    let tx = x
    ctx.font = `500 18px ${fontFamily}`
    for (const t of it.tags) {
      const txt = '#' + t
      const tw = ctx.measureText(txt).width + 22
      if (tx + tw > cardX + cardW - innerPad) break
      roundRectPath(ctx, tx, y, tw, 30, 8)
      ctx.fillStyle = softCol
      ctx.fill()
      ctx.fillStyle = mutedCol
      ctx.fillText(txt, tx + 11, y + 21)
      tx += tw + 10
    }
    y += 46
  }

  // Footer divider & signature
  ctx.fillStyle = lineCol
  ctx.fillRect(x, y, contentW, 1)
  y += 34
  ctx.font = `500 19px ${fontFamily}`
  ctx.fillStyle = mutedCol
  if (it.source) ctx.fillText('—— ' + it.source, x, y)
  const brand = "Karen's Curio"
  ctx.font = `600 19px ${fontFamily}`
  ctx.fillStyle = accent
  const bw = ctx.measureText(brand).width
  ctx.fillText(brand, cardX + cardW - innerPad - bw, y)
  ctx.restore()

  // Card border stroke
  roundRectPath(ctx, cardX + 0.5, padOut + 0.5, cardW - 1, cardH - 1, 28)
  ctx.strokeStyle = lineCol
  ctx.lineWidth = 1.5
  ctx.stroke()

  try {
    const dataUrl = canvas.toDataURL('image/png')
    const a = document.createElement('a')
    a.href = dataUrl
    a.download = `curio-${it.id}.png`
    a.click()
    showToast('已保存分享卡片图片')
  } catch {
    showToast('外链图片存在跨域限制，请使用本地上传图或内置像素画')
  }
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
  const seedItems = (Array.isArray(seedRaw) ? seedRaw : []).map(normalizeItem).filter(Boolean)
  const seedById = new Map(seedItems.map(x => [x.id, x]))
  const curSeedSig = seedSignature(seedItems)
  const curSeedHashes = buildSeedHashes(seedItems)
  let items = []
  let hasLocalOverride = false
  let hasUnbackedChanges = false
  let localMeta = { editedIds: [], deletedIds: [], conflicts: [] }
  let startupConflictCount = 0
  let lastImportSnapshot = null

  function computeLocalMeta(itemList, prevConflicts = []) {
    const byIdMap = new Map(itemList.map(x => [x.id, x]))
    const editedIds = []
    for (const it of itemList) {
      if (seedById.has(it.id) && itemHash(it) !== curSeedHashes[it.id]) {
        editedIds.push(it.id)
      }
    }
    const deletedIds = []
    for (const sc of seedItems) {
      if (!byIdMap.has(sc.id)) deletedIds.push(sc.id)
    }
    const conflictMap = new Map()
    for (const cf of (Array.isArray(prevConflicts) ? prevConflicts : [])) {
      if (!cf || typeof cf.id !== 'string') continue
      const localItem = byIdMap.get(cf.id)
      const seedItem = seedById.get(cf.id)
      if (localItem && seedItem && itemHash(localItem) !== curSeedHashes[cf.id]) {
        conflictMap.set(cf.id, {
          id: cf.id,
          localTitle: localItem.title || localItem.body.slice(0, 18),
          upstreamTitle: seedItem.title || seedItem.body.slice(0, 18)
        })
      }
    }
    return { editedIds, deletedIds, conflicts: [...conflictMap.values()] }
  }

  try {
    hasUnbackedChanges = localStorage.getItem(DIRTY_KEY) === '1'
    const savedSig = localStorage.getItem(SEED_SIG_KEY)
    const savedBase = readStore(SEED_BASE_KEY, null)
    const savedMeta = readStore(META_KEY, null)
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved !== null) {
      const parsed = JSON.parse(saved)
      if (Array.isArray(parsed)) {
        const valid = parsed.map(normalizeItem).filter(Boolean)
        const isUsableList = parsed.length === 0 || valid.length > 0
        if (isUsableList) {
          if (savedSig !== curSeedSig) {
            // 3-way seed merge: refresh only untouched seed items, preserve local edits/deletes, surface conflicts
            const prevHashes = savedBase && typeof savedBase.hashes === 'object' && savedBase.hashes ? savedBase.hashes : null
            const editedSet = new Set(Array.isArray(savedMeta?.editedIds) ? savedMeta.editedIds : [])
            const deletedSet = new Set(Array.isArray(savedMeta?.deletedIds) ? savedMeta.deletedIds : [])
            const merged = []
            const seen = new Set()
            const conflicts = []
            for (const it of valid) {
              if (!seedById.has(it.id)) {
                merged.push(it)
              } else {
                const fresh = seedById.get(it.id)
                const localH = itemHash(it)
                const curH = curSeedHashes[it.id]
                const prevH = prevHashes ? prevHashes[it.id] : undefined
                if (localH === curH) {
                  merged.push(it)
                } else {
                  const localModified = editedSet.has(it.id) || (prevH !== undefined ? localH !== prevH : true)
                  const upstreamChanged = prevH !== undefined ? curH !== prevH : false
                  if (!localModified) {
                    merged.push(cloneItem(fresh))
                  } else if (upstreamChanged) {
                    merged.push(it)
                    conflicts.push({
                      id: it.id,
                      localTitle: it.title || it.body.slice(0, 18),
                      upstreamTitle: fresh.title || fresh.body.slice(0, 18)
                    })
                  } else {
                    merged.push(it)
                  }
                }
              }
              seen.add(it.id)
            }
            for (const s of seedItems) {
              if (!seen.has(s.id)) {
                const wasInPrevSeed = prevHashes !== null && Object.prototype.hasOwnProperty.call(prevHashes, s.id)
                const localDeleted = deletedSet.has(s.id) || wasInPrevSeed
                if (!localDeleted) {
                  merged.push(cloneItem(s))
                  seen.add(s.id)
                }
              }
            }
            items = merged
            hasLocalOverride = true
            localMeta = computeLocalMeta(items, [...(savedMeta?.conflicts || []), ...conflicts])
            startupConflictCount = localMeta.conflicts.length
            writeKeyTransaction([
              [STORAGE_KEY, JSON.stringify(items)],
              [SEED_SIG_KEY, curSeedSig],
              [SEED_BASE_KEY, JSON.stringify({ sig: curSeedSig, hashes: curSeedHashes })],
              [META_KEY, JSON.stringify(localMeta)]
            ])
          } else {
            items = valid
            hasLocalOverride = true
            localMeta = computeLocalMeta(items, savedMeta?.conflicts || [])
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
    if (!hasLocalOverride) {
      localStorage.setItem(SEED_SIG_KEY, curSeedSig)
      localStorage.setItem(SEED_BASE_KEY, JSON.stringify({ sig: curSeedSig, hashes: curSeedHashes }))
    }
  } catch {}
  if (!hasLocalOverride) items = seedItems.map(cloneItem)

  function syncDirtyIndicator() {
    $('backupDot').hidden = !hasUnbackedChanges && !localMeta.conflicts.length
    $('backup').title = localMeta.conflicts.length
      ? `预置更新存在 ${localMeta.conflicts.length} 张同 ID 冲突，点击备份面板查看`
      : (hasUnbackedChanges ? '有未导出的本地修改，点击导出 JSON 备份' : '导入 / 导出 JSON 备份')
  }
  syncDirtyIndicator()

  function persist(markDirty = true, nextItems = items, opts = {}) {
    const { action = '保存', conflicts = localMeta.conflicts, clearLocalItems = false } = opts
    const nextMeta = clearLocalItems ? { editedIds: [], deletedIds: [], conflicts: [] } : computeLocalMeta(nextItems, conflicts)
    const entries = clearLocalItems
      ? [
          [SEED_SIG_KEY, curSeedSig],
          [SEED_BASE_KEY, JSON.stringify({ sig: curSeedSig, hashes: curSeedHashes })],
          [STORAGE_KEY, null],
          [META_KEY, null],
          [DIRTY_KEY, null]
        ]
      : [
          [STORAGE_KEY, JSON.stringify(nextItems)],
          [SEED_SIG_KEY, curSeedSig],
          [SEED_BASE_KEY, JSON.stringify({ sig: curSeedSig, hashes: curSeedHashes })],
          [META_KEY, JSON.stringify(nextMeta)],
          [DIRTY_KEY, markDirty ? '1' : null]
        ]
    const tx = writeKeyTransaction(entries)
    if (!tx.ok) {
      const message = tx.rolledBack
        ? action + '失败，原有卡片未改动。请检查浏览器存储权限或剩余空间后重试。'
        : action + '失败，旧卡片未能完整恢复。请勿刷新或关闭页面，请立即在备份面板导出 items.json 保存操作前的卡片。'
      const error = $('backupDialog').open ? $('backupError') : $('editor').open ? $('formError') : null
      if (error) {
        error.textContent = message
        error.hidden = false
      } else {
        showToast(message)
      }
      return false
    }
    items = nextItems
    hasLocalOverride = !clearLocalItems
    hasUnbackedChanges = clearLocalItems ? false : markDirty
    localMeta = nextMeta
    syncDirtyIndicator()
    return true
  }

  function clearDirty() {
    hasUnbackedChanges = false
    try {
      localStorage.removeItem(DIRTY_KEY)
    } catch {}
    syncDirtyIndicator()
  }

  let activeType = ''
  let activeTag = ''
  let onlyStarred = false
  let sortMode = 'newest' // 'newest' | 'oldest' | 'shuffle'
  let shuffleSeed = 1
  let pinnedExpanded = false
  let lastStrollId = ''
  let lastColCount = 0
  const q = $('query')

  function columnCount() {
    if (window.innerWidth <= 640) return 1
    if (window.innerWidth <= 980) return 2
    return 3
  }

  function estimateHeight(it) {
    let h = 130 + Math.min(260, it.body.length * 0.55)
    if (it.title) h += 32
    if (it.type === 'visual') h += 180
    if (it.type === 'link') h += 46
    return h
  }

  function filteredItems() {
    const term = q.value.trim().toLowerCase()
    const list = items
      .filter(it => {
        if (activeType && it.type !== activeType) return false
        if (onlyStarred && !it.pinned) return false
        if (activeTag && !it.tags.includes(activeTag)) return false
        if (!term) return true
        return [it.title, it.body, it.source, it.url, it.visual?.caption, TYPE_META[it.type].label, ...it.tags]
          .filter(Boolean).join(' ').toLowerCase().includes(term)
      })
    if (sortMode === 'oldest') return list.sort((a, b) => a.createdAt.localeCompare(b.createdAt))
    if (sortMode === 'shuffle') return list.sort((a, b) => hashString(a.id + ':' + shuffleSeed).localeCompare(hashString(b.id + ':' + shuffleSeed)))
    return list.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }

  function renderFilters() {
    const counts = { all: items.length, quote: 0, visual: 0, link: 0, star: 0 }
    for (const it of items) {
      counts[it.type]++
      if (it.pinned) counts.star++
    }
    $('summary').textContent = `共收录 ${counts.all} 张卡片 · 灵感 ${counts.quote} · 画廊 ${counts.visual} · 宝藏 ${counts.link}${hasLocalOverride ? ' · 已启用本地存档' : ''}`
    const tabs = [
      ['', '全部', counts.all],
      ['quote', '灵感摘录', counts.quote],
      ['visual', '角色画廊', counts.visual],
      ['link', '宝藏收藏', counts.link]
    ]
    const sortLabels = { newest: '最新优先', oldest: '最早收藏', shuffle: '随机排布' }
    $('typeFilters').innerHTML = tabs.map(([val, label, n]) =>
      `<button type="button" data-type="${val}" aria-pressed="${activeType === val}">${label}<span class="cnt">${n}</span></button>`
    ).join('') + `<button type="button" class="starToggle" data-star-filter aria-pressed="${onlyStarred}">${icon('star')}<span>星标</span><span class="cnt">${counts.star}</span></button>`
      + `<button type="button" class="sortToggle" data-cycle-sort title="切换排序（最新 / 最早 / 随机）" aria-pressed="${sortMode !== 'newest'}">${icon('shuffle')}<span>${sortLabels[sortMode]}</span></button>`

    const tagCounts = new Map()
    for (const it of items) {
      if (activeType && it.type !== activeType) continue
      for (const t of it.tags) tagCounts.set(t, (tagCounts.get(t) || 0) + 1)
    }
    const topTags = [...tagCounts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'zh-CN')).slice(0, 14)
    const toggle = $('showTags')
    const bar = $('tagBar')
    toggle.hidden = bar.hidden = !topTags.length
    if (bar.hidden) {
      bar.classList.remove('showTags')
      toggle.setAttribute('aria-expanded', 'false')
      bar.replaceChildren()
      return
    }
    toggle.textContent = activeTag ? '标签 · ' + activeTag : '标签'
    bar.innerHTML = `<span class="tagBarLabel">标签：</span>` + topTags.map(([tag, n]) =>
      `<button type="button" class="tagPill" data-tag="${esc(tag)}" aria-pressed="${activeTag === tag}">#${esc(tag)} <span>${n}</span></button>`
    ).join('')
  }

  function cardHtml(it) {
    const meta = TYPE_META[it.type]
    const visual = it.type === 'visual' ? renderVisualStage(it.visual) : ''
    const title = it.title ? `<h2 class="cardTitle">${esc(it.title)}</h2>` : ''
    const body = it.type === 'quote'
      ? `<blockquote class="quoteBlock">${esc(it.body)}</blockquote>`
      : `<p class="cardBody">${esc(it.body)}</p>`
    const resolvedUrl = it.type === 'link' && it.url ? resolveItemHref(it.url) : ''
    const isExt = /^https?:/i.test(resolvedUrl) && !/^http:\/\/(?:127\.0\.0\.1|localhost):417[3-8](?:\/|$)/i.test(resolvedUrl)
    const link = resolvedUrl
      ? `<a class="linkStrip" href="${esc(resolvedUrl)}" ${isExt ? 'target="_blank" rel="noopener noreferrer"' : ''} data-stop><span class="linkHost">${esc(hostLabel(it.url))}</span>${icon('external')}</a>`
      : ''
    const tags = it.tags.map(t => `<button type="button" class="cardTag" data-tag="${esc(t)}" data-stop>#${esc(t)}</button>`).join('')
    const accentCls = it.accent ? ' hasCustomAccent' : ''
    const accentStyle = it.accent ? ` style="--customAccent:${esc(it.accent)}"` : ''
    return `<article class="curioCard type-${it.type}${accentCls}" data-open="${esc(it.id)}" tabindex="0" role="button" aria-label="查看卡片：${esc(it.title || meta.label)}"${accentStyle}>
      ${visual}
      <div class="cardInner">
        <div class="cardHead">
          <span class="typeBadge"><i></i>${meta.label}</span>
          <div class="cardBtns">
            <button type="button" class="miniIconBtn${it.pinned ? ' starred' : ''}" data-pin="${esc(it.id)}" data-stop title="${it.pinned ? '取消星标' : '星标置顶'}" aria-label="星标">${icon('star')}</button>
            <button type="button" class="miniIconBtn" data-edit="${esc(it.id)}" data-stop title="编辑卡片" aria-label="编辑">${icon('edit')}</button>
          </div>
        </div>
        ${title}
        ${body}
        ${link}
        <div class="cardFoot">
          <div class="cardTags">${tags}</div>
          <div class="cardMeta">${it.source ? `<span>${esc(it.source)}</span>` : ''}<time>${it.createdAt.slice(5).replace('-', '/')}</time></div>
        </div>
      </div>
    </article>`
  }

  function renderMasonry(list) {
    const cols = columnCount()
    lastColCount = cols
    if (!list.length) return ''
    const buckets = Array.from({ length: cols }, () => ({ html: [], height: 0 }))
    for (const it of list) {
      let best = 0
      for (let i = 1; i < cols; i++) {
        if (buckets[i].height < buckets[best].height) best = i
      }
      buckets[best].html.push(cardHtml(it))
      buckets[best].height += estimateHeight(it)
    }
    return buckets.map(b => `<div class="masonryCol">${b.html.join('')}</div>`).join('')
  }

  function render() {
    renderFilters()
    const shown = filteredItems()
    const pinned = shown.filter(it => it.pinned)
    const rest = shown.filter(it => !it.pinned)
    const splitPinned = !onlyStarred && pinned.length > 0 && rest.length > 0
    const pinSec = $('pinnedSection')
    if (splitPinned) {
      const limit = 4
      const canCollapse = pinned.length > limit
      const visiblePinned = canCollapse && !pinnedExpanded ? pinned.slice(0, limit) : pinned
      const toggleHtml = canCollapse
        ? `<button type="button" class="pinExpandBtn" data-toggle-pinned aria-expanded="${pinnedExpanded}">${pinnedExpanded ? '收起精选 ↑' : `展开全部 ${pinned.length} 张 ↓`}</button>`
        : ''
      pinSec.hidden = false
      pinSec.innerHTML = `<div class="sectionLabel">${icon('star')}<span>星标精选</span><small>${pinned.length} 张</small>${toggleHtml}</div>
        <div class="pinnedGrid">${visiblePinned.map(cardHtml).join('')}</div>`
      $('wall').innerHTML = renderMasonry(rest)
    } else {
      pinSec.hidden = true
      pinSec.innerHTML = ''
      $('wall').innerHTML = renderMasonry([...pinned, ...rest])
    }
    $('empty').hidden = shown.length > 0
    $('report').textContent = `当前显示 ${shown.length} 张卡片`
  }

  window.addEventListener('resize', () => {
    if (columnCount() !== lastColCount) render()
  })

  // Editor state
  const form = $('itemForm')
  let editorVisualMode = 'preset'
  let editorPreset = 'wolf'
  let editorUploadedSrc = ''
  let editorAccent = ''

  function renderAccentPicker() {
    $('accentPicker').innerHTML = ACCENT_SWATCHES.map(s =>
      `<button type="button" class="accentDot" data-accent="${s.hex}" aria-pressed="${editorAccent === s.hex}" ${s.hex ? `style="--dot:${s.hex}"` : ''}>${s.hex ? '<i></i>' : ''}<span>${s.label}</span></button>`
    ).join('')
  }

  function syncVisualPreview() {
    const caption = form.caption.value.trim()
    let v
    if (editorVisualMode === 'preset') {
      v = { mode: 'preset', preset: editorPreset, caption }
    } else if (editorVisualMode === 'upload') {
      v = editorUploadedSrc ? { mode: 'image', src: editorUploadedSrc, caption } : { mode: 'preset', preset: editorPreset, caption: caption || '可点选、粘贴 (Ctrl+V) 或拖入图片' }
    } else {
      const url = safeUrl(form.imageUrl.value, true)
      v = url ? { mode: 'image', src: url, caption } : { mode: 'preset', preset: editorPreset, caption: caption || '输入有效图片地址即可预览' }
    }
    $('visualPreview').innerHTML = renderVisualStage(v)
  }

  function syncVisualTabs() {
    form.querySelectorAll('[data-vmode]').forEach(btn => {
      btn.setAttribute('aria-pressed', btn.dataset.vmode === editorVisualMode)
    })
    $('vPresetBox').hidden = editorVisualMode !== 'preset'
    $('vUploadBox').hidden = editorVisualMode !== 'upload'
    $('vUrlBox').hidden = editorVisualMode !== 'url'
    $('vPresetBox').innerHTML = art.presets.map(p =>
      `<button type="button" class="presetChoice" data-preset="${p.id}" aria-pressed="${editorPreset === p.id}">${art.sprite(p.id === 'beacon' ? 'curio' : p.id)}<span>${esc(p.label)}</span></button>`
    ).join('')
    syncVisualPreview()
  }

  function syncFormType(type) {
    $('visualFields').hidden = type !== 'visual'
    $('linkFields').hidden = type !== 'link'
    $('bodyLabel').textContent = TYPE_META[type].bodyLabel
    if (type === 'visual') syncVisualTabs()
  }

  async function ingestImageFile(file, sourceMsg) {
    try {
      editorUploadedSrc = await compressImage(file)
      form.type.value = 'visual'
      editorVisualMode = 'upload'
      syncFormType('visual')
      showToast(sourceMsg)
    } catch (err) {
      $('formError').textContent = err.message
      $('formError').hidden = false
    }
  }

  function openEditor(item = null) {
    form.reset()
    $('formError').hidden = true
    resetConfirm($('deleteBtn'), '删除卡片')
    const type = item?.type || (activeType || 'quote')
    form.id.value = item?.id || ''
    form.type.value = type
    form.title.value = item?.title || ''
    form.body.value = item?.body || ''
    form.source.value = item?.source || ''
    form.tags.value = item ? item.tags.join(', ') : ''
    form.url.value = item?.url || ''
    form.pinned.checked = !!item?.pinned
    form.caption.value = item?.visual?.caption || ''
    editorPreset = item?.visual?.preset || 'wolf'
    editorAccent = item?.accent || ''
    editorUploadedSrc = ''
    form.imageUrl.value = ''
    if (item?.visual?.mode === 'image') {
      if (item.visual.src.startsWith('data:image/')) {
        editorVisualMode = 'upload'
        editorUploadedSrc = item.visual.src
      } else {
        editorVisualMode = 'url'
        form.imageUrl.value = item.visual.src
      }
    } else {
      editorVisualMode = 'preset'
    }
    $('editorTitle').textContent = item ? '编辑卡片' : '记一张新卡片'
    $('deleteBtn').hidden = !item
    renderAccentPicker()
    syncFormType(type)
    $('editor').showModal()
    ;(type === 'quote' ? form.body : form.title).focus()
  }

  form.addEventListener('change', event => {
    if (event.target.name === 'type') syncFormType(event.target.value)
  })
  form.imageUrl.addEventListener('input', syncVisualPreview)
  form.caption.addEventListener('input', syncVisualPreview)

  $('imageFile').addEventListener('change', event => {
    const file = event.target.files?.[0]
    if (file) ingestImageFile(file, '图片已压缩加载')
  })

  // Ctrl+V paste image or URL directly inside #editor
  document.addEventListener('paste', event => {
    if (!$('editor').open) return
    const itemsList = event.clipboardData?.items
    if (itemsList) {
      for (const clip of itemsList) {
        if (clip.type.startsWith('image/')) {
          const file = clip.getAsFile()
          if (file) {
            event.preventDefault()
            ingestImageFile(file, '已从剪贴板粘贴图片')
            return
          }
        }
      }
    }
    const text = event.clipboardData?.getData('text/plain')?.trim() || ''
    if (/^https?:\/\/\S+$/i.test(text) && event.target.name !== 'url' && event.target.name !== 'imageUrl') {
      if (form.type.value === 'quote' && !form.body.value.trim()) {
        event.preventDefault()
        form.type.value = 'link'
        syncFormType('link')
        form.url.value = text
        form.title.focus()
        showToast('已识别链接并切至「宝藏收藏」')
      }
    }
  })

  // Drag & drop local image onto #editor
  const editorDialog = $('editor')
  editorDialog.addEventListener('dragover', event => {
    if (event.dataTransfer?.types?.includes('Files')) {
      event.preventDefault()
      editorDialog.classList.add('dragOver')
    }
  })
  editorDialog.addEventListener('dragleave', event => {
    if (event.target === editorDialog) editorDialog.classList.remove('dragOver')
  })
  editorDialog.addEventListener('drop', event => {
    editorDialog.classList.remove('dragOver')
    const file = [...(event.dataTransfer?.files || [])].find(f => f.type.startsWith('image/'))
    if (file) {
      event.preventDefault()
      ingestImageFile(file, '已拖入并压缩图片')
    }
  })

  $('vPresetBox').addEventListener('click', event => {
    const btn = event.target.closest('[data-preset]')
    if (!btn) return
    editorPreset = btn.dataset.preset
    syncVisualTabs()
  })

  form.addEventListener('click', event => {
    const modeBtn = event.target.closest('[data-vmode]')
    if (modeBtn) {
      editorVisualMode = modeBtn.dataset.vmode
      syncVisualTabs()
      return
    }
    const accBtn = event.target.closest('[data-accent]')
    if (accBtn) {
      editorAccent = accBtn.dataset.accent
      renderAccentPicker()
    }
  })

  form.onsubmit = event => {
    event.preventDefault()
    const err = $('formError')
    err.hidden = true
    const type = form.type.value
    const body = form.body.value.trim()
    if (!body) {
      err.textContent = '请填写正文内容。'
      err.hidden = false
      return
    }
    const raw = {
      id: form.id.value || undefined,
      type,
      title: form.title.value.trim(),
      body,
      source: form.source.value.trim(),
      tags: form.tags.value.split(/[\s,，、#]+/).filter(Boolean),
      pinned: form.pinned.checked,
      accent: editorAccent,
      createdAt: form.id.value ? (items.find(x => x.id === form.id.value)?.createdAt || todayIso()) : todayIso()
    }
    if (type === 'link') {
      const url = safeUrl(form.url.value)
      if (!url) {
        err.textContent = '请填写有效的 http(s) 链接或 ./ / ../ 相对路径。'
        err.hidden = false
        return
      }
      raw.url = url
    }
    if (type === 'visual') {
      const caption = form.caption.value.trim()
      if (editorVisualMode === 'upload') {
        if (!editorUploadedSrc) {
          err.textContent = '请先选择或粘贴一张图片，或切回内置像素画。'
          err.hidden = false
          return
        }
        raw.visual = { mode: 'image', src: editorUploadedSrc, caption }
      } else if (editorVisualMode === 'url') {
        const src = safeUrl(form.imageUrl.value, true)
        if (!src) {
          err.textContent = '请填写有效的图片地址（https:// 或 ./ 相对路径）。'
          err.hidden = false
          return
        }
        raw.visual = { mode: 'image', src, caption }
      } else {
        raw.visual = { mode: 'preset', preset: editorPreset, caption }
      }
    }
    const clean = normalizeItem(raw)
    const nextItems = items.map(cloneItem)
    const idx = nextItems.findIndex(x => x.id === clean.id)
    if (idx >= 0) nextItems[idx] = clean
    else nextItems.unshift(clean)
    if (!persist(true, nextItems)) return
    $('editor').close()
    render()
    showToast(idx >= 0 ? '已更新卡片' : '已收入陈列馆')
  }

  $('deleteBtn').onclick = () => {
    const id = form.id.value
    if (!id) return
    if (!armConfirm($('deleteBtn'), '再点一次确认删除')) return
    const nextItems = items.filter(x => x.id !== id)
    if (!persist(true, nextItems, { action: '删除' })) return
    $('editor').close()
    render()
    showToast('已删除卡片')
  }

  function openLightbox(src, caption) {
    $('lightboxImg').src = src
    $('lightboxImg').alt = caption || '大图预览'
    const cap = $('lightboxCap')
    if (caption) { cap.textContent = caption; cap.hidden = false }
    else cap.hidden = true
    $('lightbox').showModal()
  }
  $('lightbox').addEventListener('click', event => {
    if (event.target === $('lightbox')) $('lightbox').close()
  })

  function openSpotlight(it, isStroll = false) {
    const meta = TYPE_META[it.type]
    const accentStyle = it.accent ? `--cardAccent:${esc(it.accent)}` : `--cardAccent:var(--${it.type})`
    $('spotHead').innerHTML = `${icon(isStroll ? 'shuffle' : 'spark')}<h2 id="spotTitle">${esc(it.title || meta.label)}</h2>`
    const visual = it.type === 'visual' ? `<div class="spotVisual">${renderVisualStage(it.visual, true)}</div>` : ''
    const body = it.type === 'quote'
      ? `<blockquote class="spotQuote" style="${accentStyle}">${esc(it.body)}</blockquote>`
      : `<p class="spotBodyText">${esc(it.body)}</p>`
    const resolvedUrl = it.type === 'link' && it.url ? resolveItemHref(it.url) : ''
    const isExt = /^https?:/i.test(resolvedUrl) && !/^http:\/\/(?:127\.0\.0\.1|localhost):417[3-8](?:\/|$)/i.test(resolvedUrl)
    const link = resolvedUrl
      ? `<a class="linkStrip" style="${accentStyle}" href="${esc(resolvedUrl)}" ${isExt ? 'target="_blank" rel="noopener noreferrer"' : ''}><span class="linkHost">${esc(it.url)}</span>${icon('external')}</a>`
      : ''
    const tags = it.tags.map(t => `<button type="button" class="cardTag" data-spot-tag="${esc(t)}">#${esc(t)}</button>`).join('')
    $('spotBody').innerHTML = `
      ${visual}
      <div class="spotMeta">
        <span class="typeBadge" style="${accentStyle}"><i></i>${meta.label}</span>
        ${it.source ? `<span>来源：${esc(it.source)}</span>` : ''}
        <time>${it.createdAt}</time>
      </div>
      ${body}
      ${link}
      ${tags ? `<div class="cardTags" style="margin-top:12px">${tags}</div>` : ''}
      <div class="dialogActions">
        ${isStroll ? `<button type="button" class="toolBtn" id="strollAgain">${icon('shuffle')}再抽一张</button>` : ''}
        <button type="button" class="toolBtn" id="copySpot">${icon('copy')}复制文字</button>
        <button type="button" class="toolBtn" id="saveCardPng">${icon('image')}保存为图片</button>
        <span class="spacer"></span>
        <button type="button" class="toolBtn" id="editSpot">${icon('edit')}编辑</button>
      </div>`
    $('copySpot').onclick = async () => {
      const text = [it.title, it.body, it.url, it.source ? `—— ${it.source}` : ''].filter(Boolean).join('\n')
      try {
        await navigator.clipboard.writeText(text)
        showToast('已复制到剪贴板')
      } catch {
        showToast('浏览器限制了剪贴板，请手动选中复制')
      }
    }
    $('saveCardPng').onclick = () => exportCardPng(it)
    $('editSpot').onclick = () => {
      $('spotlight').close()
      openEditor(it)
    }
    if (isStroll && $('strollAgain')) {
      $('strollAgain').onclick = () => stroll()
    }
    if (!$('spotlight').open) $('spotlight').showModal()
  }

  function stroll() {
    const pool = filteredItems().length ? filteredItems() : items
    if (!pool.length) return showToast('还没有可漫步的卡片')
    const candidates = pool.length > 1 ? pool.filter(x => x.id !== lastStrollId) : pool
    const picked = candidates[Math.floor(Math.random() * candidates.length)]
    lastStrollId = picked.id
    openSpotlight(picked, true)
  }

  // Backup / Import / Export
  function downloadText(filename, content, mime) {
    const blob = new Blob([content], { type: mime })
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
          <button type="button" class="toolBtn" data-conflict-keep="${esc(cf.id)}">保留本地</button>
          <button type="button" class="toolBtn" data-conflict-upstream="${esc(cf.id)}">采用预置</button>
        </div>
      </div>`).join('')
  }

  function refreshBackupDialog() {
    $('backupStats').textContent = `当前共 ${items.length} 张卡片（星标 ${items.filter(x => x.pinned).length} 张） · ${hasUnbackedChanges ? '有未导出的本地修改' : (hasLocalOverride ? '已导出最新备份' : '使用初始预置数据')}`
    const quotaEl = $('storageQuota')
    if (quotaEl) {
      const rawBytes = new Blob([JSON.stringify(items)]).size
      const limitBytes = 5 * 1024 * 1024
      const pct = Math.min(100, Math.round((rawBytes / limitBytes) * 1000) / 10)
      const kb = rawBytes >= 1024 * 1024 ? (rawBytes / 1024 / 1024).toFixed(2) + ' MB' : Math.max(1, Math.round(rawBytes / 1024)) + ' KB'
      const warn = pct >= 70
      const inlineImgs = items.filter(it => it.visual?.src?.startsWith('data:image/')).length
      quotaEl.className = 'quotaBox' + (warn ? ' warn' : '')
      quotaEl.innerHTML = `<div class="quotaHead"><span>本地存储估算：<b>${kb}</b> / 5 MB（约 ${pct}%）</span>${inlineImgs ? `<small>含 ${inlineImgs} 张内嵌图片</small>` : ''}</div>
        <div class="quotaTrack"><div class="quotaFill" style="width:${Math.max(pct, 2)}%"></div></div>
        ${warn ? '<small class="quotaTip">占用较高：建议先导出 JSON 备份，大体积图片可改放 ./assets/ 目录以相对路径引用。</small>' : ''}`
    }
    $('restoreImportSnapshot').hidden = !lastImportSnapshot
    renderConflictBox()
  }

  function restoreImportSnapshot() {
    if (!lastImportSnapshot) return
    const snap = lastImportSnapshot
    if (!persist(snap.hasUnbackedChanges, snap.items.map(cloneItem), { action: '恢复快照', conflicts: snap.conflicts })) return
    lastImportSnapshot = null
    if ($('backupDialog').open) $('backupDialog').close()
    render()
    showToast('已恢复导入前的陈列馆卡片')
  }

  $('backup').onclick = () => {
    refreshBackupDialog()
    $('backupError').hidden = true
    resetConfirm($('resetSeed'), '恢复初始示例')
    $('importFile').value = ''
    $('backupDialog').showModal()
  }
  $('restoreImportSnapshot').onclick = restoreImportSnapshot
  $('exportJson').onclick = () => {
    downloadText('items.json', JSON.stringify(items, null, 2) + '\n', 'application/json')
    clearDirty()
    $('backupDialog').close()
    showToast('已导出 items.json，替换 data/items.json 后同步即可发布')
  }
  $('exportJs').onclick = () => {
    downloadText('items.js', 'window.__CURIO_DATA__ = ' + JSON.stringify(items) + ';\n', 'text/javascript')
    clearDirty()
    $('backupDialog').close()
    showToast('已导出 items.js')
  }
  $('importFile').onchange = async event => {
    const file = event.target.files?.[0]
    if (!file) return
    $('backupError').hidden = true
    try {
      const parsed = JSON.parse(await file.text())
      if (!Array.isArray(parsed)) throw new Error('JSON 顶层应为卡片数组')
      if (!parsed.length) throw new Error('导入文件不包含任何卡片')
      const seenIds = new Set()
      const incoming = []
      const errors = []
      parsed.forEach((raw, idx) => {
        const res = validateItemStrict(raw, idx, seenIds)
        if (res.error) errors.push(res.error)
        else incoming.push(res.item)
      })
      if (errors.length) {
        const preview = errors.slice(0, 3).join('；')
        throw new Error(`校验未通过（共 ${errors.length} 处异常）：${preview}${errors.length > 3 ? '…' : ''}`)
      }
      const mode = document.querySelector('input[name="importMode"]:checked')?.value || 'merge'
      const prevById = new Map(items.map(x => [x.id, x]))
      const byId = new Map(mode === 'replace' ? [] : items.map(x => [x.id, cloneItem(x)]))
      for (const it of incoming) byId.set(it.id, it)
      const nextItems = [...byId.values()]
      let added = 0, updated = 0, removed = 0
      for (const it of nextItems) {
        if (!prevById.has(it.id)) added++
        else if (itemHash(prevById.get(it.id)) !== itemHash(it)) updated++
      }
      for (const it of items) {
        if (!byId.has(it.id)) removed++
      }
      const prevSnapshot = {
        items: items.map(cloneItem),
        hasUnbackedChanges,
        conflicts: [...localMeta.conflicts]
      }
      if (!persist(true, nextItems, { action: '导入', conflicts: [] })) return
      lastImportSnapshot = prevSnapshot
      $('backupDialog').close()
      render()
      showToast(
        `已导入 ${incoming.length} 张卡片（新增 ${added} · 更新 ${updated} · 移除 ${removed}）`,
        restoreImportSnapshot
      )
    } catch (err) {
      $('backupError').textContent = '导入出错：' + err.message
      $('backupError').hidden = false
    } finally {
      event.target.value = ''
    }
  }
  $('resetSeed').onclick = () => {
    if (!armConfirm($('resetSeed'), '再点一次确认恢复')) return
    const prevSnapshot = {
      items: items.map(cloneItem),
      hasUnbackedChanges,
      conflicts: [...localMeta.conflicts]
    }
    const freshItems = seedItems.map(cloneItem)
    if (!persist(false, freshItems, { action: '恢复预置', clearLocalItems: true })) return
    lastImportSnapshot = prevSnapshot
    $('backupDialog').close()
    render()
    showToast('已恢复为初始示例卡片', restoreImportSnapshot)
  }

  // Global interactions
  document.addEventListener('click', event => {
    const lb = event.target.closest('[data-lightbox]')
    if (lb) {
      openLightbox(lb.dataset.lightbox, lb.dataset.caption)
      return
    }
    const closeBtn = event.target.closest('[data-close]')
    if (closeBtn) {
      $(closeBtn.dataset.close)?.close()
      return
    }
    const typeBtn = event.target.closest('[data-type]')
    if (typeBtn) {
      activeType = typeBtn.dataset.type
      activeTag = ''
      return render()
    }
    if (event.target.closest('[data-star-filter]')) {
      onlyStarred = !onlyStarred
      return render()
    }
    if (event.target.closest('[data-cycle-sort]')) {
      const order = ['newest', 'oldest', 'shuffle']
      sortMode = order[(order.indexOf(sortMode) + 1) % order.length]
      if (sortMode === 'shuffle') shuffleSeed = Date.now()
      return render()
    }
    if (event.target.closest('[data-toggle-pinned]')) {
      pinnedExpanded = !pinnedExpanded
      return render()
    }
    const spotTagBtn = event.target.closest('[data-spot-tag]')
    if (spotTagBtn) {
      const t = spotTagBtn.dataset.spotTag
      activeTag = activeTag === t ? '' : t
      $('spotlight').close()
      return render()
    }
    const tagBtn = event.target.closest('[data-tag]')
    if (tagBtn) {
      const t = tagBtn.dataset.tag
      activeTag = activeTag === t ? '' : t
      return render()
    }
    const keepConflict = event.target.closest('[data-conflict-keep]')
    if (keepConflict) {
      const cid = keepConflict.dataset.conflictKeep
      const nextConflicts = localMeta.conflicts.filter(cf => cf.id !== cid)
      if (persist(hasUnbackedChanges, items, { conflicts: nextConflicts })) {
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
      const nextItems = items.map(x => x.id === cid ? cloneItem(fresh) : cloneItem(x))
      const nextConflicts = localMeta.conflicts.filter(cf => cf.id !== cid)
      if (persist(true, nextItems, { conflicts: nextConflicts })) {
        refreshBackupDialog()
        render()
        showToast(`已采用新预置版本：${fresh.title || fresh.id}`)
      }
      return
    }
    const pinBtn = event.target.closest('[data-pin]')
    if (pinBtn) {
      const pid = pinBtn.dataset.pin
      const nextItems = items.map(x => x.id === pid ? { ...cloneItem(x), pinned: !x.pinned } : cloneItem(x))
      if (persist(true, nextItems)) render()
      return
    }
    const editBtn = event.target.closest('[data-edit]')
    if (editBtn) {
      const it = items.find(x => x.id === editBtn.dataset.edit)
      if (it) openEditor(it)
      return
    }
    if (event.target.closest('[data-stop]')) return
    const card = event.target.closest('[data-open]')
    if (card) {
      const it = items.find(x => x.id === card.dataset.open)
      if (it) openSpotlight(it, false)
    }
  })

  $('add').onclick = () => openEditor()
  $('emptyAdd').onclick = () => openEditor()
  $('wander').onclick = stroll
  $('showTags').onclick = () => {
    const open = $('tagBar').classList.toggle('showTags')
    $('showTags').setAttribute('aria-expanded', String(open))
  }
  $('reset').onclick = () => {
    activeType = activeTag = q.value = ''
    onlyStarred = false
    render()
  }
  q.oninput = render

  document.addEventListener('keydown', event => {
    if ($('editor').open || $('spotlight').open || $('backupDialog').open || $('lightbox').open || event.isComposing) return
    const typing = ['INPUT', 'TEXTAREA'].includes(event.target.tagName)
    if (!typing && (event.key === 'Enter' || event.key === ' ') && event.target.matches?.('.curioCard[data-open]')) {
      event.preventDefault()
      const it = items.find(x => x.id === event.target.dataset.open)
      if (it) openSpotlight(it, false)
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
    } else if ((event.key === 'n' || event.key === 'N') && !typing && !event.ctrlKey && !event.metaKey) {
      event.preventDefault()
      openEditor()
    } else if ((event.key === 'r' || event.key === 'R') && !typing && !event.ctrlKey && !event.metaKey) {
      event.preventDefault()
      stroll()
    }
  })

  render()
  if (location.hash === '#stroll') {
    stroll()
    try { history.replaceState(history.state, '', location.pathname + location.search) } catch {}
  }
  if (startupConflictCount > 0) {
    showToast(`预置更新已合并：保留了 ${startupConflictCount} 张存在冲突的本地卡片，可在备份面板查看差异`)
  }
}

async function boot() {
  let seed = window.__CURIO_DATA__
  if (!seed) {
    const res = await fetch('./data/items.json')
    if (!res.ok) throw Error('HTTP ' + res.status)
    seed = await res.json()
  }
  init(seed)
}
boot().catch(err => {
  console.error(err)
  $('wall').textContent = '初始卡片数据加载失败，请确认 data/items.js 或 data/items.json 存在。'
})
