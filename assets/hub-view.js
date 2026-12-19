// Keep the original storage values to preserve existing home preferences.
;(() => {
  const key = 'hub-view'
  const root = document.documentElement
  const read = () => {
    try { return localStorage.getItem(key) } catch { return null }
  }
  function apply(value) {
    const mode = value === 'project' ? 'project' : 'personal'
    const changed = root.dataset.hubView !== mode
    root.dataset.hubView = mode
    document.querySelectorAll('#hubViews button').forEach(b => {
      b.setAttribute('aria-pressed', String(b.value === mode))
    })
    if (changed) window.dispatchEvent(new CustomEvent('hubviewchange', { detail: mode }))
  }
  function choose(mode) {
    try { localStorage.setItem(key, mode) } catch {}
    apply(mode)
  }
  const url = new URL(location.href)
  const requested = url.searchParams.get('hubView')
  if (requested === 'personal' || requested === 'project') {
    choose(requested)
    url.searchParams.delete('hubView')
    try { history.replaceState(history.state, '', url.href) } catch {}
  } else apply(read())

  window.addEventListener('storage', e => {
    if (e.key === key || e.key === null) apply(read())
  })
  window.addEventListener('pageshow', e => {
    if (e.persisted) apply(read())
  })
  document.addEventListener('DOMContentLoaded', () => {
    const bar = document.getElementById('hubViews')
    apply(root.dataset.hubView)
    if (!bar) return
    bar.onclick = e => {
      const button = e.target.closest('button')
      if (button) choose(button.value)
    }
  })
})()
