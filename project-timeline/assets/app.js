'use strict'
const $ = id => document.getElementById(id)
const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[ch]))
const shapes = {
  moon:'M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z',
  sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
  plus:'M5 12h14M12 5v14',close:'M6 6l12 12M6 18L18 6',
  down:'M6 9l6 6 6-6', right:'M9 6l6 6-6 6',
  folder:'M3 5h7l2 3h9v11H3zM3 10h18',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  link:'M10 13a5 5 0 0 0 7 .2l3-3a5 5 0 0 0-7-7l-1.8 1.9M14 11a5 5 0 0 0-7-.2l-3 3a5 5 0 0 0 7 7l1.8-1.9',
  commit:'M2 12h5m10 0h5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
  tag:'M3 3h9l9 9-9 9-9-9zM8 7a1 1 0 1 1 0 2 1 1 0 1 1 0-2',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
  desc:'M4 5h10M4 10h7M4 15h4M17 5v15m-4-4 4 4 4-4',
  asc:'M4 5h4M4 10h7M4 15h10M17 20V4m-4 4 4-4 4 4',
  edit:'M4 16 16 4a2.8 2.8 0 0 1 4 4L8 20l-5 1zM14 6l4 4',
  done:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M8 12l3 3 5-6',
  prev:'M9 5 3 11l6 6m-6-6h11q6 0 6 6v2',
  back:'M19 12H5m6-6-6 6 6 6',
  idea:'M9 17h6c0-4 4-4 4-9a7 7 0 0 0-14 0c0 5 4 5 4 9zM10 21h4',
  list:'M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1',
  flag:'M5 22V4c6-5 9 4 16-1v11c-7 5-10-4-16 1',
  copy:'M8 8h12v13H8zM4 16V3h11',
  download:'M12 3v12m-5-5 5 5 5-5M3 16v5h18v-5',
  date:'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16',
  lock:'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4'
}
function icon(name) {
  return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${shapes[name]}"/></svg>`
}
document.querySelectorAll('[data-icon]').forEach(el => el.outerHTML = icon(el.dataset.icon))
$('land').innerHTML = pixels.landscape()
const system = matchMedia('(prefers-color-scheme: dark)')
const html = document.documentElement
function applyTheme(theme) {
  html.dataset.theme = theme
  $('theme').innerHTML = icon(theme === 'dark' ? 'sun' : 'moon')
  $('theme').title = theme === 'dark' ? '切换到浅色模式' : '切换到深色模式'
}
let manual = html.dataset.theme
const autoTheme = () => applyTheme(manual || (system.matches ? 'dark' : 'light'))
system.addEventListener('change', autoTheme)
autoTheme()
$('theme').onclick = () => {
  manual = html.dataset.theme === 'dark' ? 'light' : 'dark'
  applyTheme(manual)
  try { localStorage.setItem('hub-theme', manual) } catch {}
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
  if (event.key === 'hub-theme' && (event.newValue === 'light' || event.newValue === 'dark')) {
    manual = event.newValue
    applyTheme(manual)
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
    if (savedTheme === 'light' || savedTheme === 'dark') { manual = savedTheme; applyTheme(manual) }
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

const statusNames = { completed:'已完成', 'in-progress':'进行中', planned:'计划中' }
const option = (value, label) => `<option value="${esc(value)}">${esc(label)}</option>`
const pad = n => String(n).padStart(2,'0')
function localDate(d) {
  return [d.getFullYear(), pad(d.getMonth()+1), pad(d.getDate())].join('-')
}
function isLocalEnv() {
  return location.protocol === 'file:' || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)
}
function init(publicData, localData = null) {
  const pubProjects = publicData.projects || []
  const pubChains = publicData.chains || []
  const pubEntries = publicData.entries || []
  const privProjects = (localData?.projects || []).map(p => ({ ...p, localOnly: true }))
  const privChains = localData?.chains || []
  const privEntries = localData?.entries || []
  const hasPrivate = privProjects.length > 0

  const allProjects = [...pubProjects, ...privProjects]
  const allChains = [...pubChains, ...privChains]
  const allEntries = [...pubEntries, ...privEntries].sort((a, b) => b.date.localeCompare(a.date) || b.timestamp - a.timestamp)
  const byProject = new Map(allProjects.map(p => [p.id, p]))
  const byId = new Map(allChains.map(c => [c.id, c]))
  const nextById = new Map()
  for (const c of allChains) {
    for (const pid of c.prevChainIds || []) {
      if (!nextById.has(pid)) nextById.set(pid, [])
      nextById.get(pid).push(c)
    }
  }
  for (const list of nextById.values()) list.sort((a, b) => a.date.localeCompare(b.date))
  const available = new Set(allEntries.filter(e => e.kind === 'chain').map(e => e.id))
  const latestSyncedIso = (localData?.syncedAt && Date.parse(localData.syncedAt) > Date.parse(publicData.syncedAt))
    ? localData.syncedAt : publicData.syncedAt
  const synced = new Date(latestSyncedIso)
  $('sync').textContent = `最近同步 ${localDate(synced)} ${pad(synced.getHours())}:${pad(synced.getMinutes())}`

  const allRecords = allEntries.map(e => {
    const node = e.kind === 'chain' ? byId.get(e.id) : null
    const proj = byProject.get(e.projectId)
    const index = [proj?.name, node?.title, node?.version, node?.motivation,
      ...node?.tags || [], ...node?.changes || [], ...node?.nextSteps || [],
      ...e.commits.flatMap(c => [c.subject, c.hash, c.body])].join(' ').toLowerCase()
    return { ...e, node, index, localOnly: !!proj?.localOnly }
  })

  const q = $('q'), project = $('project'), tag = $('tag')
  let mode = 'all', reverse = false
  const initParams = new URLSearchParams(location.search)
  let scope = hasPrivate && ['all', 'public', 'private'].includes(initParams.get('scope'))
    ? initParams.get('scope')
    : (hasPrivate ? 'all' : 'public')

  function scopedProjects() {
    if (scope === 'public') return pubProjects
    if (scope === 'private') return privProjects
    return allProjects
  }
  function scopedChains() {
    if (scope === 'public') return pubChains
    if (scope === 'private') return privChains
    return allChains
  }
  function scopedRecords() {
    if (scope === 'public') return allRecords.filter(r => !r.localOnly)
    if (scope === 'private') return allRecords.filter(r => r.localOnly)
    return allRecords
  }

  function renderScopeChrome() {
    const projs = scopedProjects()
    const months = [...new Set(scopedRecords().map(e => e.date.slice(0,7)))].sort().reverse()
    const last = $('month').value
    $('month').innerHTML = option('', '全部月份') + months.map(m => option(m, m.replace('-', ' 年 ') + ' 月')).join('')
    if (months.includes(last)) $('month').value = last
    const recs = scopedRecords()
    const chainCount = recs.filter(e => e.kind === 'chain').length
    const metrics = [['folder', projs.length, '个项目'], ['link', chainCount, '条因果链路'],
      ['commit', projs.reduce((s, p) => s + p.commitCount, 0), '次提交']]
    $('metrics').innerHTML = metrics.map(([i, n, text]) => `<span>${icon(i)}<b>${n}</b>${text}</span>`).join('')

    const bar = $('scopeBar')
    if (bar) {
      bar.hidden = !hasPrivate
      if (hasPrivate) {
        bar.innerHTML = `<div class="scopeTabs" role="group" aria-label="可见范围">
            <button type="button" data-scope="all" aria-pressed="${scope === 'all'}">全部项目 · ${allProjects.length}</button>
            <button type="button" data-scope="public" aria-pressed="${scope === 'public'}">仅公开 · ${pubProjects.length}</button>
            <button type="button" data-scope="private" aria-pressed="${scope === 'private'}">${icon('lock')}仅私密 · ${privProjects.length}</button>
          </div>
          <span class="scopeNote">${icon('lock')}私密链路仅存于本机，不会公开</span>`
      }
    }

    const oldProject = project.value
    project.innerHTML = '<option value="">全部项目</option>' + projs.map(p => option(p.id, p.localOnly ? `${p.name}（私密）` : p.name)).join('')
    if (projs.some(p => p.id === oldProject)) project.value = oldProject
    else project.value = ''

    const oldTag = tag.value
    const tags = [...new Set(scopedChains().flatMap(c => c.tags))]
    tag.innerHTML = '<option value="">全部标签</option>' + tags.map(t => option(t, t)).join('')
    if (tags.includes(oldTag)) tag.value = oldTag
    else tag.value = ''
  }

  renderScopeChrome()
  if (initParams.get('project') && byProject.has(initParams.get('project'))) {
    const pObj = byProject.get(initParams.get('project'))
    if (pObj.localOnly && scope === 'public') { scope = 'all'; renderScopeChrome() }
    if (!pObj.localOnly && scope === 'private') { scope = 'all'; renderScopeChrome() }
    project.value = initParams.get('project')
  }
  if (['all', 'chain', 'raw'].includes(initParams.get('mode'))) mode = initParams.get('mode')
  if (initParams.get('tag') && mode !== 'raw' && [...tag.options].some(o => o.value === initParams.get('tag'))) tag.value = initParams.get('tag')
  if (initParams.get('q')) q.value = initParams.get('q')
  function matchesCommit(c, keyword) {
    return keyword && [c.subject, c.hash, c.body].some(value => value?.toLowerCase().includes(keyword))
  }
  function details(c, keyword) {
    return `<details class="commit"${matchesCommit(c, keyword) ? ' open' : ''}><summary>${icon('right')}<code>${c.shortHash}</code>
      <time>${c.date}</time><span>${esc(c.subject || '无提交标题')}</span></summary>
      <div class="body"><code>${c.hash}</code>${c.body ? `<p>${esc(c.body)}</p>` : ''}</div></details>`
  }
  const density = $('storyDensity')
  try {
    if (localStorage.getItem('timeline-density') === 'full') density.value = 'full'
  } catch {}
  const expanded = new Map()
  function article(e, keyword) {
    const p = byProject.get(e.projectId)
    const n = e.node
    const activeProj = project.value === p.id
    const label = `<button type="button" class="projectLabel" data-project="${p.id}" aria-pressed="${activeProj}" title="${activeProj ? '取消项目筛选' : '按「' + esc(p.name) + '」筛选'}"><i></i>${esc(p.name)}</button>${p.localOnly ? `<span class="privateBadge">${icon('lock')}本机私密</span>` : ''}`
    if (!n) {
      const [c] = e.commits
      return `<article class="raw" style="--accent:${p.color}">
        <div class="top">${label}<span class="rawLabel">待整理提交</span>
        <button class="organize" data-raw="${p.id}:${c.hash}">${icon('plus')}整理</button></div>
        ${details(c, keyword)}</article>`
    }
    const isOpen = Boolean(keyword) || (expanded.get('node-' + n.id) ?? (density.value === 'full'))
    const prev = (n.prevChainIds || []).map(id => `<button class="prev" data-prev="${id}" ${available.has(id)?'':'disabled'}>
      ${icon('prev')}承接自：${esc(byId.get(id)?.title || id)}${available.has(id)?'':'（未同步）'}</button>`).join('')
    const nextNodes = (nextById.get(n.id) || []).filter(x => {
      if (scope === 'public') return !byProject.get(x.projectId)?.localOnly
      if (scope === 'private') return !!byProject.get(x.projectId)?.localOnly
      return true
    })
    const nextHtml = nextNodes.length
      ? `<div class="nextLinks">${nextNodes.map(x => `<button type="button" class="prev nextLink" data-prev="${x.id}" ${available.has(x.id)?'':'disabled'}>
          ${icon('right')}后续演进：${esc(x.title)}${available.has(x.id)?'':'（未同步）'}</button>`).join('')}</div>`
      : ''
    const list = items => items.length > 1 ? `<ul>${items.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>` : esc(items[0] || '暂无')
    const row = (i,label,content) => `<dt>${icon(i)}${label}</dt><dd>${content}</dd>`
    const commitHit = keyword && e.commits.some(c => matchesCommit(c, keyword))
    const related = e.commits.length ? `<details class="related"${commitHit ? ' open' : ''}><summary>${icon('right')}${e.commits.length} 条提交
      <code>${e.commits[0].shortHash}</code></summary>${e.commits.map(c => details(c, keyword)).join('')}</details>` : '暂无关联提交'
    return `<article style="--accent:${p.color}" id="node-${n.id}" tabindex="-1">
      <div class="top">${label}${n.version?`<code class="version">${esc(n.version.replace(/^(\d)/,'v$1'))}</code>`:''}
        <span class="status ${n.status}">${n.status==='completed'?icon('done'):''}${statusNames[n.status]}</span>
        <button class="iconBtn" title="编辑因果节点" aria-label="编辑因果节点" data-edit="${n.id}">${icon('edit')}</button></div>
      <div class="headline"><h2>${esc(n.title)}</h2>${n.tags.map(t=>`<button data-tag="${esc(t)}"># ${esc(t)}</button>`).join('')}</div>
      <button type="button" class="expandStory" aria-expanded="${isOpen}">${isOpen ? "收起经过 ↑" : "展开经过 ↓"}</button>
      ${prev}<dl>${row('idea','动机 / 问题',esc(n.motivation))}${row('list','改动内容',list(n.changes))}
      ${row('commit','关联提交',related)}${row('flag','下一步建议',list(n.nextSteps))}</dl>${nextHtml}</article>`
  }
  const moreTools = $('moreTools')
  const extraTools = $('extraTools')
  function filterLabel() {
    const active = [project.value, tag.value, $('month').value, reverse, density.value === 'full'].filter(Boolean).length
    moreTools.textContent = (extraTools.hidden ? '更多筛选' : '收起筛选') + (active ? ` · ${active}` : '')
  }
  function showFilters(open) {
    extraTools.hidden = !open
    moreTools.setAttribute('aria-expanded', String(open))
    filterLabel()
  }
  moreTools.onclick = () => showFilters(extraTools.hidden)
  extraTools.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || event.target.matches('select')) return
    event.stopPropagation()
    showFilters(false)
    moreTools.focus()
  })
  showFilters(Boolean(project.value || tag.value))

  // Fold repeated commit titles only within one day and one privacy scope.
  // A search, raw-only mode or full density always shows each original record.
  function dayContent(items, keyword) {
    if (keyword || mode !== 'all' || density.value === 'full') {
      return items.map(e => article(e, keyword)).join('')
    }
    const stories = []
    const groups = new Map()
    for (const entry of items) {
      if (entry.node) {
        stories.push(article(entry, keyword))
        continue
      }
      const commit = entry.commits[0]
      const title = (commit.subject || '').trim().toLowerCase().replace(/\s+/g, ' ')
      const key = JSON.stringify([entry.localOnly, title || commit.hash])
      if (!groups.has(key)) groups.set(key, [])
      groups.get(key).push(entry)
    }
    for (const entries of groups.values()) {
      const rows = entries.map(e => article(e, keyword)).join('')
      const projects = [...new Set(entries.map(e => byProject.get(e.projectId).name))]
      if (entries.length === 1 || projects.length === 1) {
        stories.push(rows)
        continue
      }
      const heading = entries[0].commits[0].subject
      const privacy = entries[0].localOnly ? '本机私密 · ' : ''
      stories.push(`<details class="batch"><summary>${icon('right')}<span>
        <small>${privacy}${entries.length} 条待整理提交 · ${esc(projects.join('、'))}</small>
        <b>${esc(heading)}</b></span></summary>${rows}</details>`)
    }
    return stories.join('')
  }
  function render() {
    filterLabel()
    const keyword = q.value.trim().toLowerCase()
    const month = $('month').value
    const shown = scopedRecords().filter(e => e.date.startsWith(month) && (!project.value || e.projectId===project.value)
      && (mode==='all' || mode===e.kind) && (!tag.value || e.node?.tags.includes(tag.value)) && e.index.includes(keyword))
    if (reverse) shown.reverse()
    for (const btn of $('modes').children) btn.setAttribute('aria-pressed',btn.dataset.mode===mode)
    $('order').innerHTML = icon(reverse?'asc':'desc') + (reverse?'时间正序':'时间倒序')
    $('order').setAttribute('aria-pressed',reverse)
    $('pickMemory').disabled = !shown.some(e => e.node && !e.localOnly)
    const filtered = month || project.value || keyword || tag.value || mode!=='all'
    $('summary').innerHTML = filtered && shown.length ? `找到 ${shown.length} 条记录 <button data-clear>清除筛选</button>` : ''
    if (!shown.length) {
      const caughtUp = mode === 'raw' && !month && !project.value && !keyword && !tag.value
        && scopedRecords().some(e => e.commits.length)
      $('feed').innerHTML = `<div class="empty">${icon('search')}<h2>${caughtUp ? '当前提交已全部整理' : '没有找到匹配的记录'}</h2>
        <p>${caughtUp ? '展开因果链路，可查看关联的原始提交。' : '试试其他关键词、项目或标签。'}</p><button class="outline" data-clear>清除筛选</button></div>`
      return
    }
    const days = new Map()
    for (const record of shown) {
      if (!days.has(record.date)) days.set(record.date, [])
      days.get(record.date).push(record)
    }
    $('feed').innerHTML = [...days].map(([date,items]) => {
      const [year,m,d]=date.split('-')
      const day='日一二三四五六'[new Date(date).getUTCDay()]
      return `<section class="day"><time datetime="${date}"><b>${+m} 月 ${+d} 日</b><small>${year} · 星期${day}</small></time>
        <div class="stack">${dayContent(items, keyword)}</div></section>`
    }).join('')
  }
  $('month').onchange = render
  density.onchange = () => {
    try { localStorage.setItem('timeline-density', density.value) } catch {}
    expanded.clear()
    render()
  }
  let lastPick = ''
  $('pickMemory').title = '随机查看一条当前筛选中的公开链路'
  $('pickMemory').onclick = () => {
    const visible = scopedRecords().filter(e => e.node && !e.localOnly && $('node-'+e.node.id))
    const pool = visible.length > 1 ? visible.filter(e => e.node.id !== lastPick) : visible
    if (!pool.length) return
    lastPick = pool[Math.floor(Math.random()*pool.length)].node.id
    jump(lastPick)
  }
  function toggleStory(btn, open) {
    // Keep search interactions separate from the unfiltered reading state.
    if (!q.value.trim()) expanded.set(btn.closest('article').id, open)
    btn.setAttribute('aria-expanded', String(open))
    btn.textContent = open ? '收起经过 ↑' : '展开经过 ↓'
  }
  function clear() {
    $('month').value = ''
    q.value = project.value = tag.value = ''
    mode = 'all'
    render()
  }
  function jump(id) {
    if (!$('node-'+id)) {
      if (hasPrivate && scope !== 'all') { scope = 'all'; renderScopeChrome() }
      clear()
    }
    const target = $('node-'+id)
    if (!target) return
    const toggleBtn = target.querySelector('.expandStory')
    if (toggleBtn) toggleStory(toggleBtn, true)
    target.focus({ preventScroll:true })
    target.scrollIntoView({ behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth', block:'center' })
    target.classList.add('highlight')
    setTimeout(()=>target.classList.remove('highlight'),2200)
  }
  project.onchange = q.oninput = render
  tag.onchange = () => { if (tag.value && mode==='raw') mode='all'; render() }
  $('order').onclick = ()=>{ reverse=!reverse; render() }
  document.addEventListener('keydown',e=>{
    if ($('editor').open || e.isComposing) return
    const typing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)
    if (e.key==='/' && !typing && !e.ctrlKey && !e.metaKey) {
      e.preventDefault()
      q.focus()
    } else if (e.key==='Escape' && (q.value || e.target===q)) {
      e.preventDefault()
      q.value=''
      q.blur()
      render()
    }
  })
  const allProjectOptions = allProjects.map(p => option(p.id, p.localOnly ? `${p.name}（本机私密）` : p.name)).join('')
  const open = setupForm({ publicChains: pubChains, privateChains: privChains, records: allRecords, projectOptions: allProjectOptions, byProject })
  $('add').disabled = !allProjects.length
  $('add').onclick = () => open(project.value || scopedProjects()[0]?.id || allProjects[0].id)
  document.querySelector('main').onclick = event => {
    const btn = event.target.closest('button')
    if (!btn) return
    const data = btn.dataset
    if (btn.matches('.expandStory')) return toggleStory(btn, btn.getAttribute('aria-expanded') !== 'true')
    if (data.scope) {
      scope = data.scope
      renderScopeChrome()
      render()
      return
    }
    if ('clear' in data) return clear()
    if (data.prev) return jump(data.prev)
    if (data.edit) return open(byId.get(data.edit).projectId, byId.get(data.edit))
    if (data.raw) {
      const [pid,hash] = data.raw.split(':')
      return open(pid,null,hash)
    }
    if (data.project) {
      project.value = project.value === data.project ? '' : data.project
      if (project.value) showFilters(true)
    }
    if (data.mode) {
      mode=data.mode
      if (mode==='raw') tag.value=''
    }
    if (data.tag) {
      tag.value = tag.value===data.tag ? '' : data.tag
      if (tag.value) showFilters(true)
    }
    if (data.project || data.mode || data.tag) render()
  }
  render()
  const siteNav = $('siteNav')
  const isFile = location.protocol === 'file:'
  const isLocal = ['localhost','127.0.0.1','[::1]'].includes(location.hostname)
  const samePortMount = !isFile && location.pathname.startsWith('/project-timeline/')
  if (siteNav && (isFile || isLocal || samePortMount)) {
    const links = samePortMount ? [
      { label: '总览', href: '/' },
      { label: '书桌', href: '/study-desk/' },
      { label: '概念卡', href: '/backend-cards/' },
      { label: '陈列馆', href: '/curio-gallery/' },
      { label: '时间轴', href: './index.html', current: true }
    ] : [
      { label: '总览', href: isFile ? '../personal-hub/index.html' : 'http://127.0.0.1:4174/' },
      { label: '书桌', href: isFile ? '../study-desk/dist/index.html' : 'http://127.0.0.1:4175/' },
      { label: '概念卡', href: isFile ? '../backend-cards/index.html' : 'http://127.0.0.1:4177/' },
      { label: '陈列馆', href: isFile ? '../curio-gallery/index.html' : 'http://127.0.0.1:4176/' },
      { label: '时间轴', href: './index.html', current: true }
    ]
    siteNav.innerHTML = links.map(l => l.current
      ? `<a href="${l.href}" aria-current="page">${l.label}</a>`
      : `<a href="${l.href}">${l.label}</a>`).join('')
  }
  function focusHash() {
    const match = location.hash.match(/^#node-([\w-]+)$/)
    if (match && available.has(match[1])) requestAnimationFrame(() => jump(match[1]))
  }
  window.addEventListener('hashchange', focusHash)
  focusHash()
}

function setupForm({ publicChains, privateChains, records, projectOptions, byProject }) {
  const chains = [...publicChains, ...privateChains]
  const form = $('form'), f = form.elements, dialog = $('editor')
  const commits = $('commits'), prev = $('prev'), find = $('find'), onlyRaw = $('onlyRaw')
  const tagSugBox = $('tagSuggestions'), fillBtn = $('fillChanges'), saveBtn = $('saveDirectBtn'), dlBtn = $('downloadBtn')
  const pools = new Map()
  for (const e of records) {
    if (!pools.has(e.projectId)) pools.set(e.projectId,new Map())
    const pool=pools.get(e.projectId)
    for (const c of e.commits) pool.set(c.hash,{...c, grouped:!!e.node})
  }
  const tagFreq = new Map()
  for (const c of chains) for (const t of c.tags || []) tagFreq.set(t, (tagFreq.get(t) || 0) + 1)
  const popularTags = [...tagFreq.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'zh-CN')).slice(0, 18).map(([t]) => t)
  let canSaveDirect = false
  if (isLocalEnv() && location.protocol !== 'file:') {
    fetch('./api/save-chain', { cache: 'no-store' })
      .then(r => r.ok ? r.json() : null)
      .then(res => {
        if (!res?.writable) return
        canSaveDirect = true
        if (saveBtn) saveBtn.hidden = false
        if (dlBtn) dlBtn.className = 'outline'
        syncTargetHints()
      })
      .catch(() => {})
  }
  f.projectId.innerHTML = projectOptions
  let currentId, editing, history
  const checked = parent => [...parent.querySelectorAll('input:checked')].map(input=>input.value)
  const isPrivateProject = pid => !!byProject.get(pid)?.localOnly
  const parseTagInput = () => [...new Set(f.tags.value.split(/[,，、]/).map(s=>s.trim()).filter(Boolean))]
  function renderTagSuggestions() {
    if (!tagSugBox) return
    if (!popularTags.length) { tagSugBox.hidden = true; return }
    tagSugBox.hidden = false
    const active = new Set(parseTagInput())
    tagSugBox.innerHTML = `<small>已有标签：</small>` + popularTags.map(t =>
      `<button type="button" class="tagChip" data-pick-tag="${esc(t)}" aria-pressed="${active.has(t)}"># ${esc(t)}</button>`
    ).join('')
  }
  function syncTargetHints(selectedPrevIds = null) {
    const priv = isPrivateProject(f.projectId.value)
    const targetFile = priv ? 'chains.local.json' : 'chains.json'
    if ($('exportHint')) {
      $('exportHint').textContent = canSaveDirect
        ? `当前在本机预览服务下：点击「保存并同步」可直接写入 data/${targetFile} 并自动刷新时间轴快照；也可下载 JSON 备份。`
        : (priv
          ? '当前为本机私密项目：下载后替换 data/chains.local.json（已被 .gitignore 忽略，不进公开仓库），再运行 npm run sync。'
          : '下载后用完整文件替换 data/chains.json，再运行 npm run sync。页面不会直接写入磁盘。')
    }
    const dlLabel = dlBtn?.querySelector('span')
    if (dlLabel) dlLabel.textContent = '下载 ' + targetFile
    const keepIds = selectedPrevIds ?? checked(prev)
    const excluded = new Set([currentId])
    let size
    do {
      size = excluded.size
      for (const c of chains) if (c.prevChainIds?.some(id => excluded.has(id))) excluded.add(c.id)
    } while (size !== excluded.size)
    const candidateChains = priv ? chains : publicChains
    prev.innerHTML = candidateChains.filter(c => !excluded.has(c.id)).map(c => `<label>
      <input type="checkbox" value="${c.id}" ${keepIds.includes(c.id) ? 'checked' : ''}>
      <small>${esc(byProject.get(c.projectId)?.name || c.projectId)}</small><span>${esc(c.title)}</span></label>`).join('') || '暂无可选节点'
  }
  function filterCommitRows() {
    const term = find.value.trim().toLowerCase()
    const rawOnly = !!onlyRaw?.checked
    commits.querySelectorAll('label').forEach((label, i) => {
      const c = history[i]
      const textHit = !term || (label.textContent + c.hash).toLowerCase().includes(term)
      const rawHit = !rawOnly || !c.grouped || label.querySelector('input')?.checked
      label.hidden = !(textHit && rawHit)
    })
  }
  function loadCommits(refs) {
    find.value=''
    history = [...(pools.get(f.projectId.value)?.values() || [])].sort((a,b)=>b.timestamp-a.timestamp)
    commits.innerHTML = history.map(c => `<label><input type="checkbox" value="${c.shortHash}" ${refs.some(h=>c.hash.startsWith(h.toLowerCase()))?'checked':''}>
      <code>${c.shortHash}</code><time>${c.date}</time><span>${esc(c.subject)}</span><small>${c.grouped?'已归组':'待整理'}</small></label>`).join('') || '暂无提交'
    commits.scrollTop=0
    filterCommitRows()
  }
  function selectedDate() {
    const refs=checked(commits)
    const latest=history.find(c=>refs.includes(c.shortHash))
    if (latest) f.date.value=latest.date
  }
  function node() {
    const lines = field => field.value.split(/\r?\n/).map(s=>s.trim()).filter(Boolean)
    return {
      id:currentId, projectId:f.projectId.value, title:f.title.value.trim(), date:f.date.value,
      ...(f.version.value.trim() && {version:f.version.value.trim()}), status:f.status.value,
      tags:[...new Set(f.tags.value.split(/[,，、]/).map(s=>s.trim()).filter(Boolean))],
      motivation:f.motivation.value.trim(), changes:lines(f.changes), nextSteps:lines(f.nextSteps),
      commits:checked(commits), prevChainIds:checked(prev)
    }
  }
  function update() {
    $('notice').textContent=''
    const pickedRefs = checked(commits)
    $('picked').textContent=`（已选 ${pickedRefs.length}）`
    if (fillBtn) fillBtn.disabled = !pickedRefs.length
    renderTagSuggestions()
    $('preview').textContent=JSON.stringify(node(),null,2)
  }
  if (tagSugBox) {
    tagSugBox.onclick = event => {
      const btn = event.target.closest('[data-pick-tag]')
      if (!btn) return
      const t = btn.dataset.pickTag
      const current = parseTagInput()
      const next = current.includes(t) ? current.filter(x => x !== t) : [...current, t]
      f.tags.value = next.join('，')
      update()
    }
  }
  if (fillBtn) {
    fillBtn.onclick = () => {
      const refs = checked(commits)
      const subjects = history.filter(c => refs.includes(c.shortHash)).map(c => (c.subject || '').trim()).filter(Boolean)
      if (!subjects.length) return
      const existing = f.changes.value.split(/\r?\n/).map(s => s.trim()).filter(Boolean)
      const merged = [...existing, ...subjects.filter(s => !existing.includes(s))]
      f.changes.value = merged.join('\n')
      if (!f.title.value.trim()) f.title.value = subjects[0]
      update()
    }
  }
  form.oninput = event => {
    if (commits.contains(event.target)) selectedDate()
    if (event.target === f.projectId) { loadCommits([]); syncTargetHints() }
    if (event.target === find || event.target === onlyRaw) filterCommitRows()
    update()
  }
  $('close').onclick = () => dialog.close()
  form.onsubmit = async event => {
    event.preventDefault()
    const draft = node(), message = $('notice')
    if (!draft.title || !draft.motivation || !draft.changes.length) {
      message.textContent='请补全标题、动机和改动'
      return
    }
    const json=JSON.stringify(draft,null,2)
    if (/\b[a-z]:[\\/]|onedrive|\/(?:Users|home|mnt|Volumes)\//i.test(json)) {
      message.textContent='请移除本机路径'
      return
    }
    if (event.submitter?.value==='copy') {
      try {
        await navigator.clipboard.writeText(json)
      } catch {
        const range = document.createRange()
        range.selectNodeContents($('preview'))
        const selection = getSelection()
        selection.removeAllRanges()
        selection.addRange(range)
        if (!document.execCommand('copy')) {
          message.textContent='已选中预览，请手动复制'
          return
        }
        selection.removeAllRanges()
      }
      message.textContent='已复制片段'
      return
    }
    if (event.submitter?.value === 'save' && canSaveDirect) {
      if (saveBtn) saveBtn.disabled = true
      message.textContent = '正在保存并同步…'
      try {
        const res = await fetch('./api/save-chain', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ chain: draft, editing })
        })
        const body = await res.json().catch(() => ({}))
        if (!res.ok || !body.ok) throw new Error(body.error || 'HTTP ' + res.status)
        message.textContent = `已写入 ${body.file} 并同步，正在刷新…`
        setTimeout(() => location.reload(), 450)
      } catch (err) {
        message.textContent = '保存失败：' + (err?.message || '请改用下载 JSON')
      } finally {
        if (saveBtn) saveBtn.disabled = false
      }
      return
    }
    const priv = isPrivateProject(draft.projectId)
    const baseList = priv ? privateChains : publicChains
    const merged=editing && baseList.some(c=>c.id===currentId)
      ? baseList.map(c=>c.id===currentId?draft:c)
      : [...baseList,draft]
    const blob=new Blob([JSON.stringify(merged,null,2)+'\n'],{type:'application/json'})
    const a=document.createElement('a')
    a.href=URL.createObjectURL(blob)
    a.download=priv?'chains.local.json':'chains.json'
    a.click()
    setTimeout(()=>URL.revokeObjectURL(a.href),30000)
    message.textContent='已生成 ' + (priv ? 'chains.local.json' : 'chains.json')
  }
  return (pid,n=null,hash='') => {
    form.reset()
    editing=!!n
    if (onlyRaw) onlyRaw.checked = !editing
    currentId=n?.id || 'node-'+Date.now().toString(36)
    $('formTitle').textContent=editing?'编辑因果节点':'新增因果节点'
    f.projectId.value=pid
    loadCommits(n?.commits || (hash?[hash]:[]))
    f.title.value=n?.title || history.find(c=>c.hash===hash)?.subject || ''
    f.date.value=n?.date || localDate(new Date())
    if (hash) selectedDate()
    f.status.value=n?.status || 'completed'
    f.version.value=n?.version || ''
    f.tags.value=n?.tags.join('，') || ''
    f.motivation.value=n?.motivation || ''
    f.changes.value=n?.changes.join('\n') || ''
    f.nextSteps.value=n?.nextSteps.join('\n') || ''
    syncTargetHints(n?.prevChainIds || [])
    update()
    dialog.showModal()
    $('form').querySelector('.fields').scrollTop=0
    prev.scrollTop=0
  }
}

async function loadLocalTimeline() {
  if (!isLocalEnv()) return null
  if (!window.__TIMELINE_LOCAL_DATA__) {
    await new Promise(resolve => {
      const s = document.createElement('script')
      s.src = './data/timeline.local.js'
      s.onload = s.onerror = () => resolve()
      document.head.appendChild(s)
    })
  }
  return window.__TIMELINE_LOCAL_DATA__ || null
}

async function boot() {
  let data = window.__TIMELINE_DATA__
  if (!data) {
    const response = await fetch('./data/timeline.json')
    if (!response.ok) throw Error('timeline.json ' + response.status)
    data = await response.json()
  }
  const localData = await loadLocalTimeline()
  init(data, localData)
}
boot().catch(error=>{
  console.error(error)
  $('feed').textContent='未能载入时间轴，请运行 npm run sync 后刷新。'
})
