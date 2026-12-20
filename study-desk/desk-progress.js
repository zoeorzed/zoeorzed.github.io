(() => {
  "use strict";
  // Unified Personal Hub theme, palette & 5-site navigation across homepage and all 10 subpages
  const rootEl = document.documentElement;
  const palettes = [
    { id: "forest", label: "山林", title: "山林绿 · 清爽文艺" },
    { id: "warm", label: "暖纸", title: "暖纸陶 · 温暖陪伴" },
    { id: "geek", label: "极客", title: "夜空靛 · 极客硬核" }
  ];
  const themeIcons = {
    moon: '<svg class="desk-hub-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z"/></svg>',
    sun: '<svg class="desk-hub-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0"/></svg>'
  };
  const systemDark = matchMedia("(prefers-color-scheme: dark)");
  const sp = new URLSearchParams(location.search);
  const qt = sp.get("theme"), qp = sp.get("palette");
  let themeChoice = (qt === "dark" || qt === "light") ? qt : "";
  let paletteId = palettes.some(p => p.id === qp) ? qp : "";
  try {
    if (themeChoice) localStorage.setItem("hub-theme", themeChoice);
    else {
      const savedTheme = localStorage.getItem("hub-theme");
      if (savedTheme === "dark" || savedTheme === "light") themeChoice = savedTheme;
    }
    if (paletteId) localStorage.setItem("hub-palette", paletteId);
    else {
      const savedPal = localStorage.getItem("hub-palette");
      if (palettes.some(p => p.id === savedPal)) paletteId = savedPal;
    }
  } catch {}
  if (!paletteId) paletteId = "forest";
  if (qt || qp) {
    sp.delete("theme");
    sp.delete("palette");
    const qs = sp.toString();
    try { history.replaceState(null, "", location.pathname + (qs ? "?" + qs : "") + location.hash); } catch {}
  }

  function applyHubTheme() {
    const dark = themeChoice ? themeChoice === "dark" : systemDark.matches;
    rootEl.dataset.theme = dark ? "dark" : "light";
    rootEl.dataset.palette = paletteId;
    document.querySelectorAll("[data-hub-theme]").forEach(btn => {
      btn.innerHTML = dark ? themeIcons.sun : themeIcons.moon;
      btn.title = dark ? "切换至浅色" : "切换至深色";
      btn.setAttribute("aria-label", dark ? "切换至浅色" : "切换至深色");
    });
    const cur = palettes.find(p => p.id === paletteId) || palettes[0];
    document.querySelectorAll("[data-hub-palette]").forEach(btn => {
      btn.innerHTML = `<i class="desk-hub-swatch" aria-hidden="true"></i><span>${cur.label}</span>`;
      btn.title = `当前色板：${cur.title}（点击切换）`;
    });
  }
  applyHubTheme();
  systemDark.addEventListener("change", applyHubTheme);
  window.addEventListener("storage", event => {
    if (event.key === "hub-theme") {
      themeChoice = (event.newValue === "dark" || event.newValue === "light") ? event.newValue : "";
      applyHubTheme();
    }
    if (event.key === "hub-palette" && palettes.some(p => p.id === event.newValue)) {
      paletteId = event.newValue;
      applyHubTheme();
    }
  });
  window.addEventListener("pageshow", event => {
    if (!event.persisted) return;
    try {
      const savedTheme = localStorage.getItem("hub-theme");
      if (savedTheme === "dark" || savedTheme === "light") themeChoice = savedTheme;
      const savedPal = localStorage.getItem("hub-palette");
      if (palettes.some(p => p.id === savedPal)) paletteId = savedPal;
      applyHubTheme();
    } catch {}
  });

  function mountHubChrome() {
    if (!document.getElementById("desk-hub-chrome-style")) {
      const style = document.createElement("style");
      style.id = "desk-hub-chrome-style";
      style.textContent = `
        :root[data-theme="dark"]{color-scheme:dark;--bg:#101a1e;--panel:#17262b;--paper:#17262b;--surface:#17262b;--card:#17262b;--ink:#e4edef;--text:#e4edef;--sub:#a5b8bf;--muted:#a5b8bf;--line:#364b53;--border:#364b53;--edge:#364b53;--soft:#20333a;--active:#26423f;--primary:#9cd9d0;--on-primary:#102d2b;--accent:#9ad9cc;--strong:#b7eddf;--on-accent:#132722;--solid:#16524b;--solid-hover:#1d665d;--solid-border:#2c7a70;--on-solid:#eef9f6;--on-solid-sub:#bfe3da;--focus:#a4dce7;--review-warn:#ffd3a0;--review-warn-bg:#493421;--map-bg:#101a1e;--map-panel:#17262b;--map-ink:#e4edef;--map-sub:#a5b8bf;--map-line:#364b53;--map-soft:#20333a;--map-active:#26423f;--map-brand:#9cd9d0;--map-on-brand:#102d2b;--map-focus:#a4dce7;--map-warn:#f2c78b;--map-warn-bg:#3c3021;--map-violet:#d6c6fd;--map-violet-bg:#342d45;--map-blue:#b6d5ff;--map-blue-bg:#22344b;--story:#30291e;--story-ink:#e5d5b5;--story-line:#786447;--homebar-bg:#17262b;--homebar-ink:#9cd9d0;--homebar-line:#364b53;--blue:#9cd9d0;--blue-deep:#b7eddf;--blue-light:#26423f;--success:#9edec3;--success-bg:#1f3c32;--warning:#f2c78b;--warning-bg:#3c3021;--danger:#ffb0b8;--danger-bg:#3e272c;--ok:#9edec3;--ok-bg:#1f3c32;--warn:#f2c78b;--warn-bg:#3c3021;--bad:#ffb0b8;--bad-bg:#3e272c}
        :root[data-theme="light"]{color-scheme:light;--bg:#f6f7f8;--panel:#ffffff;--paper:#ffffff;--surface:#ffffff;--card:#ffffff;--ink:#182e35;--text:#182e35;--sub:#50636a;--muted:#50636a;--line:#d8e1e3;--border:#d8e1e3;--edge:#d8e1e3;--soft:#edf2f3;--active:#e1efec;--primary:#116b69;--on-primary:#ffffff;--accent:#126762;--strong:#0a4e49;--on-accent:#ffffff;--solid:#126762;--solid-hover:#0a4e49;--solid-border:#126762;--on-solid:#ffffff;--on-solid-sub:rgba(255,255,255,.88);--focus:#197a90;--review-warn:#79431e;--review-warn-bg:#fff0db;--map-bg:#f6f7f8;--map-panel:#ffffff;--map-ink:#182e35;--map-sub:#50636a;--map-line:#d8e1e3;--map-soft:#edf2f3;--map-active:#e1efec;--map-brand:#116b69;--map-on-brand:#ffffff;--map-focus:#197a90;--map-warn:#855113;--map-warn-bg:#fff3df;--map-violet:#573f85;--map-violet-bg:#efecf7;--map-blue:#284c87;--map-blue-bg:#e9effb;--story:#f6f2e9;--story-ink:#5c4b31;--story-line:#d8c8a9;--homebar-bg:#ffffff;--homebar-ink:#116b69;--homebar-line:#d8e1e3;--blue:#116b69;--blue-deep:#0b514f;--blue-light:#e1efec;--success:#0d634e;--success-bg:#e8f6ef;--warning:#85541b;--warning-bg:#fff3df;--danger:#983d51;--danger-bg:#fcebf0;--ok:#0d634e;--ok-bg:#e8f6ef;--warn:#85541b;--warn-bg:#fff3df;--bad:#983d51;--bad-bg:#fcebf0}
        :root[data-palette="warm"]{--bg:#faf6f0;--panel:#fffdf9;--paper:#fffdf9;--surface:#fffdf9;--card:#fffdf9;--ink:#2d241d;--text:#2d241d;--sub:#7c6a5c;--muted:#7c6a5c;--line:#e8dfd3;--border:#e8dfd3;--edge:#e8dfd3;--soft:#f4ede3;--active:#f7e8da;--primary:#b4531d;--on-primary:#ffffff;--accent:#b4531d;--strong:#8f3f13;--on-accent:#ffffff;--solid:#b4531d;--solid-hover:#8f3f13;--solid-border:#b4531d;--on-solid:#ffffff;--on-solid-sub:rgba(255,255,255,.88);--focus:#b4531d;--map-bg:#faf6f0;--map-panel:#fffdf9;--map-ink:#2d241d;--map-sub:#7c6a5c;--map-line:#e8dfd3;--map-soft:#f4ede3;--map-active:#f7e8da;--map-brand:#b4531d;--map-on-brand:#ffffff;--map-focus:#b4531d;--homebar-bg:#fffdf9;--homebar-ink:#b4531d;--homebar-line:#e8dfd3;--blue:#b4531d;--blue-deep:#8f3f13;--blue-light:#f7e8da}
        :root[data-palette="warm"][data-theme="dark"]{--bg:#191411;--panel:#231c18;--paper:#231c18;--surface:#231c18;--card:#231c18;--ink:#f4ece3;--text:#f4ece3;--sub:#a99789;--muted:#a99789;--line:#3c312a;--border:#3c312a;--edge:#3c312a;--soft:#2d241f;--active:#3b281c;--primary:#f0a36b;--on-primary:#23150c;--accent:#f0a36b;--strong:#f7be90;--on-accent:#23150c;--solid:#7d3b18;--solid-hover:#96481f;--solid-border:#b36134;--on-solid:#fdf6ef;--on-solid-sub:#edd0bc;--focus:#f0a36b;--map-bg:#191411;--map-panel:#231c18;--map-ink:#f4ece3;--map-sub:#a99789;--map-line:#3c312a;--map-soft:#2d241f;--map-active:#3b281c;--map-brand:#f0a36b;--map-on-brand:#23150c;--map-focus:#f0a36b;--homebar-bg:#231c18;--homebar-ink:#f0a36b;--homebar-line:#3c312a;--blue:#f0a36b;--blue-deep:#f7be90;--blue-light:#3b281c}
        :root[data-palette="geek"]{--bg:#f2f5f9;--panel:#ffffff;--paper:#ffffff;--surface:#ffffff;--card:#ffffff;--ink:#141e2c;--text:#141e2c;--sub:#64748b;--muted:#64748b;--line:#d8e2ee;--border:#d8e2ee;--edge:#d8e2ee;--soft:#e9eff7;--active:#e1ecff;--primary:#1d5fd1;--on-primary:#ffffff;--accent:#1d5fd1;--strong:#1548a4;--on-accent:#ffffff;--solid:#1d5fd1;--solid-hover:#1548a4;--solid-border:#1d5fd1;--on-solid:#ffffff;--on-solid-sub:rgba(255,255,255,.88);--focus:#1d5fd1;--map-bg:#f2f5f9;--map-panel:#ffffff;--map-ink:#141e2c;--map-sub:#64748b;--map-line:#d8e2ee;--map-soft:#e9eff7;--map-active:#e1ecff;--map-brand:#1d5fd1;--map-on-brand:#ffffff;--map-focus:#1d5fd1;--homebar-bg:#ffffff;--homebar-ink:#1d5fd1;--homebar-line:#d8e2ee;--blue:#1d5fd1;--blue-deep:#1548a4;--blue-light:#e1ecff}
        :root[data-palette="geek"][data-theme="dark"]{--bg:#0e141d;--panel:#151e2b;--paper:#151e2b;--surface:#151e2b;--card:#151e2b;--ink:#e6eef8;--text:#e6eef8;--sub:#8fa2bc;--muted:#8fa2bc;--line:#253347;--border:#253347;--edge:#253347;--soft:#1c2838;--active:#172d44;--primary:#67c6ff;--on-primary:#0a1929;--accent:#67c6ff;--strong:#98d9ff;--on-accent:#0a1929;--solid:#1a478f;--solid-hover:#2258b0;--solid-border:#3b74d1;--on-solid:#f0f6ff;--on-solid-sub:#c4dcff;--focus:#67c6ff;--map-bg:#0e141d;--map-panel:#151e2b;--map-ink:#e6eef8;--map-sub:#8fa2bc;--map-line:#253347;--map-soft:#1c2838;--map-active:#172d44;--map-brand:#67c6ff;--map-on-brand:#0a1929;--map-focus:#67c6ff;--homebar-bg:#151e2b;--homebar-ink:#67c6ff;--homebar-line:#253347;--blue:#67c6ff;--blue-deep:#98d9ff;--blue-light:#172d44}
        .desk-homebar{background:var(--map-panel,var(--panel,var(--homebar-bg)))!important;color:var(--map-brand,var(--primary,var(--homebar-ink)))!important;border-bottom-color:var(--map-line,var(--line,var(--homebar-line)))!important;height:auto!important;min-height:38px;padding-top:3px;padding-bottom:3px}
        .desk-hub-strip{display:inline-flex;align-items:center;gap:4px;margin-left:auto;flex-wrap:wrap;font-size:12.5px}
        .desk-hub-strip a{display:inline-flex;align-items:center;height:28px;padding:0 8px;border-radius:7px;text-decoration:none;color:inherit;opacity:.78;font-weight:500;white-space:nowrap;transition:background .16s,color .16s,opacity .16s}
        @media(min-width:1000px){
          .desk-hub-strip a{height:34px;font-size:13.5px;border-radius:9px;opacity:.9}
        }
        @media(max-width:720px){
          .desk-hub-strip a{min-height:32px;font-size:13px;opacity:.9}
        }
        .desk-hub-strip a:hover{opacity:1;background:color-mix(in srgb,currentColor 10%,transparent);text-decoration:none}
        .desk-hub-strip a[aria-current="page"]{opacity:1;font-weight:650;background:color-mix(in srgb,currentColor 12%,transparent)}
        .desk-hub-tools{display:inline-flex;align-items:center;gap:6px;margin-left:6px;padding-left:10px;border-left:1px solid var(--line,color-mix(in srgb,currentColor 18%,transparent))}
        .desk-hub-palette{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:34px;padding:0 11px;min-height:0!important;border-radius:9px;border:1px solid var(--line,color-mix(in srgb,currentColor 20%,transparent));background:var(--paper,var(--panel,transparent));color:var(--ink,var(--text,inherit));font:500 12.5px/1 system-ui,-apple-system,"Segoe UI","Microsoft YaHei",sans-serif;cursor:pointer;white-space:nowrap;transition:background .16s,border-color .16s,color .16s}
        .desk-hub-palette:hover{background:var(--soft,color-mix(in srgb,currentColor 10%,transparent));color:var(--accent,var(--primary,inherit))}
        .desk-hub-swatch{display:inline-block;width:9px;height:9px;border-radius:50%;flex:none;background:var(--accent,var(--primary,#176d50));box-shadow:0 0 0 2.5px var(--active,var(--soft,color-mix(in srgb,currentColor 14%,transparent)))}
        .desk-hub-theme{display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;padding:0;min-height:0!important;border:0;border-radius:9px;background:transparent;color:var(--sub,var(--muted,inherit));cursor:pointer;flex:none;transition:background .16s,color .16s}
        .desk-hub-theme:hover{background:var(--soft,color-mix(in srgb,currentColor 10%,transparent));color:var(--accent,var(--primary,inherit))}
        .desk-hub-ico{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;display:block;flex:none}
        .desk-hub-strip .desk-hub-tools{gap:4px;margin-left:4px;padding-left:8px}
        .desk-hub-strip .desk-hub-palette{height:28px;padding:0 9px;border-radius:8px;font-size:12px}
        .desk-hub-strip .desk-hub-swatch{width:8px;height:8px;box-shadow:0 0 0 2px var(--active,var(--soft,color-mix(in srgb,currentColor 14%,transparent)))}
        .desk-hub-strip .desk-hub-theme{width:28px;height:28px;border-radius:7px}
        .desk-hub-strip .desk-hub-ico{width:17px;height:17px}
        .desk-homebar,.homebar,header.topline{flex-wrap:wrap}
        @media(max-width:720px){.desk-hub-strip .desk-hub-sub{display:none}.desk-hub-palette span{display:none}.desk-hub-palette{padding:0 8px}}
/* Mobile touch targets and secondary labels. */
@media (max-width:600px) {
  .desk-hub-strip a, .desk-hub-strip .desk-hub-palette, .desk-hub-strip .desk-hub-theme { height:36px; font-size:13px; }
  .desk-hub-strip .desk-hub-theme { width:36px; }
}

      `;
      document.head.appendChild(style);
    }

    const isFile = location.protocol === "file:";
    const isLocal = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
    const inLearn = /\/learn\//i.test(location.pathname);
    const samePortMount = !isFile && location.pathname.startsWith("/study-desk/");
    const showNav = isFile || isLocal || samePortMount;
    const prefix = inLearn ? "../../../" : "../../";
    const links = samePortMount ? [
      { label: "总览", href: "/" },
      { label: "书桌", href: inLearn ? "../index.html" : "./index.html", current: true },
      { label: "概念卡", href: "/backend-cards/" },
      { label: "陈列馆", href: "/curio-gallery/" },
      { label: "时间轴", href: "/project-timeline/" }
    ] : [
      { label: "总览", href: isFile ? prefix + "personal-hub/index.html" : "http://127.0.0.1:4174/" },
      { label: "书桌", href: inLearn ? "../index.html" : "./index.html", current: true },
      { label: "概念卡", href: isFile ? prefix + "backend-cards/index.html" : "http://127.0.0.1:4177/" },
      { label: "陈列馆", href: isFile ? prefix + "curio-gallery/index.html" : "http://127.0.0.1:4176/" },
      { label: "时间轴", href: isFile ? prefix + "project-timeline/index.html" : "http://127.0.0.1:4173/" }
    ];

    // Narrow lesson bars already have a back-to-desk link.
    const linksHtml = showNav ? links.map(l => l.current
      ? `<a href="${l.href}" aria-current="page">${l.label}</a>`
      : `<a href="${l.href}" class="desk-hub-sub">${l.label}</a>`).join("") : "";
    const toolsHtml = `<span class="desk-hub-tools"${showNav ? "" : ' style="border-left:0;padding-left:0;margin-left:0"'}><button type="button" class="desk-hub-palette" data-hub-palette aria-label="切换配色风格"></button><button type="button" class="desk-hub-theme" data-hub-theme aria-label="切换主题"></button></span>`;

    const homeSiteNav = document.getElementById("site-nav");
    if (homeSiteNav) {
      homeSiteNav.innerHTML = showNav ? links.map(l => l.current
        ? `<a href="${l.href}" aria-current="page">${l.label}</a>`
        : `<a href="${l.href}">${l.label}</a>`).join("") : "";
      homeSiteNav.hidden = !showNav;
      const masthead = homeSiteNav.closest(".masthead");
      if (masthead && !masthead.querySelector(".desk-hub-home-tools")) {
        const toolsWrap = document.createElement("span");
        toolsWrap.className = "desk-hub-tools desk-hub-home-tools";
        toolsWrap.innerHTML = `<button type="button" class="desk-hub-palette" data-hub-palette aria-label="切换配色风格"></button><button type="button" class="desk-hub-theme" data-hub-theme aria-label="切换主题"></button>`;
        masthead.appendChild(toolsWrap);
      }
    } else {
      const host = document.querySelector(".desk-homebar, .homebar, header.topline, .toolbar-actions");
      if (host && !host.querySelector(".desk-hub-strip")) {
        const strip = document.createElement("span");
        strip.className = "desk-hub-strip";
        strip.setAttribute("aria-label", showNav ? "站群导航" : "主题切换");
        strip.innerHTML = linksHtml + toolsHtml;
        if (showNav && inLearn && host.querySelector('a[href^="../index.html"]')) {
          const hub = strip.querySelector('a');
          hub?.classList.remove('desk-hub-sub');
          strip.querySelector('[aria-current="page"]')?.remove();
        }
        host.appendChild(strip);
      }
    }
    applyHubTheme();
  }

  document.addEventListener("click", event => {
    const tBtn = event.target.closest?.("[data-hub-theme]");
    if (tBtn) {
      const isDark = themeChoice ? themeChoice === "dark" : systemDark.matches;
      themeChoice = isDark ? "light" : "dark";
      try { localStorage.setItem("hub-theme", themeChoice); } catch {}
      applyHubTheme();
      return;
    }
    const pBtn = event.target.closest?.("[data-hub-palette]");
    if (pBtn) {
      const idx = palettes.findIndex(p => p.id === paletteId);
      paletteId = palettes[(idx + 1) % palettes.length].id;
      try { localStorage.setItem("hub-palette", paletteId); } catch {}
      applyHubTheme();
      return;
    }
    const a = event.target.closest?.("a[href]");
    if (a) {
      const raw = a.getAttribute("href");
      if (!raw || raw.startsWith("#")) return;
      if (/^http:\/\/(?:127\.0\.0\.1|localhost):417[3-9](?:\/|$)/i.test(raw)) {
        try {
          const u = new URL(raw);
          if (u.origin !== location.origin) {
            const dark = themeChoice ? themeChoice === "dark" : systemDark.matches;
            u.searchParams.set("theme", dark ? "dark" : "light");
            u.searchParams.set("palette", paletteId);
            a.href = u.href;
          }
        } catch {}
      } else if (location.protocol === "file:" && !/^(?:https?|mailto|javascript):/i.test(raw)) {
        try {
          const u = new URL(raw, location.href);
          if (u.protocol === "file:" && u.pathname !== location.pathname && /\.html?$/i.test(u.pathname)) {
            const dark = themeChoice ? themeChoice === "dark" : systemDark.matches;
            u.searchParams.set("theme", dark ? "dark" : "light");
            u.searchParams.set("palette", paletteId);
            a.href = u.href;
          }
        } catch {}
      }
    }
  }, true);

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountHubChrome);
  else mountHubChrome();

  // Section links still use native fragment scrolling and hashchange, but replace the current history entry.
  window.addEventListener("click", event => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest?.("a[href]");
    if (!(link instanceof HTMLAnchorElement) || link.hasAttribute("download")) return;
    if (link.target && link.target.toLowerCase() !== "_self") return;

    const href = link.href;
    const fragment = href.indexOf("#");
    if (fragment < 0 || href.slice(0, fragment) !== location.href.split("#", 1)[0]) return;

    event.preventDefault();
    location.replace(href);
  });

  const page = document.documentElement.dataset.deskPage;
  const prefix = "study-desk.v2.";
  const lastKey = prefix + "last";
  const read = key => {
    try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
  };
  const write = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Reading still works without storage. */ }
  };

  if (page) {
    const key = prefix + page;
    const initial = read(key);
    let current;
    function markCurrent() {
      if (current && !document.hidden) write(lastKey, {page, detail:current.detail});
    }
    window.DeskProgress = {
      initial: initial?.position ?? {},
      index(value, items) {
        return Number.isInteger(value) && value >= 0 && value < items.length ? value : 0;
      },
      bindArrowNavigation(getButton) {
        window.addEventListener("keydown", event => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          if (event.defaultPrevented || event.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
          const target = event.target;
          if (target?.isContentEditable || target?.closest?.("input, textarea, select")) return;

          const button = getButton(event.key === "ArrowLeft" ? -1 : 1);
          if (!button || button.disabled || !button.getClientRects().length) return;
          event.preventDefault();
          button.click();
        });
      },
      remember(position, detail) {
        current = {position, detail};
        write(key, current);
        markCurrent();
      }
    };
    window.addEventListener("pageshow", markCurrent);
    document.addEventListener("visibilitychange", markCurrent);
    return;
  }

  function showResume() {
    const banner = document.getElementById("resume");
    if (!banner) return;
    const last = read(lastKey);
    const course = Array.from(document.querySelectorAll(".leaf")).find(link => link.dataset.course === last?.page);
    banner.hidden = !course;
    if (course) {
      const target = new URL(course.href);
      target.searchParams.set("resume", "1");
      banner.href = target.href;
      document.getElementById("resume-title").textContent = course.querySelector("h4").textContent;
      document.getElementById("resume-detail").textContent = typeof last.detail === "string" ? last.detail : "";
    }
    document.dispatchEvent(new Event("desk:resume"));
  }
  window.addEventListener("pageshow", showResume);
  window.addEventListener("storage", event => {
    if (event.key === lastKey || event.key === null) showResume();
  });
  document.addEventListener("DOMContentLoaded", showResume);
})();
