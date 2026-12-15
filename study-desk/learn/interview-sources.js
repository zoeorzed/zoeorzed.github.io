(() => {
  "use strict";
  const directory = document.querySelector("main");
  const filter = directory.querySelector(".source-filter");
  const search = document.getElementById("source-search");
  const clear = document.getElementById("source-clear");
  const matches = document.getElementById("source-matches");
  const empty = document.getElementById("source-empty");
  const cards = Array.from(directory.querySelectorAll(".note-card"), card => ({
    card,
    content: [card.querySelector("h2"), card.querySelector(".note-topic")]
      .map(field => field.textContent).join(" ").toLowerCase()
  }));
  function filterSources() {
    const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const searching = terms.length > 0;
    directory.classList.toggle("source-searching", searching);
    let count = 0;
    for (const {card, content} of cards) {
      card.hidden = !terms.every(term => content.includes(term));
      if (!card.hidden) count++;
    }
    const focused = !searching && directory.querySelector(".note-card:target");
    matches.textContent = searching ? `找到 ${count} 篇出处`
      : focused ? `当前定位 1 篇，共 ${cards.length} 篇出处` : `共 ${cards.length} 篇出处`;
    empty.hidden = !searching || count > 0;
    clear.disabled = !search.value;
  }
  search.addEventListener("input", filterSources);
  clear.addEventListener("click", () => {
    search.value = "";
    filterSources();
    search.focus();
  });
  window.addEventListener("hashchange", filterSources);
  filter.hidden = false;
  filterSources();

  for (const button of document.querySelectorAll("[data-copy-title]")) {
    button.hidden = false;
    button.addEventListener("click", async () => {
      const card = button.closest(".note-card");
      const title = card.querySelector("h2");
      const status = card.querySelector("[role=status]");
      try {
        await navigator.clipboard.writeText(title.textContent);
        status.textContent = "已复制原题名";
      } catch {
        const range = document.createRange();
        range.selectNodeContents(title);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = "已选中原题名，可用系统的复制功能。";
      }
    });
  }
})();
