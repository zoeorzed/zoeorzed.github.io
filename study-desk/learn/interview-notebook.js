(() => {
  "use strict";
  const filter = document.querySelector(".filter");
  const search = document.querySelector("#search");
  const clear = document.querySelector("#clear");
  const records = Array.from(document.querySelectorAll(".case"));
  function filterCases() {
    const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let count = 0;
    for (const record of records) {
      const content = record.textContent.toLowerCase();
      record.hidden = !terms.every(term => content.includes(term));
      if (!record.hidden) count++;
    }
    document.querySelector("#matches").textContent = terms.length ? `找到 ${count} 条场次记录` : `共 ${count} 条场次记录`;
    document.querySelector("#empty").hidden = count > 0;
    clear.hidden = !search.value;
  }
  search.addEventListener("input", filterCases);
  clear.addEventListener("click", () => {
    search.value = "";
    filterCases();
    search.focus();
  });
  filter.hidden = false;
  filterCases();

  const drillKey = "study-desk.v2.notebook-drills";
  const practiceProgress = document.getElementById("practice-progress");
  const drills = Array.from(document.querySelectorAll("#practice .drill"), card => ({
    id: card.id,
    controls: card.querySelector(".drill-work"),
    draft: card.querySelector("textarea"),
    toggle: card.querySelector("[data-drill-toggle]")
  }));
  function readDrills() {
    try {
      const parsed = JSON.parse(localStorage.getItem(drillKey));
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) return parsed;
    } catch { /* Storage can be disabled by the browser. */ }
    return {};
  }
  let drillNotes = readDrills();
  let saveFailed = false;
  function saveDrill(id, change) {
    if (!saveFailed) drillNotes = readDrills();
    drillNotes[id] = {...drillNotes[id], ...change};
    try {
      localStorage.setItem(drillKey, JSON.stringify(drillNotes));
      saveFailed = false;
    } catch {
      saveFailed = true; // Keep the current edits available in this tab.
    }
  }
  function renderDrills() {
    let doneCount = 0;
    for (const {id, draft, toggle} of drills) {
      const note = drillNotes[id];
      const value = typeof note?.draft === "string" ? note.draft : "";
      if (draft.value !== value) draft.value = value;
      const done = note?.done === true;
      toggle.setAttribute("aria-pressed", String(done));
      toggle.textContent = done ? "已练 ✓" : "标记已练";
      if (done) doneCount++;
    }
    practiceProgress.textContent = `已练 ${doneCount} / ${drills.length}`;
  }
  for (const {id, controls, draft, toggle} of drills) {
    draft.addEventListener("input", () => saveDrill(id, {draft: draft.value}));
    toggle.addEventListener("click", () => {
      saveDrill(id, {done: drillNotes[id]?.done !== true});
      renderDrills();
    });
    controls.hidden = false;
  }
  renderDrills();
  practiceProgress.hidden = false;
  window.addEventListener("storage", event => {
    if (saveFailed || (event.key !== drillKey && event.key !== null)) return;
    drillNotes = readDrills();
    renderDrills();
  });

  const chapters = Array.from(document.querySelectorAll(".chapter"));
  const nav = Array.from(document.querySelectorAll("#contents a"));
  const toggle = document.getElementById("contents-toggle");
  toggle.hidden = false;
  toggle.addEventListener("click", () => {
    toggle.setAttribute("aria-expanded", String(toggle.getAttribute("aria-expanded") !== "true"));
  });
  document.getElementById("notebook-nav").addEventListener("click", event => {
    const link = event.target.closest("a[href]");
    if (!link || !toggle.offsetWidth || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    toggle.setAttribute("aria-expanded", "false");
    const title = document.getElementById(link.hash.slice(1))?.querySelector("h2");
    if (title) {
      title.tabIndex = -1;
      title.focus({preventScroll:true});
    }
  });
  const progress = window.DeskProgress;
  const saved = progress?.initial?.section;
  const anchor = location.hash.slice(1);
  const resume = new URLSearchParams(location.search).get("resume") === "1";
  const target = chapters.find(section => section.id === (anchor || (resume && saved)));
  let active;
  let leaving = false;
  // Navigation can scroll a focused link into view before the next page loads.
  document.addEventListener("click", event => {
    const link = event.target.closest("a[href]");
    if (!link || link.target === "_blank" || event.defaultPrevented ||
        event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (new URL(link.href).pathname !== location.pathname) leaving = true;
  });
  window.addEventListener("pageshow", () => { leaving = false; });
  function setCurrent(chapter) {
    if (active === chapter) return;
    active = chapter;
    for (const link of nav) {
      if (link.hash === "#" + chapter.id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
    progress?.remember({section:chapter.id},chapter.querySelector("h2").textContent);
  }
  function update() {
    if (leaving) return;
    const threshold = document.querySelector(".topline").offsetHeight + 58;
    let chapter = chapters[0];
    for (const item of chapters) {
      if (item.getBoundingClientRect().top > threshold) break;
      chapter = item;
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) chapter = chapters[chapters.length - 1];
    setCurrent(chapter);
  }
  function start() {
    if (target && (anchor || resume)) target.scrollIntoView({behavior:"instant"});
    update();
    let queued = false;
    window.addEventListener("scroll", () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; update(); });
    }, {passive:true});
  }
  if (document.readyState === "complete") start();
  else window.addEventListener("load", start, {once:true});
})();
