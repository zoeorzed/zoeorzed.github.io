'use strict'
const $ = id=>document.getElementById(id)
const esc = s=>String(s??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]))
const icons = {
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
  moon:'M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z',
  sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
  arrow:'M4 12h16m-6-6 6 6-6 6', external:'M6 18 18 6M7 6h11v11',
  down:'M6 9l6 6 6-6',close:'M6 6l12 12M6 18 18 6',
  link:'M10 13a5 5 0 0 0 7 .2l3-3a5 5 0 0 0-7-7l-1.8 1.9M14 11a5 5 0 0 0-7-.2l-3 3a5 5 0 0 0 7 7l1.8-1.9',
  commit:'M2 12h5m10 0h5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
  route:'M8 5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0m13 1a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M8 19a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M5.5 8v8m0 0c0-6 13-1 13-7',
  activity:'M2 12h5l3-8 4 16 3-8h5',
  copy:'M8 8h12v13H8zM4 16V3h11',
  box:'M3 4h18v5H3zM5 9v11h14V9m-9 4h4',
  flag:'M5 22V4c6-5 9 4 16-1v11c-7 5-10-4-16 1',
  swap:'M7 7h12m-3-3 3 3-3 3M17 17H5m3-3-3 3 3 3',
  spark:'M12 3v4m0 10v4M3 12h4m10 0h4M6 6l2.5 2.5m7 7L18 18M18 6l-2.5 2.5m-7 7L6 18',
  term:'M5 6l6 6-6 6m8 0h7',
  book:'M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z',
  star:'M12 3l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.8 6.2 20.9l1.1-6.5-4.7-4.6 6.5-.9Z',
  doc:'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Zm0 0v6h6M8 13h8M8 17h5',
  plus:'M12 5v14M5 12h14',
  edit:'M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z',
  command:'M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3Z',
  sort:'M3 7h12M3 12h8M3 17h4M17 6v12m0 0-3-3m3 3 3-3',
  github:'M9 21v-3.5C5 19 5 15.5 3 15m12 6v-3.5c0-1-.1-1.6-.7-2.2 3.7-.4 6.9-1.7 6.9-6.5 0-1.4-.5-2.6-1.4-3.5.1-.5.6-2-.2-3.3 0 0-1.2-.4-3.9 1.4a14 14 0 0 0-7.3 0C5.7 1.6 4.5 2 4.5 2c-.8 1.3-.3 2.8-.2 3.3A4.9 4.9 0 0 0 3 8.8c0 4.8 3.1 6.1 6.8 6.5-.5.5-.8 1.2-.8 2.2'
}
const icon=name=>icons[name]?`<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path d="${icons[name]}"/></svg>`:''
function readStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw == null ? fallback : JSON.parse(raw)
  } catch { return fallback }
}
function writeStore(key, value) {
  try {
    if (value == null) localStorage.removeItem(key)
    else localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}
function writeRawStore(key, value) {
  try {
    if (value == null) localStorage.removeItem(key)
    else localStorage.setItem(key, String(value))
    return true
  } catch {
    return false
  }
}
let toastTimer
let pendingUndo = null
function showToast(msg, undoAction = null) {
  const el = $('toast')
  if (!el) return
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
  toastTimer = setTimeout(()=>{ el.hidden = true; pendingUndo = null }, undoAction ? 5200 : 2400)
}
document.querySelectorAll('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon))
const html=document.documentElement
const system=matchMedia('(prefers-color-scheme: dark)')
let choice=html.dataset.theme
function theme() {
  const dark=choice?choice==='dark':system.matches
  html.dataset.theme=dark?'dark':'light'
  $('theme').innerHTML=icon(dark?'sun':'moon')
  $('theme').title=dark?'切换至浅色':'切换至深色'
}
theme()
system.addEventListener('change',theme)
$('theme').onclick=()=>{
  choice=html.dataset.theme==='light'?'dark':'light'
  try { localStorage.setItem('hub-theme',choice) } catch {}
  theme()
}
const palettes = [
  { id:'forest', label:'山林', title:'山林绿 · 清爽文艺' },
  { id:'warm', label:'暖纸', title:'暖纸陶 · 温暖陪伴' },
  { id:'geek', label:'极客', title:'夜空靛 · 极客硬核' }
]
let paletteId = palettes.some(p=>p.id===html.dataset.palette) ? html.dataset.palette : 'forest'
function applyPalette() {
  html.dataset.palette = paletteId
  const cur = palettes.find(p=>p.id===paletteId) || palettes[0]
  $('palette').innerHTML = `<i class="swatch" aria-hidden="true"></i><span>${cur.label}</span>`
  $('palette').title = `当前色板：${cur.title}（点击切换）`
}
applyPalette()
$('palette').onclick=()=>{
  const idx = palettes.findIndex(p=>p.id===paletteId)
  paletteId = palettes[(idx + 1) % palettes.length].id
  try { localStorage.setItem('hub-palette', paletteId) } catch {}
  applyPalette()
}
window.addEventListener('storage', event => {
  if (event.key === 'hub-theme' && (event.newValue === 'dark' || event.newValue === 'light')) {
    choice = event.newValue
    theme()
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
    if (savedTheme === 'dark' || savedTheme === 'light') { choice = savedTheme; theme() }
    const savedPal = localStorage.getItem('hub-palette')
    if (palettes.some(p => p.id === savedPal)) { paletteId = savedPal; applyPalette() }
  } catch {}
})
function withThemeParams(href) {
  if (!href || href.startsWith('#')) return href
  if (/^http:\/\/(?:127\.0\.0\.1|localhost):417[3-9](?:\/|$)/i.test(href)) {
    try {
      const u = new URL(href)
      if (u.origin === location.origin) return href
      u.searchParams.set('theme', html.dataset.theme || 'light')
      u.searchParams.set('palette', paletteId)
      return u.href
    } catch { return href }
  }
  if (location.protocol === 'file:' && !/^(?:https?|mailto|javascript):/i.test(href)) {
    try {
      const u = new URL(href, location.href)
      if (u.protocol === 'file:' && u.pathname !== location.pathname && /\.html?$/i.test(u.pathname)) {
        u.searchParams.set('theme', html.dataset.theme || 'light')
        u.searchParams.set('palette', paletteId)
        return u.href
      }
    } catch {}
  }
  return href
}
document.addEventListener('click', event => {
  const a = event.target.closest('a[href]')
  if (!a) return
  const raw = a.getAttribute('href')
  const next = withThemeParams(raw)
  if (next && next !== raw) a.href = next
}, true)
function greetingText(name) {
  const h = new Date().getHours()
  const short = name.replace(/['’]s\s+hub$/i, '').trim() || 'Karen'
  if (h < 6) return `夜深了，早点休息`
  if (h < 12) return `早上好，${short}`
  if (h < 14) return `午安，${short}`
  if (h < 19) return `下午好，${short}`
  return `晚上好，${short}`
}
function environment(current=location) {
  if (current.protocol==='file:') return 'file'
  return ['localhost','127.0.0.1','[::1]'].includes(current.hostname)?'local':'web'
}
const unifiedPortMounts = {
  '4173': '/project-timeline',
  '4175': '/study-desk',
  '4176': '/curio-gallery',
  '4177': '/backend-cards',
  '4178': '/self-mirror',
  '4179': '/item-vault'
}
const relativeSiblingMounts = [
  [/^\.\.\/study-desk\/dist\/(.*)$/, '4175'],
  [/^\.\.\/curio-gallery\/(.*)$/, '4176'],
  [/^\.\.\/backend-cards\/(.*)$/, '4177'],
  [/^\.\.\/project-timeline\/(.*)$/, '4173'],
  [/^\.\.\/self-mirror\/(.*)$/, '4178'],
  [/^\.\.\/item-vault\/(.*)$/, '4179']
]
function mapRelativeToLocal(relPath) {
  if (typeof relPath !== 'string') return ''
  if (/^\.\//.test(relPath)) return relPath
  for (const [re, port] of relativeSiblingMounts) {
    const m = relPath.match(re)
    if (m) {
      const sub = m[1] === 'index.html' ? '' : m[1]
      return `http://127.0.0.1:${port}/${sub}`
    }
  }
  return ''
}
function mapSiteHref(href) {
  if (!href || environment() !== 'local' || ['4173','4175','4176','4177','4178','4179'].includes(location.port)) return href
  try {
    const u = new URL(href)
    if (['127.0.0.1', 'localhost'].includes(u.hostname) && unifiedPortMounts[u.port]) {
      return unifiedPortMounts[u.port] + (u.pathname || '/') + u.search + u.hash
    }
  } catch {}
  return href
}
function localDateString(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
function bestLink(links,env=environment()) {
  const order={file:['fileUrl','liveUrl','localUrl','repoUrl'],
    local:['localUrl','liveUrl','repoUrl'],web:['liveUrl','repoUrl']}
  return order[env].find(key=>links[key])
}
function resolvedLink(links, key=bestLink(links)) {
  return key && links[key] ? mapSiteHref(links[key]) : ''
}
const pad=n=>String(n).padStart(2,'0')
const timeText=iso=>{
  const d=new Date(iso)
  return `${pad(d.getMonth()+1)}/${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`
}
const shortDate=d=>d?.slice(5).replace('-','/') || ''
function daysAgo(dateStr) {
  if (!dateStr || !/^\d{4}-\d\d-\d\d$/.test(dateStr)) return null
  const [y,m,d] = dateStr.split('-').map(Number)
  const now = new Date()
  const todayMs = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  const targetMs = new Date(y, m - 1, d).getTime()
  return Math.round((todayMs - targetMs) / 86400000)
}
function relativeDay(age) {
  if (age == null) return ''
  if (age <= 0) return '今天'
  if (age === 1) return '昨天'
  if (age < 30) return `${age} 天前`
  return `${Math.floor(age / 30)} 个月前`
}
function calcStreak(activity) {
  let streak = 0
  let i = activity.length - 1
  if (i >= 0 && activity[i].count === 0) i--
  while (i >= 0 && activity[i].count > 0) { streak++; i-- }
  return streak
}
const version=v=>v?`<span class="version">${esc(v.replace(/^(\d)/,'v$1'))}</span>`:''
const isExternalLink=href=>{
  if (!/^https?:\/\//i.test(href)) return false
  if (/^http:\/\/(?:127\.0\.0\.1|localhost):417[3-9](?:\/|$)/i.test(href)) return false
  try { return new URL(href).origin !== location.origin } catch { return true }
}
const anchor=(href,content,cls='',title='')=>`<a href="${esc(href)}" class="${cls}"${isExternalLink(href)?' target="_blank" rel="noopener noreferrer"':''}${title?` title="${esc(title)}" aria-label="${esc(title)}"`:''}>${content}</a>`
const toolFor = p => window.hubTools?.get(p.id)
const detailBtn=(p,text,cls='more',start=false)=>`<button class="${cls}" data-show="${p.id}" ${start?'data-start':''}>${text}</button>`
function copyBtn(p,index=0,compact=true) {
  return `<button class="copy ${compact?'square':''}" data-copy="${p.id}" data-index="${index}" title="复制命令" aria-label="复制命令">${icon('copy')}${compact?'':'复制命令'}</button>`
}
async function copyTextWithFallback(text, onSuccess) {
  try {
    if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
      throw new Error('Clipboard unavailable')
    }
    await navigator.clipboard.writeText(text)
    if (onSuccess) onSuccess()
  } catch {
    $('selected').value = text
    if (!$('manual').open) $('manual').showModal()
    $('selected').focus()
    $('selected').select()
  }
}
async function copy(btn,command) {
  await copyTextWithFallback(command, () => {
    $('notice').textContent='已复制'
    btn.classList.add('copied')
    btn.setAttribute('aria-label','已复制')
    clearTimeout(btn.timer)
    btn.timer=setTimeout(()=>{
      btn.classList.remove('copied')
      btn.setAttribute('aria-label','复制命令')
      $('notice').textContent=''
    },1800)
  })
}

function latestActivityOf(p) {
  const s = p.stats
  const cs = p.curioStats
  const bs = p.cardsStats
  const candidates = []
  if (s?.chains?.[0]) {
    const c = s.chains[0]
    candidates.push({ date: c.date || '', timestamp: Date.parse(c.date) || 0, title: c.title, priority: 2 })
  }
  if (s?.latestCommit) {
    const lc = s.latestCommit
    candidates.push({ date: lc.date || '', timestamp: lc.timestamp || Date.parse(lc.date) || 0, title: lc.title, priority: 1 })
  }
  if (cs?.latestItem) {
    candidates.push({ date: cs.latestItem.date || '', timestamp: Date.parse(cs.latestItem.date) || 0, title: cs.latestItem.title, priority: 1 })
  }
  if (bs) {
    candidates.push({
      date: bs.updated || '',
      timestamp: Date.parse(bs.updated) || 0,
      title: `覆盖 ${bs.categories.join(' / ')} 等高频微图解考点`,
      priority: 0
    })
  }
  candidates.sort((a, b) =>
    b.date.localeCompare(a.date) ||
    (b.priority - a.priority) ||
    (b.timestamp - a.timestamp)
  )
  return candidates[0] || null
}

// Summaries are keyed to the full source title so newer updates never inherit stale text.
const updateSummaries = new Map([
  ['fix: add fallback rank for unknown search result groups', '修复未知检索分组缺少后备排序的问题'],
  ['docs: update NexusOps evaluation link label', '更新 NexusOps 评测资料链接'],
  ['NexusOps 发布验证通过 147 项 Java 测试与 15 项编排检查', '发布验证通过 147 项 Java 测试与 15 项编排检查'],
  ['feat: balance 4-card pinned grid, theme vignette SVG, add sort toggle and storage quota', '优化四卡布局，新增排序切换和存储配额提示']
])

const toolIds = ['rijian','xingji','lance']
const projectOrder = ['study-desk','backend-cards','echomind','curio-gallery']
function groupedCards(projects, recent, draw) {
  const section = (label, kind, items, order) => {
    if (!items.length) return ''
    if (!recent) {
      const rank = p => order.includes(p.id) ? order.indexOf(p.id) : order.length
      items.sort((a,b)=>rank(a)-rank(b))
    }
    return `<section class="projectGroup" aria-labelledby="${kind}Title">
      <h2 id="${kind}Title" class="groupTitle">${label}<span>${items.length}</span></h2>
      <div class="cardGrid ${kind}">${items.map(p=>draw(p, kind === 'toolCards')).join('')}</div>
    </section>`
  }
  return section('常驻工具','toolCards',projects.filter(p=>toolIds.includes(p.id)),toolIds) +
    section('学习与项目','mainCards',projects.filter(p=>!toolIds.includes(p.id)),projectOrder)
}

function card(p, opts={}) {
  const { timelineHref='', hit=false, sparkDays=[], compact=false } = opts
  const s=p.stats
  const cs=p.curioStats
  const bs=p.cardsStats
  const item=latestActivityOf(p)
  const entry=bestLink(p.links)
  const entryHref=entry?resolvedLink(p.links,entry):''
  const main=entry?anchor(entryHref,`${entry==='repoUrl'?'GitHub':esc(p.action)} ${icon('external')}`,'launch')
    :toolFor(p) ? toolFor(p).button
    :p.commands.length ? detailBtn(p,`${icon('term')}启动方式`,'launch',true)
    :detailBtn(p,'项目介绍','launch')
  const git=p.links.repoUrl && entry!=='repoUrl'?anchor(p.links.repoUrl,icon('github'),'square','GitHub'):''
  const start = `<article class="card${hit?' pulseHit':''}" data-id="${p.id}" style="--accent:${p.color}">`
  const actions = `<div class="actions">${main}${git}${p.commands.length ? copyBtn(p) : ''}${p.commands.length || toolFor(p) ? detailBtn(p,'详情') : ''}</div>`
  const title = `<h3>${esc(p.name)}</h3>`
  const description = `<p class="description">${esc(p.description)}</p>`
  if (compact) return `${start}
    <div class="cardTop">${art.sprite(p.icon)}${title}</div>
    ${description}${actions}</article>`
  const rawLink = timelineHref && p.timelineProjectId
    ? `${timelineHref}${timelineHref.includes('?') ? '&' : '?'}project=${encodeURIComponent(p.timelineProjectId)}&mode=raw`
    : timelineHref
  const rawBadge = s?.rawCount > 0
    ? (rawLink
      ? `<a class="rawBadge" href="${esc(rawLink)}" title="有 ${s.rawCount} 条未归组提交，点击直达时间轴整理">${s.rawCount} 待整理</a>`
      : `<span class="rawBadge">${s.rawCount} 待整理</span>`)
    : ''
  const maxSpark = sparkDays.reduce((m, d) => Math.max(m, d.count), 0)
  const sparkTotal = sparkDays.reduce((sum, d) => sum + d.count, 0)
  const sparkHtml = sparkDays.length
    ? `<span class="spark7" title="近 7 天共 ${sparkTotal} 次提交：${sparkDays.map(d=>`${shortDate(d.date)} ${d.count}次`).join(' · ')}" aria-label="近 7 天活跃节奏">${sparkDays.map(d=>{
        const h = d.count === 0 ? 18 : Math.max(36, Math.round((d.count / Math.max(1, maxSpark)) * 100))
        return `<i class="${d.count>0?'on':''}" style="height:${h}%"></i>`
      }).join('')}</span>`
    : ''
  const age = item ? daysAgo(item.date) : null
  const rel = relativeDay(age)
  const metaHtml = cs
    ? `<span>${icon('box')}${cs.itemCount} 卡片</span><span>${icon('star')}${cs.pinnedCount} 星标</span>${rawBadge}${sparkHtml}`
    : (bs
      ? `<span>${icon('book')}${bs.cardCount} 概念卡</span><span>${icon('flag')}${bs.categoryCount} 专题</span>${rawBadge}${sparkHtml}`
      : (s ? `<span>${icon('commit')}${s.commitCount} 提交</span><span>${icon('link')}${s.chainCount} 链路</span>${rawBadge}${sparkHtml}` : '暂无联动统计'))
  const summary = item && (updateSummaries.get(item.title) || item.title)
  return `${start}
    <div class="cardTop">${art.sprite(p.icon)}<div class="cardHeading">${title}${description}</div>
      <span class="badge">${esc(p.status)}</span></div>
    <div class="meta">${metaHtml}</div>
    ${item ? `<div class="latest"><div><span>${icon('activity')}最近更新</span>
      <time datetime="${item.date}" title="${esc([item.date,rel].filter(Boolean).join(' · '))}">${shortDate(item.date)}</time></div>
      <p title="${esc(item.title)}">${esc(summary)}</p></div>` : ''}
    ${actions}</article>`
}

function init({projects,archives,bookmarks=[],profile={},timeline,recent,weeklyDigest=null,generatedAt}) {
  const localPrivateMarks = (environment() !== 'web' && Array.isArray(window.__HUB_LOCAL_BOOKMARKS__))
    ? window.__HUB_LOCAL_BOOKMARKS__
    : []
  const mergedBookmarks = [...bookmarks, ...localPrivateMarks]
  const home=projects.find(p=>p.role==='timeline')
  const key=bestLink(home.links)
  const timelineHref = key ? resolvedLink(home.links, key) : ''
  const illustration=art.landscape()
  const q=$('query')
  let category=''
  let selectedPulseDate=''
  let editingStatus=false
  let marksOpen=false
  const siteName = profile.name || "Karen's Hub"
  const updateTitle = () => {
    document.title = siteName + ' · ' + (html.dataset.hubView === 'project' ? '工作台' : '小屋')
  }
  updateTitle()
  window.addEventListener('hubviewchange', updateTitle)
  $('brandName').textContent = siteName

  // Local persistent states
  let statusOverride = ''
  try { statusOverride = localStorage.getItem('hub-status-override') || '' } catch {}
  const doneSet = new Set(Array.isArray(readStore('hub-next-done', [])) ? readStore('hub-next-done', []) : [])
  let pinList = Array.isArray(readStore('hub-next-pins', [])) ? readStore('hub-next-pins', []).slice(0, 3) : []
  let localBookmarks = Array.isArray(readStore('hub-local-bookmarks', [])) ? readStore('hub-local-bookmarks', []) : []
  let sortMode = 'default'
  try { if (localStorage.getItem('hub-sort') === 'recent') sortMode = 'recent' } catch {}
  let openNextPref = false
  let openArchivePref = false
  try {
    openNextPref = localStorage.getItem('hub-open-next') === '1'
    openArchivePref = localStorage.getItem('hub-open-archive') === '1'
  } catch {}
  const byId = new Map(projects.map(p => [p.id, p]))
  function siteLink(id) {
    const project = byId.get(id)
    return project && bestLink(project.links) !== 'repoUrl' ? resolvedLink(project.links) : ''
  }
  const curioHref = siteLink('curio-gallery')
  const curioQuotes = byId.get('curio-gallery')?.curioStats?.featuredQuotes || []
  const nowDate = new Date()
  const daySeed = nowDate.getFullYear() * 366 + (nowDate.getMonth() + 1) * 31 + nowDate.getDate()

  function renderSortBtn() {
    const btn = $('sortToggle')
    if (!btn) return
    const active = sortMode === 'recent'
    btn.setAttribute('aria-pressed', String(active))
    btn.innerHTML = `${icon('sort')}<span>${active ? '最近活跃' : '默认顺序'}</span>`
    btn.title = active ? '当前按组内最近活跃排序（点击切回默认顺序）' : '当前按默认顺序（点击按组内最近活跃排序）'
  }

  const stepKeyOf = (chainId, step) => `${chainId}::${step}`
  const allNextEntries = []
  for (const p of projects) {
    if (p === home) continue
    const latest = p.stats?.chains[0]
    if (!latest?.nextSteps?.length) continue
    for (const step of latest.nextSteps) {
      allNextEntries.push({ key: stepKeyOf(latest.id, step), project: p, chain: latest, step })
    }
  }
  const entryByKey = new Map(allNextEntries.map(e => [e.key, e]))

  function renderStatusLine() {
    const el = $('statusLine')
    const baseStatus = profile.status || ''
    const current = statusOverride || baseStatus
    if (!current && !editingStatus) {
      el.hidden = true
      return
    }
    el.hidden = false
    if (editingStatus) {
      el.innerHTML = `<form class="statusForm" id="statusForm">
        <input id="statusInput" type="text" value="${esc(current)}" placeholder="输入今日主线或留空恢复默认" maxlength="80" aria-label="编辑今日主线">
        <button type="submit" class="chipBtn primaryMini">保存</button>
        ${statusOverride?`<button type="button" class="chipBtn" data-status-reset>恢复默认</button>`:''}
        <button type="button" class="chipBtn" data-status-cancel>取消</button>
      </form>`
      const input = $('statusInput')
      if (input) { input.focus(); input.select() }
      return
    }
    el.innerHTML = `<button type="button" class="statusBtn" data-status-edit title="点击临时修改今日主线（仅保存在本机浏览器）">
      <span>${esc(current)}</span>${statusOverride?'<em class="statusTag">自定义</em>':''}${icon('edit')}
    </button>`
  }

  const companions = profile.companions || []
  let activeCompanion = 0
  let quoteIndex = 0
  try {
    const savedId = localStorage.getItem('hub-companion')
    const foundIdx = companions.findIndex(c=>c.id===savedId)
    if (foundIdx >= 0) activeCompanion = foundIdx
  } catch {}
  function buildContextQuotes(c) {
    const isAmicus = c.id === 'amicus'
    const dynamic = []
    const h = new Date().getHours()
    const syncAgeHours = (Date.now() - Date.parse(generatedAt)) / 3600000
    const streak = timeline?.streak ?? calcStreak(timeline?.activity || [])
    const activePins = pinList.filter(k => entryByKey.has(k))
    const doneTotal = allNextEntries.filter(e => doneSet.has(e.key)).length

    if (h < 6) {
      dynamic.push(isAmicus
        ? '夜很深啦，先合上电脑好好睡一觉，进度我替你记着。'
        : '已经凌晨了，收个尾早点休息，明天效率更高。')
    }
    if (syncAgeHours >= 48) {
      const days = Math.floor(syncAgeHours / 24)
      dynamic.push(isAmicus
        ? `距离上次同步已经过了 ${days} 天，记得双击一键同步刷新进度哦。`
        : `快照已过 ${days} 天未更新，双击一键同步拉一下最新状态吧。`)
    }
    if (streak >= 2) {
      dynamic.push(isAmicus
        ? `已经连续 ${streak} 天都有进展了，保持这份步调你真棒！`
        : `连续推进 ${streak} 天了，手感很稳，继续保持。`)
    }
    if (allNextEntries.length > 0 && doneTotal === allNextEntries.length) {
      dynamic.push(isAmicus
        ? `待续接的 ${allNextEntries.length} 项下一步都勾完啦，今天收官好漂亮！`
        : `${allNextEntries.length} 项待续接下一步已全部勾完，可以安心收尾了。`)
    } else if (activePins.length > 0) {
      const openPins = activePins.filter(k => !doneSet.has(k)).length
      if (openPins > 0) {
        dynamic.push(isAmicus
          ? `今日聚焦里置顶了 ${openPins} 件待办，挑最顺手的一件先开动吧。`
          : `今日聚焦还有 ${openPins} 项置顶任务，先啃掉一件。`)
      }
    }
    if (timeline?.rawCount >= 15) {
      const topRaw = projects.filter(p => p !== home && p.stats?.rawCount > 0)
        .sort((a, b) => b.stats.rawCount - a.stats.rawCount)[0]
      if (topRaw) {
        dynamic.push(isAmicus
          ? `时间轴攒了 ${timeline.rawCount} 条待整理提交，「${topRaw.name}」占了 ${topRaw.stats.rawCount} 条，空了一起理成链路吧。`
          : `时间轴还有 ${timeline.rawCount} 条待整理提交（${topRaw.name} ${topRaw.stats.rawCount} 条），空了顺手归组。`)
      }
    }
    const stale = projects.filter(p => p !== home && p.stats?.updated)
      .map(p => ({ p, age: daysAgo(p.stats.updated) }))
      .filter(x => x.age != null && x.age >= 7)
      .sort((a, b) => b.age - a.age)[0]
    if (stale) {
      dynamic.push(isAmicus
        ? `「${stale.p.name}」有 ${stale.age} 天没动静了，要不要顺手看一眼？`
        : `「${stale.p.name}」已 ${stale.age} 天未更新，有空回看下待办。`)
    }
    if (curioQuotes.length) {
      const qToday = curioQuotes[daySeed % curioQuotes.length]
      dynamic.push(`馆藏回响：「${qToday.body}」`)
    }
    const seen = new Set()
    const pool = []
    for (const text of dynamic) {
      if (!seen.has(text)) { seen.add(text); pool.push({ text, dynamic: true }) }
    }
    for (const text of c.quotes) {
      if (!seen.has(text)) { seen.add(text); pool.push({ text, dynamic: false }) }
    }
    return pool
  }
  function renderCompanion() {
    if (!companions.length) return
    const c = companions[activeCompanion]
    const nextComp = companions[(activeCompanion + 1) % companions.length]
    const hour = new Date().getHours()
    const line = c.id === 'amicus' ? '我在窗边，陪你坐一会儿。'
      : hour >= 18 || hour < 6 ? '灯塔亮着，要去看看吗？'
      : hour < 12 ? '早呀，点点湖上的太阳吧。' : '点一下灯塔，随便逛逛吧。'
    $('homePet').hidden = false
    $('homePet').disabled = companions.length < 2
    $('homePet').title = '切换到 ' + nextComp.name
    $('homePet').innerHTML = art.sprite(c.icon) + '<span><b>' + esc(c.name) + '　⇄</b>' + line + '</span>'
    const pool = buildContextQuotes(c)
    const entry = pool[quoteIndex % pool.length]
    $('companion').hidden = false
    $('companion').innerHTML = `<button class="companionAvatar" data-quote title="换一句台词" aria-label="换一句台词">${art.sprite(c.icon)}</button>
      <div class="companionText"><b>${esc(c.name)}</b>${entry.dynamic?'<em class="moodTag">此刻</em>':''}<span data-quote title="点击换一句">${esc(entry.text)}</span></div>
      <div class="companionBtns">
        <button class="chipBtn" data-quote title="换一句">${icon('spark')}<span>换一句</span></button>
        ${companions.length>1?`<button class="chipBtn" data-swap title="切换陪伴角色">${icon('swap')}<span>切换 ${esc(nextComp.name)}</span></button>`:''}
      </div>`
  }
  renderStatusLine()
  renderCompanion()
  renderSortBtn()
  const button=(label,cls,node='')=>{
    if (!key) return detailBtn(home,label,cls)
    const hash=node && key!=='repoUrl'?'#node-'+node:''
    return anchor(resolvedLink(home.links,key)+hash,label,cls)
  }
  const syncedEl = $('synced')
  function refreshSyncClock() {
    const syncAgeHours = (Date.now() - Date.parse(generatedAt)) / 3600000
    syncedEl.textContent = '同步于 ' + timeText(generatedAt) + (syncAgeHours >= 48 ? ' · 建议刷新' : '')
    syncedEl.classList.toggle('stale', syncAgeHours >= 48)
    syncedEl.title = '本站生成时间 ' + new Date(generatedAt).toLocaleString('zh-CN') + (syncAgeHours >= 48 ? '（已超过 48 小时，可双击 一键同步.cmd 刷新）' : '')
  }
  const today=()=>{
    const d=new Date()
    $('today').textContent=`${d.getMonth()+1}月${d.getDate()}日 星期${'日一二三四五六'[d.getDay()]}`
    $('greeting').textContent=greetingText(siteName)
    refreshSyncClock()
  }
  today()
  setInterval(today,60000)

  // Unified antfu-style top-right site navigation
  const navTargets = [
    { label: '总览', href: './index.html', current: true },
    { label: '书桌', id: 'study-desk' },
    { label: '概念卡', id: 'backend-cards' },
    { label: '陈列馆', id: 'curio-gallery' },
    { label: '时间轴', id: 'project-timeline' }
  ]
  const siteNavLinks = navTargets.map(item => {
    if (item.current) return `<a href="${item.href}" aria-current="page">${item.label}</a>`
    const proj = projects.find(p => p.id === item.id)
    const linkKey = proj ? bestLink(proj.links) : ''
    if (!linkKey) return ''
    return `<a href="${esc(resolvedLink(proj.links, linkKey))}" title="${esc(proj.name)}">${item.label}</a>`
  }).filter(Boolean)
  $('siteNav').innerHTML = siteNavLinks.join('')

  const ghMark = mergedBookmarks.find(b => b.icon === 'github' || /github\.com/i.test(b.url || ''))
  const ghHref = ghMark?.url || ghMark?.links?.liveUrl || projects.find(p => p.links?.repoUrl)?.links?.repoUrl || ''
  if (ghHref) {
    $('ghLink').href = ghHref
    $('ghLink').hidden = false
  }
  $('filters').innerHTML=['',...new Set(projects.filter(p=>p!==home).map(p=>p.category))].map(c=>
    `<button data-category="${esc(c)}">${esc(c||'全部')}</button>`).join('')

  function banner() {
    const metrics=timeline?[[timeline.projectCount,'接入项目'],[timeline.commitCount,'总提交'],[timeline.chainCount,'因果链路'],[timeline.rawCount,'待整理提交']]:[]
    const activity=timeline?.activity || []
    const monthTotal=activity.reduce((s,d)=>s+d.count,0)
    const streak = timeline?.streak ?? calcStreak(activity)
    const level=n=>n===0?0:n===1?1:n<=3?2:3
    const selectedDay = selectedPulseDate ? activity.find(d => d.date === selectedPulseDate) : null
    const detailHtml = selectedDay ? `<div class="pulseDetail">
      <div class="pulseDetailInfo">
        <time>${shortDate(selectedDay.date)}</time>
        ${selectedDay.count > 0
          ? `<span>共 ${selectedDay.count} 次提交</span><div class="pulseChips">${(selectedDay.projects||[]).map(p=>`<span class="pulseChip" style="--accent:${p.color}"><i></i>${esc(p.name)} ×${p.count}</span>`).join('')}</div>`
          : `<span>当天暂无提交记录</span>`}
      </div>
      <button type="button" class="pulseClear" data-pulse-clear title="清除日期选中" aria-label="清除日期选中">${icon('close')}</button>
    </div>` : ''
    const pulse=activity.length?`<div class="pulse" aria-label="近 30 天跨项目提交活跃点阵">
      <div class="pulseHead"><span>近 30 天跨项目节奏${streak>0?`<em class="streakTag">${icon('spark')}连续 ${streak} 天</em>`:''}</span><b>${monthTotal} 次提交</b></div>
      <div class="pulseGrid">${activity.map(d=>{
        const breakdown = d.projects?.length ? `（${d.projects.map(p=>`${p.name} ${p.count}`).join('、')}）` : ''
        const active = selectedPulseDate === d.date
        return `<button type="button" class="pulseCell lv${level(d.count)}${active?' active':''}" data-pulse-date="${d.date}" aria-pressed="${active}" title="${d.date} · ${d.count} 次提交${breakdown}" aria-label="${d.date} ${d.count} 次提交"></button>`
      }).join('')}</div>
      ${detailHtml}
    </div>`:''
    return `<article class="banner" data-id="${home.id}">
      <div class="land">${illustration}</div>
      <div class="overview"><div class="bannerHead">${art.sprite(home.icon)}<h2>${esc(home.name)}</h2>
      <span>${timeline?'同步于 '+timeText(timeline.syncedAt):'静态模式'}</span></div>
      ${timeline?`<dl>${metrics.map(([n,text])=>`<div><dt>${text}</dt><dd>${n}</dd></div>`).join('')}</dl>${pulse}`:'<p>时间轴数据暂不可用，项目入口仍可使用。</p>'}</div>
      <div class="bannerActions">${button((key?esc(home.action):'查看时间轴入口')+icon('arrow'),'primary')}
      ${copyBtn(home)}${detailBtn(home,'详情')}</div>
    </article>`
  }
  function updateList(rows) {
    const body=rows.map(c=>button(`<span class="projectName" style="--accent:${c.color}"><i></i>${esc(c.name)}</span>
       <span class="updateInfo"><strong>${esc(c.title)} ${version(c.version)}</strong><span>${esc(c.motivation)}</span></span>
       <time>${c.date}</time>${icon('external')}`,'update',c.id)).join('')
    return `<div class="sectionTitle"><h2>${icon('route')}近期更新链路</h2>
      <div class="sectionActions"><button type="button" class="chipBtn digestBtn" data-digest title="生成并复制近 7 天 Markdown 简报">${icon('doc')}<span>近 7 天简报</span></button>${button((key?'查看完整链路':'查看时间轴入口')+icon('arrow'),'textLink')}</div></div>
      <div class="rows">${body || '<p class="offline">当前没有可展示的更新。同步时间轴数据后，近期更新会显示在这里。</p>'}</div>`
  }
  let visibleStepKeys = []
  function resolveBookmark(b) {
    const baseLinks = b.links || (b.url ? { liveUrl: b.url } : {})
    let links = baseLinks
    if (!baseLinks.localUrl && baseLinks.fileUrl) {
      const mappedLocal = mapRelativeToLocal(baseLinks.fileUrl)
      if (mappedLocal) links = { ...baseLinks, localUrl: mappedLocal }
    }
    const chosen = bestLink(links)
    if (!chosen) return null
    const href = mapSiteHref(links[chosen])
    const isExternal = chosen !== 'fileUrl' && isExternalLink(href)
    return { ...b, href, isExternal }
  }
  function renderFocusBar() {
    const bar = $('focusBar')
    const activePins = pinList.map(k => entryByKey.get(k)).filter(Boolean)
    if (!activePins.length) {
      bar.hidden = true
      bar.innerHTML = ''
      return
    }
    bar.hidden = false
    bar.innerHTML = `<div class="focusHead"><span>${icon('star')}今日聚焦</span><small>${activePins.filter(e=>doneSet.has(e.key)).length}/${activePins.length} 已完成</small></div>
      <div class="focusItems">${activePins.map(({ key: k, project, step }) => {
        const done = doneSet.has(k)
        return `<div class="focusItem${done?' done':''}" style="--accent:${project.color}">
          <label><input type="checkbox" data-step-done="${esc(k)}" ${done?'checked':''}><span class="focusProj"><i></i>${esc(project.name)}</span><span class="focusText">${esc(step)}</span></label>
          <button type="button" class="focusUnpin" data-step-pin="${esc(k)}" title="移出今日聚焦" aria-label="移出今日聚焦">${icon('close')}</button>
        </div>`
      }).join('')}</div>`
  }
  function buildWeeklyDigest() {
    const activity = timeline?.activity || []
    const week = activity.slice(-7)
    const startDate = weeklyDigest?.startDate || week[0]?.date || ''
    const endDate = weeklyDigest?.endDate || week[week.length - 1]?.date || localDateString(new Date(generatedAt))
    const weekCommits = week.reduce((s, d) => s + d.count, 0)
    const activeDays = week.filter(d => d.count > 0).length
    const streak = timeline?.streak ?? calcStreak(activity)

    const projCounts = new Map()
    for (const day of week) {
      for (const p of (day.projects || [])) {
        const prev = projCounts.get(p.id) || { name: p.name, count: 0 }
        prev.count += p.count
        projCounts.set(p.id, prev)
      }
    }
    const activeProjects = [...projCounts.values()].sort((a, b) => b.count - a.count)

    let weekChains = []
    if (weeklyDigest && Array.isArray(weeklyDigest.chains)) {
      weekChains = weeklyDigest.chains
    } else {
      const chainMap = new Map()
      for (const p of projects) {
        for (const c of (p.stats?.chains || [])) chainMap.set(c.id, c)
      }
      for (const c of recent) chainMap.set(c.id, c)
      const allChains = [...chainMap.values()].sort((a, b) => b.date.localeCompare(a.date))
      weekChains = startDate
        ? allChains.filter(c => c.date >= startDate && (!endDate || c.date <= endDate))
        : allChains.slice(0, 4)
    }

    const lines = [
      `# ${siteName} · 近 7 天推进简报${startDate ? `（${startDate} ~ ${endDate}）` : ''}`,
      ''
    ]
    if (statusOverride || profile.status) {
      lines.push(`- **当前主线**：${statusOverride || profile.status}`)
    }
    if (week.length) {
      lines.push(`- **整体节奏**：近 7 天共 ${weekCommits} 次提交，活跃 ${activeDays} 天${streak > 0 ? `（当前连续 ${streak} 天）` : ''}`)
    }
    if (activeProjects.length) {
      lines.push(`- **活跃项目**：${activeProjects.map(p => `${p.name}（${p.count} 次）`).join('、')}`)
    }
    lines.push('', '## 近 7 天因果链路')
    if (weekChains.length) {
      for (const c of weekChains) {
        lines.push(`- **[${c.name}]** ${c.title}${c.version ? ` v${c.version.replace(/^v/i,'')}` : ''}（${c.date}）`)
        if (c.motivation) lines.push(`  > ${c.motivation}`)
      }
    } else {
      lines.push('- 近 7 天暂无新增因果链路')
    }
    if (allNextEntries.length) {
      lines.push('', '## 待续接下一步')
      for (const e of allNextEntries) {
        const mark = doneSet.has(e.key) ? 'x' : ' '
        const star = pinList.includes(e.key) ? ' ★' : ''
        lines.push(`- [${mark}] **[${e.project.name}]** ${e.step}${star}`)
      }
    }
    const rawProjs = projects.filter(p => p !== home && p.stats?.rawCount > 0)
      .sort((a, b) => b.stats.rawCount - a.stats.rawCount)
    if (rawProjs.length) {
      lines.push('', '## 待整理提交提醒')
      lines.push(`- ${rawProjs.map(p => `${p.name}：${p.stats.rawCount} 条`).join(' · ')}（总计 ${timeline?.rawCount ?? rawProjs.reduce((s,p)=>s+p.stats.rawCount,0)} 条）`)
    }
    return {
      markdown: lines.join('\n'),
      meta: {
        weekCommits,
        activeDays,
        streak,
        chainCount: weekChains.length,
        projectCount: activeProjects.length,
        range: startDate ? `${startDate} ~ ${endDate}` : endDate
      }
    }
  }
  function showDigest() {
    const { markdown, meta } = buildWeeklyDigest()
    $('identity').innerHTML = `${icon('doc')}<h2 id="detailTitle">近 7 天推进简报</h2>`
    $('content').innerHTML = `<p>统计区间：${esc(meta.range)}，可直接复制 Markdown 贴入日笺、周报或复盘笔记。</p>
      <div class="facts">${meta.weekCommits} 次提交 · ${meta.chainCount} 条链路 · 活跃 ${meta.activeDays} 天 · 连续 ${meta.streak} 天 · ${meta.projectCount} 个活跃项目</div>
      <pre class="digestPreview"><code>${esc(markdown)}</code></pre>
      <div class="dialogActions">
        <button type="button" class="primary copy" id="copyDigest">${icon('copy')}复制 Markdown</button>
      </div>`
    $('copyDigest').onclick = () => copy($('copyDigest'), markdown)
    $('detail').showModal()
    $('content').scrollTop = 0
  }
  function renderLocalBookmarkManager() {
    const box = $('bmManageBox')
    if (!box) return
    if (!localBookmarks.length) {
      box.innerHTML = ''
      box.hidden = true
      return
    }
    box.hidden = false
    box.innerHTML = `<h3>已保存的本地书签（${localBookmarks.length}）</h3>
      <div class="bmManageList">${localBookmarks.map(b => {
        const resolved = resolveBookmark(b)
        const rawTarget = b.links?.liveUrl || b.links?.localUrl || b.links?.fileUrl || b.url || ''
        return `<div class="bmManageRow">
          <div class="bmManageInfo">
            <b>${esc(b.name)}${!resolved ? '<em class="bmUnavailTag">当前环境不可打开</em>' : ''}</b>
            <code>${esc(resolved ? resolved.href : rawTarget)}</code>
          </div>
          <button type="button" class="chipBtn" data-del-bm-modal="${esc(b.id)}">删除</button>
        </div>`
      }).join('')}</div>`
  }
  function showAddBookmark() {
    $('identity').innerHTML = `${icon('link')}<h2 id="detailTitle">添加 / 管理本地快捷书签</h2>`
    $('content').innerHTML = `<p>仅保存在当前浏览器的 localStorage 中，不影响仓库配置，可随时删除。</p>
      <form id="bmForm" class="bmForm">
        <label><span>名称</span><input name="name" type="text" required maxlength="24" placeholder="例如：Redis 笔记 / 力扣热题"></label>
        <label><span>链接</span><input name="url" type="text" required placeholder="https://... 或 ../study-desk/dist/..."></label>
        <label><span>备注（可选）</span><input name="note" type="text" maxlength="60" placeholder="悬浮提示说明"></label>
        <p id="bmError" class="formError" hidden></p>
        <div class="dialogActions">
          <button type="submit" class="primary">${icon('plus')}保存书签</button>
        </div>
      </form>
      <div id="bmManageBox" class="bmManageBox" hidden></div>`
    renderLocalBookmarkManager()
    const form = $('bmForm')
    form.url.addEventListener('input', () => { delete form.dataset.confirmUnmapped })
    form.onsubmit = event => {
      event.preventDefault()
      const name = form.name.value.trim()
      const url = form.url.value.trim()
      const note = form.note.value.trim()
      const err = $('bmError')
      err.hidden = true
      const validRel = /^\.\.?\/[^\s\\]+$/.test(url)
      let validHttp = false
      if (!validRel) {
        try {
          const parsed = new URL(url)
          validHttp = ['http:', 'https:'].includes(parsed.protocol) && !parsed.username && !parsed.password
        } catch {}
      }
      if (!name || (!validRel && !validHttp)) {
        err.textContent = '请填写名称，以及有效的 http(s) 链接或 ./ / ../ 相对路径。'
        err.hidden = false
        return
      }
      let links
      let unmappedWarn = false
      if (validRel) {
        const mappedLocal = mapRelativeToLocal(url)
        if (!mappedLocal && environment() !== 'file') {
          if (form.dataset.confirmUnmapped !== url) {
            form.dataset.confirmUnmapped = url
            err.textContent = '该相对路径不属于已挂载的相邻站点，在当前 HTTP 预览中无法直接打开（仅双击 index.html 可用）。如仍要保存，请再点一次「保存书签」；或改填已挂载路径（如 ../study-desk/dist/...）。'
            err.hidden = false
            return
          }
          unmappedWarn = true
        }
        links = mappedLocal ? { fileUrl: url, localUrl: mappedLocal } : { fileUrl: url }
      } else {
        links = { liveUrl: url }
      }
      const item = {
        id: 'local-' + Date.now().toString(36),
        name,
        note,
        group: '本地',
        local: true,
        links
      }
      const nextBookmarks = [...localBookmarks, item]
      if (!writeStore('hub-local-bookmarks', nextBookmarks)) {
        err.textContent = '保存失败：浏览器本地存储空间不足或已禁用，书签未能写入，输入已保留。'
        err.hidden = false
        return
      }
      localBookmarks = nextBookmarks
      $('detail').close()
      render()
      showToast(unmappedWarn ? '已保存（当前环境不可直接打开，可在添加弹窗中管理删除）' : '已添加本地快捷书签')
    }
    $('detail').showModal()
    $('content').scrollTop = 0
    form.name.focus()
  }

  function render() {
    const term=q.value.trim().toLowerCase()
    const match=(...values)=>values.join(' ').toLowerCase().includes(term)
    const allowed=p=>!category || category===p.category

    // Bookmarks (config + local private + browser local, grouped, environment-aware)
    const allBookmarks = [...mergedBookmarks, ...localBookmarks].map(resolveBookmark).filter(Boolean)
    renderShelves(allBookmarks)
    const unavailableLocalCount = localBookmarks.filter(b => !resolveBookmark(b)).length
    const hasAnyBookmark = allBookmarks.length > 0 || unavailableLocalCount > 0
    const shownMarks = allBookmarks.filter(b => !category && match(b.name, b.note, b.group, b.href, '书签 常用 深链'))
    const bmEl = $('bookmarks')
    bmEl.hidden = !hasAnyBookmark || (!shownMarks.length && !!term) || !!category
    if (!bmEl.hidden) {
      const grouped = new Map()
      for (const b of shownMarks) {
        const g = b.group || ''
        if (!grouped.has(g)) grouped.set(g, [])
        grouped.get(g).push(b)
      }
      const showGroupLabels = grouped.size > 1 || [...grouped.keys()][0] !== ''
      const chunks = []
      for (const [g, list] of grouped) {
        const pills = list.map(b => {
          const lead = b.icon && icons[b.icon] ? icon(b.icon) : ''
          const tail = b.isExternal ? icon('external') : ''
          const target = b.isExternal ? ' target="_blank" rel="noopener noreferrer"' : ''
          const del = b.local ? `<button type="button" class="bmDel" data-del-bm="${esc(b.id)}" title="删除本地书签" aria-label="删除 ${esc(b.name)}">${icon('close')}</button>` : ''
          return `<span class="bmItem${b.local?' isLocal':''}"><a href="${esc(b.href)}"${target} title="${esc(b.note || b.href)}">${lead}<span>${esc(b.name)}</span>${tail}</a>${del}</span>`
        }).join('')
        chunks.push(`<span class="bmGroup">${showGroupLabels && g ? `<span class="bmGroupLabel">${esc(g)}</span>` : ''}${pills}</span>`)
      }
      const addLabel = unavailableLocalCount > 0 ? `添加 / 管理 (${unavailableLocalCount} 项待用)` : '添加'
      chunks.push(`<button type="button" class="bmAdd" data-add-bm title="添加或管理本地快捷书签">${icon('plus')}<span>${addLabel}</span></button>`)
      // Searches show all matching links, including the less-used groups.
      if (!term && chunks.length > 2) chunks.splice(1, 0,
        '<button id="moreMarks" class="bmAdd" type="button"></button>')
      bmEl.innerHTML = chunks.join('')
      const toggle = $('moreMarks')
      if (toggle) {
        const show = open => {
          marksOpen = open
          toggle.setAttribute('aria-expanded', String(open))
          toggle.textContent = open ? '收起书签 ↑' : '更多书签 ↓'
        }
        show(marksOpen)
        toggle.onclick = () => show(!marksOpen)
      }
    }

    renderFocusBar()

    const pulseDay = selectedPulseDate ? (timeline?.activity || []).find(d => d.date === selectedPulseDate) : null
    const hitProjectIds = new Set((pulseDay?.projects || []).map(p => p.id))
    const last7 = (timeline?.activity || []).slice(-7)
    const sparkFor = pid => pid && last7.length
      ? last7.map(day => ({ date: day.date, count: (day.projects || []).find(x => x.id === pid)?.count || 0 }))
      : []

    const found=projects.filter(p=>(p===home ? !category : allowed(p)) && match(p.name,p.description,p.detail,p.category,p.tags,p.status,
      p.stats?.chains.map(c=>c.title),p.stats?.latestCommit?.title,p.curioStats?.featuredQuote?.body,
      recent.filter(c=>c.projectId===p.timelineProjectId).map(c=>c.title)))
    for (const btn of $('filters').children) btn.setAttribute('aria-pressed',btn.dataset.category===category)
    const visibleCards = found.filter(p=>p!==home)
    if (sortMode === 'recent') {
      visibleCards.sort((a, b) => {
        const la = latestActivityOf(a)
        const lb = latestActivityOf(b)
        const da = la?.date || ''
        const db = lb?.date || ''
        return db.localeCompare(da) || ((lb?.timestamp || 0) - (la?.timestamp || 0))
      })
    }
    $('projects').innerHTML=groupedCards(visibleCards, sortMode === 'recent', (p,compact)=>card(p, {
      compact,
      timelineHref,
      hit: p.timelineProjectId && hitProjectIds.has(p.timelineProjectId),
      sparkDays: sparkFor(p.timelineProjectId)
    }))
    $('feature').innerHTML=found.includes(home)?banner():''
    const rows=recent.filter(c=>{
      const owner=projects.find(p=>p.timelineProjectId===c.projectId)
      return (!category || (owner && allowed(owner))) && match(c.name,c.title,c.motivation,c.version,owner?.tags,owner?.category)
    })
    $('updates').innerHTML=rows.length || (!category && !term)?updateList(rows):''
    const nextItems=projects.filter(p=>p!==home && allowed(p)).map(p=>{
      const latest=p.stats?.chains[0]
      if (!latest?.nextSteps?.length) return null
      const steps=latest.nextSteps.filter(s=>!term || match(p.name,p.category,p.tags,latest.title,s,'下一步 待办'))
      return steps.length?{project:p,chain:latest,steps}:null
    }).filter(Boolean)
    visibleStepKeys = nextItems.flatMap(({ chain, steps }) => steps.map(s => stepKeyOf(chain.id, s)))
    const nextStepCount=visibleStepKeys.length
    const nextDoneCount=visibleStepKeys.filter(k=>doneSet.has(k)).length
    const totalDoneCount=allNextEntries.filter(e=>doneSet.has(e.key)).length
    const isNextFiltered = !!(term || category)
    const activePinCount=pinList.filter(k=>entryByKey.has(k)).length
    $('nextSteps').hidden=!nextItems.length
    const nextCountEl = $('nextCount')
    nextCountEl.classList.toggle('allDone', nextStepCount > 0 && nextDoneCount === nextStepCount)
    nextCountEl.textContent = nextStepCount > 0 && nextDoneCount === nextStepCount
      ? '全部完成'
      : (nextDoneCount > 0 ? `剩 ${nextStepCount - nextDoneCount} / ${nextStepCount}` : String(nextStepCount))
    const toolbar = $('nextToolbar')
    const showToolbar = nextDoneCount > 0 || activePinCount > 0
    toolbar.hidden = !showToolbar
    if (showToolbar) {
      const doneSummary = isNextFiltered && totalDoneCount > nextDoneCount
        ? `当前已勾选 ${nextDoneCount}/${nextStepCount}（全部 ${totalDoneCount}）`
        : `已勾选 ${nextDoneCount}/${nextStepCount}`
      const clearLabel = isNextFiltered && totalDoneCount > nextDoneCount ? '清除当前勾选' : '清除勾选'
      toolbar.innerHTML = `<span>${doneSummary} · 聚焦置顶 ${activePinCount}/3</span>
        <div class="nextToolbarBtns">
          ${nextDoneCount>0?`<button type="button" class="chipBtn" data-clear-done>${clearLabel}</button>`:''}
          ${activePinCount>0?'<button type="button" class="chipBtn" data-clear-pins>清空聚焦</button>':''}
        </div>`
    }
    $('nextList').innerHTML=nextItems.map(({project,chain,steps})=>`<article class="nextCard" style="--accent:${project.color}">
      <div class="nextHead"><span class="projectName"><i></i>${esc(project.name)}</span><time>${chain.date}</time></div>
      <div class="nextTitle">${key?button(esc(chain.title)+icon('external'),'textLink',chain.id):esc(chain.title)}</div>
      <ul class="stepList">${steps.map(s=>{
        const k = stepKeyOf(chain.id, s)
        const done = doneSet.has(k)
        const pinned = pinList.includes(k)
        return `<li class="stepItem${done?' done':''}">
          <label class="stepLabel"><input type="checkbox" data-step-done="${esc(k)}" ${done?'checked':''}><span class="stepText">${esc(s)}</span></label>
          <button type="button" class="pinBtn${pinned?' active':''}" data-step-pin="${esc(k)}" aria-pressed="${pinned}" title="${pinned?'取消今日聚焦':'置顶到今日聚焦（最多 3 项）'}" aria-label="${pinned?'取消置顶':'置顶到今日聚焦'}">${icon('star')}</button>
        </li>`
      }).join('')}</ul></article>`).join('')
    $('nextSteps').open = term ? nextItems.length > 0 : openNextPref
    const archive=archives.filter(p=>!category && match(p.name,p.description,p.note,'历史 归档'))
    $('archive').hidden=!archive.length
    $('archiveCount').textContent=archive.length
    $('past').innerHTML=archive.map(p=>`<article><h3>${esc(p.name)} <span>已归档</span></h3>
       <p>${esc(p.description)}</p><small>${esc(p.note)}</small></article>`).join('')
    $('archive').open = term ? archive.length > 0 : openArchivePref
    $('empty').hidden=!!(found.length || rows.length || nextItems.length || archive.length || shownMarks.length)
    $('report').textContent=`${found.length} 个项目，${rows.length} 条更新，${nextStepCount} 条下一步，${archive.length} 个归档`
  }
  function show(p,start) {
    const titles={fileUrl:'本地文件',localUrl:'本地预览',liveUrl:'线上网站',repoUrl:'GitHub'}
    const links=Object.entries(p.links).map(([name,url])=>{
      const usable=name==='fileUrl'?environment()==='file':name!=='localUrl'||environment()!=='web'
      const mapped = name === 'localUrl' ? mapSiteHref(url) : url
      const text=`<b>${titles[name]}</b><code>${esc(url)}</code>`
      return usable?anchor(mapped,text+icon('external'),'entry'):`<div class="entry">${text}<small>仅本机</small></div>`
    }).join('')
    const commands=p.commands.map((cmd,i)=>`<div class="command"><code>${esc(cmd)}</code>${copyBtn(p,i,false)}</div>`).join('')
    const s=p.stats
    const stats=s || (p===home?timeline:null)
    const nodes=s?.chains || (p===home?recent:[])
    const lastCommit = s?.latestCommit
    const history=nodes.map(c=>`<section class="node">
      <div><time>${c.date}</time>${version(c.version)}</div>
      <h4>${key?button(esc(c.title)+icon('external'),'textLink',c.id):esc(c.title)}</h4><p>${esc(c.motivation)}</p>
      ${c.nextSteps.length?`<b>下一步建议</b><ul>${c.nextSteps.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}
    </section>`).join('')
    const cs=p.curioStats
    const bs=p.cardsStats
    $('identity').innerHTML=`${art.sprite(p.icon)}<h2 id="detailTitle">${esc(p.name)}</h2>`
    $('content').innerHTML=`<p>${esc(p.detail)}</p>
      ${cs?`<div class="facts">馆藏 ${cs.itemCount} 张卡片（灵感 ${cs.quoteCount} · 画廊 ${cs.visualCount} · 宝藏 ${cs.linkCount} · 星标 ${cs.pinnedCount}）</div>`:''}
      ${bs?`<div class="facts">收录 ${bs.cardCount} 张概念卡 · ${bs.categoryCount} 大专题（${esc(bs.categories.join(' / '))}）</div>`:''}
      ${stats?`<div class="facts">${stats.commitCount} 次提交 · ${stats.chainCount} 条链路 · ${stats.rawCount} 条待整理
       ${stats.updated?' · 更新于 '+esc(stats.updated):''}</div>`:''}
      ${links?`<h3>项目入口</h3>${links}`:''}
      ${commands ? `<h3>快捷命令</h3><p>在项目根目录的 PowerShell 中执行。${esc(p.hint)}</p>
      <div id="commands">${commands}</div>` : toolFor(p)?.button || ''}
      ${cs?.featuredQuote ? `<p class="curioQuote">“${esc(cs.featuredQuote.body)}”</p>` : ''}
      ${lastCommit ? `<h3>最近提交 · ${esc(lastCommit.date)}</h3><p>${esc(lastCommit.title)}</p>` : ''}
      ${history ? `<h3>近期更新</h3>${history}` : ''}`
    $('detail').showModal()
    $('content').scrollTop=0
    if (start && commands) $('commands').querySelector('button').focus()
  }

  // Use only the curated public snapshot here, never local journal/collection data.
  const postcards = curioQuotes.length ? curioQuotes : [{
    title: '湖畔灯塔', body: '点一下灯塔，看看今天会遇到什么。', source: siteName
  }]
  let postIndex = daySeed % postcards.length
  function showPost() {
    const post = postcards[postIndex]
    const stamp = companions.find(c => post.title?.includes(c.name))?.icon || 'curio'
    $('turnPost').hidden = postcards.length < 2
    $('post').innerHTML = `<strong>${esc(post.title || '今日馆藏')}</strong>
      <span class="stamp">${art.sprite(stamp)}</span>
      <p class="${post.body.length > 33 ? 'long' : ''}">${esc(post.body)}</p>
      <div class="line"><span>— ${esc(post.source || '灵感陈列馆')}</span>
      ${curioHref ? anchor(curioHref, '逛陈列馆 →') : ''}</div>`
  }
  function setupHome() {
    $('homeGreeting').textContent = '欢迎回来，' + (siteName.replace(/['’]s\s+hub$/i, '').trim() || 'Karen')
    $('homeDate').textContent = nowDate.toLocaleDateString('zh-CN', {
      month:'long', day:'numeric', weekday:'long'
    }).replace('星期', '　星期')
    // SVG gradient IDs must not collide with the project dashboard's hidden banner.
    $('lake').innerHTML = illustration.replaceAll('beaconGrad', 'homeGrad').replaceAll('beaconHalo', 'homeHalo') +
      '<button class="spot sunSpot" aria-label="切换昼夜"><span>切换昼夜</span></button>' +
      (curioHref ? anchor(curioHref + '#stroll', '<span>随机漫步</span>', 'spot beaconSpot', '点亮灯塔，随机漫步') : '')
    $('lake').querySelector('button').onclick = () => $('theme').click()
    $('turnPost').onclick = () => {
      postIndex = (postIndex + 1) % postcards.length
      showPost()
    }
    showPost()
    const spaces = [
      ['curio-gallery', '灵感陈列馆', '翻翻摘录和画廊'],
      ['project-timeline', '项目时间轴', '看看最近的变化'],
      ['study-desk', '学习书桌', '从一杯奶茶聊起'],
      ['backend-cards', '概念卡', '随手看一张图解']
    ]
    $('rooms').innerHTML = spaces.map(([id, title, sub]) => {
      const href = siteLink(id)
      return href ? anchor(href, art.sprite(byId.get(id).icon) + `<b>${title}</b><small>${sub}</small>`, 'tile') : ''
    }).join('')
    $('quickTools').innerHTML = projects.filter(p => !toolFor(p) && !spaces.some(([id]) => p.id === id))
      .map(p => detailBtn(p, esc(p.name), 'toolLink')).join('') +
      '<button data-add-bm>＋ 管理书签</button><button id="openDashboard">打开工作台 →</button>'
    $('openDashboard').onclick = () => {
      document.querySelector('#hubViews [value="project"]').click()
      window.scrollTo(0,0)
    }
  }
  function renderShelves(all) {
    const pill = b => anchor(b.href, esc(b.name), 'toolLink', b.note || b.name)
    const local = all.filter(b => b.localOnly)
    $('privateShelf').hidden = !local.length
    $('privateShelf').querySelector('.shelf').innerHTML = local.map(pill).join('')
    $('quickLinks').innerHTML = all.filter(b => !b.localOnly).map(pill).join('')
  }
  setupHome()

  // Persist <details> open states when not searching
  $('nextSteps').addEventListener('toggle', () => {
    if (q.value.trim()) return
    openNextPref = $('nextSteps').open
    try { localStorage.setItem('hub-open-next', openNextPref ? '1' : '0') } catch {}
  })
  $('archive').addEventListener('toggle', () => {
    if (q.value.trim()) return
    openArchivePref = $('archive').open
    try { localStorage.setItem('hub-open-archive', openArchivePref ? '1' : '0') } catch {}
  })

  // Ctrl+K Command Palette
  const cmdDialog = $('cmdDialog')
  const cmdInput = $('cmdInput')
  const cmdList = $('cmdList')
  window.addEventListener('hubviewchange', () => {
    if (cmdDialog.open) cmdDialog.close()
  })
  let cmdActive = 0
  let cmdFiltered = []

  function buildCommands() {
    const list = []
    for (const p of projects) {
      const entry = bestLink(p.links)
      const href = entry ? resolvedLink(p.links, entry) : ''
      list.push({
        group: '项目入口',
        icon: p.role === 'timeline' ? 'route' : 'external',
        title: p.name,
        sub: p.description,
        badge: entry ? (entry === 'repoUrl' ? 'GitHub' : p.action) : toolFor(p)?.label || (p.commands.length ? '查看命令' : '项目介绍'),
        keywords: `${p.name} ${p.category} ${p.tags.join(' ')} ${p.description} 项目 打开`,
        cmdText: p.commands[0] || '',
        run: () => {
          if (href) location.href = withThemeParams(href)
          else if (toolFor(p)) toolFor(p).open()
          else show(p, !!p.commands.length)
        }
      })
    }
    for (const p of projects) {
      if (!p.commands.length) continue
      list.push({
        group: '复制启动命令',
        icon: 'term',
        title: `${p.name} · ${p.commands[0]}`,
        sub: p.hint,
        badge: '复制',
        keywords: `${p.name} ${p.commands.join(' ')} 命令 启动 copy`,
        run: async () => {
          await copyTextWithFallback(p.commands[0], () => showToast(`已复制：${p.commands[0]}`))
        }
      })
    }
    for (const b of [...mergedBookmarks, ...localBookmarks].map(resolveBookmark).filter(Boolean)) {
      list.push({
        group: '快捷书签',
        icon: b.icon && icons[b.icon] ? b.icon : 'link',
        title: b.name,
        sub: b.note || b.href,
        badge: b.group || '书签',
        keywords: `${b.name} ${b.note || ''} ${b.group || ''} ${b.href} 书签 深链`,
        run: () => {
          const targetHref = withThemeParams(b.href)
          if (b.isExternal) window.open(targetHref, '_blank', 'noopener,noreferrer')
          else location.href = targetHref
        }
      })
    }
    list.push(
      {
        group: '页面操作', icon: 'doc', title: '打开近 7 天推进简报', sub: '预览并一键复制 Markdown 周报', badge: '简报',
        keywords: '简报 周报 markdown 7天 导出 digest', run: () => showDigest()
      },
      {
        group: '页面操作', icon: 'moon', title: '切换浅色 / 深色主题', sub: `当前：${html.dataset.theme === 'dark' ? '深色' : '浅色'}`, badge: '主题',
        keywords: '深色 浅色 暗黑 主题 theme dark light', run: () => $('theme').click()
      },
      ...palettes.map(pl => ({
        group: '页面操作', icon: 'spark', title: `切换色板：${pl.title}`, sub: paletteId === pl.id ? '当前使用中' : '立即应用配色方案', badge: pl.label,
        keywords: `色板 配色 ${pl.label} ${pl.title} ${pl.id} palette`,
        run: () => {
          paletteId = pl.id
          try { localStorage.setItem('hub-palette', paletteId) } catch {}
          applyPalette()
          showToast(`已切换至「${pl.label}」色板`)
        }
      }))
    )
    if (html.dataset.hubView === 'project') {
      list.push({
        group: '页面操作', icon: 'sort', title: `切换卡片排序（${sortMode === 'recent' ? '默认顺序' : '最近活跃'}）`, sub: '调整主力项目卡片展示顺序', badge: '排序',
        keywords: '排序 最近活跃 默认 sort',
        run: () => {
          sortMode = sortMode === 'recent' ? 'default' : 'recent'
          try { localStorage.setItem('hub-sort', sortMode) } catch {}
          renderSortBtn()
          render()
          showToast(sortMode === 'recent' ? '已按组内最近活跃排序' : '已恢复默认顺序')
        }
      })
    }
    list.push(
      {
        group: '页面操作', icon: 'swap', title: '切换陪伴角色（Lance / Amicus）', sub: '同时保留本机角色偏好', badge: '陪伴',
        keywords: '陪伴 lance amicus 角色 切换',
        run: () => {
          if (companions.length < 2) return
          activeCompanion = (activeCompanion + 1) % companions.length
          quoteIndex = 0
          try { localStorage.setItem('hub-companion', companions[activeCompanion].id) } catch {}
          renderCompanion()
          showToast(`已切换陪伴角色：${companions[activeCompanion].name}`)
        }
      },
      {
        group: '页面操作', icon: 'plus', title: '添加本地快捷书签', sub: '仅保存在当前浏览器 localStorage', badge: '书签',
        keywords: '添加 书签 bookmark', run: () => showAddBookmark()
      }
    )
    return list
  }

  function renderCmdList() {
    const term = cmdInput.value.trim().toLowerCase()
    const all = buildCommands()
    cmdFiltered = term
      ? all.filter(it => `${it.title} ${it.sub} ${it.group} ${it.keywords}`.toLowerCase().includes(term))
      : all
    const cards = siteLink('backend-cards')
    if (term && cards && !/^(backend cards|概念卡)$/.test(term)) {
      const keyword = cmdInput.value.trim()
      const search = {
        group: '站内搜索', icon: 'search', title: '在概念卡中搜索「' + keyword + '」',
        sub: '带着关键词打开概念卡', badge: '搜索',
        run: () => {
          const target = new URL(cards, location.href)
          target.searchParams.set('q', keyword)
          location.href = withThemeParams(target.href)
        }
      }
      if (cmdFiltered[0]?.title === byId.get('backend-cards')?.name && !/backend|概念卡/.test(term)) cmdFiltered.unshift(search)
      else cmdFiltered.push(search)
    }
    const desk = siteLink('study-desk')
    if (term && desk) {
      const keyword = cmdInput.value.trim()
      cmdFiltered.push({
        group: '站内搜索', icon: 'book', title: '在书桌中搜索「' + keyword + '」',
        sub: '查面试题、项目实现与图解章节', badge: '搜题',
        run: () => {
          const target = new URL(desk, location.href)
          target.searchParams.set('q', keyword)
          target.hash = 'desk-questions'
          location.href = withThemeParams(target.href)
        }
      })
    }
    if (cmdActive >= cmdFiltered.length) cmdActive = 0
    if (!cmdFiltered.length) {
      cmdList.innerHTML = '<div class="cmdEmpty">没有匹配的命令或项目，换个关键词试试。</div>'
      return
    }
    let lastGroup = ''
    cmdList.innerHTML = cmdFiltered.map((it, i) => {
      const head = it.group !== lastGroup ? `<div class="cmdGroup">${esc(it.group)}</div>` : ''
      lastGroup = it.group
      return `${head}<button type="button" class="cmdItem${i === cmdActive ? ' active' : ''}" role="option" aria-selected="${i === cmdActive}" data-cmd-idx="${i}">
        ${icon(it.icon)}<span class="cmdText"><b>${esc(it.title)}</b><small>${esc(it.sub)}</small></span>
        <span class="cmdBadge">${esc(it.badge)}</span>
      </button>`
    }).join('')
    cmdList.querySelector('.cmdItem.active')?.scrollIntoView({ block: 'nearest' })
  }

  function openCmdPalette() {
    if (cmdDialog.open) return cmdDialog.close()
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
    cmdInput.value = ''
    cmdActive = 0
    renderCmdList()
    cmdDialog.showModal()
    cmdInput.focus()
  }

  let cmdComposing = false
  cmdInput.addEventListener('compositionstart', () => { cmdComposing = true })
  cmdInput.addEventListener('compositionend', () => { cmdComposing = false })

  function execCmd(index, copyMode = false) {
    const it = cmdFiltered[index]
    if (!it) return
    cmdDialog.close()
    setTimeout(() => {
      if (copyMode && it.cmdText) {
        copyTextWithFallback(it.cmdText, () => showToast(`已复制：${it.cmdText}`))
        return
      }
      it.run()
    }, 0)
  }

  $('cmdBtn').onclick = openCmdPalette
  $('homeSearch').onclick = openCmdPalette
  $('cmdClose').onclick = () => cmdDialog.close()
  cmdInput.oninput = () => { cmdActive = 0; renderCmdList() }
  cmdDialog.addEventListener('click', event => {
    if (event.target === cmdDialog) return cmdDialog.close()
    const itemBtn = event.target.closest('[data-cmd-idx]')
    if (itemBtn) execCmd(Number(itemBtn.dataset.cmdIdx), event.shiftKey)
  })
  cmdDialog.addEventListener('mousemove', event => {
    const itemBtn = event.target.closest('[data-cmd-idx]')
    if (!itemBtn) return
    const idx = Number(itemBtn.dataset.cmdIdx)
    if (idx !== cmdActive) {
      cmdActive = idx
      cmdList.querySelectorAll('.cmdItem').forEach((el, i) => {
        el.classList.toggle('active', i === cmdActive)
        el.setAttribute('aria-selected', String(i === cmdActive))
      })
    }
  })
  cmdInput.addEventListener('keydown', event => {
    if (event.isComposing || cmdComposing || event.keyCode === 229) return
    if (!cmdFiltered.length) return
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      cmdActive = (cmdActive + 1) % cmdFiltered.length
      renderCmdList()
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      cmdActive = (cmdActive - 1 + cmdFiltered.length) % cmdFiltered.length
      renderCmdList()
    } else if (event.key === 'Enter') {
      event.preventDefault()
      event.stopPropagation()
      execCmd(cmdActive, event.shiftKey)
    }
  })

  $('sortToggle').onclick = () => {
    sortMode = sortMode === 'recent' ? 'default' : 'recent'
    try { localStorage.setItem('hub-sort', sortMode) } catch {}
    renderSortBtn()
    render()
  }
  document.addEventListener('change', event => {
    const input = event.target
    if (input.matches('input[data-step-done]')) {
      const k = input.dataset.stepDone
      const nextDone = new Set(doneSet)
      if (input.checked) nextDone.add(k)
      else nextDone.delete(k)
      if (!writeStore('hub-next-done', [...nextDone])) {
        input.checked = doneSet.has(k)
        showToast('保存失败：浏览器本地存储空间不足或已禁用，勾选状态未更新')
        return
      }
      if (input.checked) doneSet.add(k)
      else doneSet.delete(k)
      render()
      renderCompanion()
    }
  })
  document.addEventListener('submit', event => {
    if (event.target.id === 'statusForm') {
      event.preventDefault()
      const val = $('statusInput')?.value.trim() || ''
      const nextStatus = val === (profile.status || '') ? '' : val
      if (!writeRawStore('hub-status-override', nextStatus || null)) {
        showToast('保存失败：浏览器本地存储空间不足或已禁用，今日主线未更新')
        return
      }
      statusOverride = nextStatus
      editingStatus = false
      renderStatusLine()
      showToast(statusOverride ? '已更新本机今日主线' : '已恢复默认主线')
    }
  })
  document.addEventListener('click',event=>{
    if (event.target.closest('[data-status-edit]')) {
      editingStatus = true
      return renderStatusLine()
    }
    if (event.target.closest('[data-status-cancel]')) {
      editingStatus = false
      return renderStatusLine()
    }
    if (event.target.closest('[data-status-reset]')) {
      if (!writeRawStore('hub-status-override', null)) {
        return showToast('操作失败：无法写入浏览器本地存储')
      }
      statusOverride = ''
      editingStatus = false
      renderStatusLine()
      return showToast('已恢复默认主线')
    }
    if (event.target.closest('[data-quote]')) {
      quoteIndex++
      return renderCompanion()
    }
    if (event.target.closest('[data-swap]')) {
      activeCompanion = (activeCompanion + 1) % companions.length
      quoteIndex = 0
      try { localStorage.setItem('hub-companion', companions[activeCompanion].id) } catch {}
      return renderCompanion()
    }
    const pulseBtn = event.target.closest('[data-pulse-date]')
    if (pulseBtn) {
      const d = pulseBtn.dataset.pulseDate
      selectedPulseDate = selectedPulseDate === d ? '' : d
      return render()
    }
    if (event.target.closest('[data-pulse-clear]')) {
      selectedPulseDate = ''
      return render()
    }
    const pinBtn = event.target.closest('[data-step-pin]')
    if (pinBtn) {
      const k = pinBtn.dataset.stepPin
      let nextPins
      const idx = pinList.indexOf(k)
      if (idx >= 0) {
        nextPins = pinList.filter((_, i) => i !== idx)
      } else {
        const activePins = pinList.filter(x => entryByKey.has(x))
        if (activePins.length >= 3) {
          showToast('今日聚焦最多置顶 3 项，可先取消一项')
          return
        }
        nextPins = [...activePins, k]
      }
      if (!writeStore('hub-next-pins', nextPins)) {
        return showToast('保存失败：浏览器本地存储空间不足或已禁用，聚焦列表未更新')
      }
      pinList = nextPins
      render()
      renderCompanion()
      return
    }
    if (event.target.closest('[data-clear-done]')) {
      const toRemove = visibleStepKeys.filter(k => doneSet.has(k))
      if (!toRemove.length) return
      const nextDone = new Set(doneSet)
      for (const k of toRemove) nextDone.delete(k)
      if (!writeStore('hub-next-done', [...nextDone])) {
        return showToast('操作失败：浏览器本地存储空间不足或已禁用，勾选状态未改动')
      }
      for (const k of toRemove) doneSet.delete(k)
      render()
      renderCompanion()
      const scoped = !!(q.value.trim() || category)
      return showToast(
        scoped ? `已清除当前显示的 ${toRemove.length} 项勾选` : `已清除 ${toRemove.length} 项下一步勾选`,
        () => {
          const restored = new Set(doneSet)
          for (const k of toRemove) restored.add(k)
          if (!writeStore('hub-next-done', [...restored])) {
            return showToast('撤销失败：无法写入本地存储')
          }
          for (const k of toRemove) doneSet.add(k)
          render()
          renderCompanion()
        }
      )
    }
    if (event.target.closest('[data-clear-pins]')) {
      const prevPins = [...pinList]
      if (!writeStore('hub-next-pins', [])) {
        return showToast('操作失败：浏览器本地存储空间不足或已禁用，聚焦列表未改动')
      }
      pinList = []
      render()
      renderCompanion()
      return showToast('已清空今日聚焦', () => {
        if (!writeStore('hub-next-pins', prevPins)) {
          return showToast('撤销失败：无法写入本地存储')
        }
        pinList = prevPins
        render()
        renderCompanion()
      })
    }
    if (event.target.closest('[data-digest]')) {
      return showDigest()
    }
    if (event.target.closest('[data-add-bm]')) {
      return showAddBookmark()
    }
    const delBmModal = event.target.closest('[data-del-bm-modal]')
    if (delBmModal) {
      const id = delBmModal.dataset.delBmModal
      const nextBookmarks = localBookmarks.filter(b => b.id !== id)
      if (!writeStore('hub-local-bookmarks', nextBookmarks)) {
        const err = $('bmError')
        if (err) { err.textContent = '删除失败：无法写入浏览器本地存储。'; err.hidden = false }
        return
      }
      localBookmarks = nextBookmarks
      renderLocalBookmarkManager()
      render()
      return showToast('已删除本地书签')
    }
    const delBm = event.target.closest('[data-del-bm]')
    if (delBm) {
      const id = delBm.dataset.delBm
      const nextBookmarks = localBookmarks.filter(b => b.id !== id)
      if (!writeStore('hub-local-bookmarks', nextBookmarks)) {
        return showToast('删除失败：无法写入浏览器本地存储，书签未移除')
      }
      localBookmarks = nextBookmarks
      render()
      return showToast('已删除本地书签')
    }
    const btn=event.target.closest('button')
    if (!btn) return
    const d=btn.dataset
    if ('category' in d) {category=d.category; if (category) selectedPulseDate=''; render()}
    if (d.show) show(byId.get(d.show),'start' in d)
    if (d.copy) copy(btn,byId.get(d.copy).commands[Number(d.index)])
  })
  q.oninput=render
  $('close').onclick=()=>$('detail').close()
  $('dismiss').onclick=()=>$('manual').close()
  $('reset').onclick=()=>{category=q.value='';selectedPulseDate='';render();q.focus()}
  document.addEventListener('keydown',event=>{
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault()
      return openCmdPalette()
    }
    if (editingStatus && event.key === 'Escape') {
      event.preventDefault()
      editingStatus = false
      return renderStatusLine()
    }
    if ($('detail').open || $('manual').open || cmdDialog.open || event.isComposing || event.keyCode === 229) return
    if (event.key==='/' && event.target!==q && !event.ctrlKey && !event.metaKey && !editingStatus) {
      event.preventDefault()
      if (html.dataset.hubView === 'personal') return openCmdPalette()
      q.focus()
    }
    if (event.key==='Escape' && html.dataset.hubView === 'project' && (q.value || event.target===q)) {
      event.preventDefault()
      q.value=''
      q.blur()
      render()
    }
  })
  render()
}
async function loadLocalBookmarks() {
  if (environment() === 'web' || Array.isArray(window.__HUB_LOCAL_BOOKMARKS__)) return
  await new Promise(resolve => {
    const s = document.createElement('script')
    s.src = './data/hub.local.js'
    s.onload = s.onerror = () => resolve()
    document.head.appendChild(s)
  })
}
async function boot() {
  let data=window.__HUB_DATA__
  if (!data) {
    const res=await fetch('./data/hub.json')
    if (!res.ok) throw Error('HTTP '+res.status)
    data=await res.json()
  }
  await loadLocalBookmarks()
  init(data)
  window.hubTools?.mount()
}
boot().catch(error=>{
  console.error(error)
  $('home').textContent='首页数据未加载，请检查站点快照。'
  $('projects').textContent='数据未加载，请先在总站运行 npm run sync 后刷新。'
})
