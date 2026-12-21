// Global Site UX Module for Pet Care & Clinical Mindmap Cards:
// 1. PWA Service Worker registration + Install App button
// 2. Dark Mode toggle (persisted in localStorage)
// 3. Font Size toggle (標準 / 大字)
// 4. Global Cross-Page Search Command Palette (Ctrl+K / Cmd+K)

(() => {
  const DARK_KEY = "pet_dark_mode_v1";
  const FONT_KEY = "pet_font_scale_v1";

  let isDark = false;
  let isLargeFont = false;
  try {
    isDark = localStorage.getItem(DARK_KEY) === "1";
    isLargeFont = localStorage.getItem(FONT_KEY) === "lg";
  } catch {}

  document.documentElement.classList.toggle("dark-mode", isDark);
  document.documentElement.classList.toggle("font-scale-lg", isLargeFont);

  if ("serviceWorker" in navigator && /^https?:$/.test(window.location.protocol)) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  let deferredInstallPrompt = null;
  let installBtnEl = null;

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (installBtnEl) installBtnEl.hidden = false;
  });

  const toolbarActions = document.querySelector(".toolbar-actions");
  if (toolbarActions) {
    const isStandalone =
      window.matchMedia?.("(display-mode: standalone)").matches ||
      window.navigator.standalone === true;

    const group = document.createElement("div");
    group.className = "ux-mini-group";
    group.innerHTML = `
      <button id="uxSearchBtn" class="ux-icon-btn" type="button" title="全站搜尋（照護・行為・疾病・毒物）">
        🔍 <span class="ux-kbd">Ctrl K</span>
      </button>
      <button id="uxFontBtn" class="ux-icon-btn" type="button" title="切換標準／大字體">${isLargeFont ? "A-" : "A+"}</button>
      <button id="uxDarkBtn" class="ux-icon-btn" type="button" title="切換深色／淺色護眼模式">${isDark ? "☀️" : "🌙"}</button>
      <button id="uxInstallBtn" class="ux-icon-btn ux-install-btn" type="button" ${isStandalone ? "hidden" : ""} title="安裝為離線 App">📲 安裝</button>
    `;
    toolbarActions.appendChild(group);

    // Clean 2-Tier Desktop Toolbar Organizer (zero-FOUC pre-rendered aware)
    const toolbarInnerEl = document.querySelector(".app-toolbar .toolbar-inner");
    const rowTopEl = toolbarInnerEl?.querySelector(".toolbar-row-top");
    const pageNavEl = rowTopEl?.querySelector(".page-nav-group");
    if (toolbarInnerEl && rowTopEl && pageNavEl) {
      toolbarInnerEl.classList.add("is-two-tier");
      rowTopEl.classList.add("toolbar-nav-row");
      pageNavEl.classList.add("nav-links-group");
      rowTopEl.appendChild(group);

      const existingSubRow = toolbarInnerEl.querySelector(".toolbar-sub-row");
      if (existingSubRow) {
        if (toolbarActions.children.length === 0) {
          toolbarActions.remove();
          if (existingSubRow.children.length === 0) existingSubRow.remove();
        }
      } else {
        const filterRowEl = toolbarInnerEl.querySelector(".species-filter-row");
        const hasPageActions = toolbarActions.children.length > 0;
        if (filterRowEl || hasPageActions) {
          const subRow = document.createElement("div");
          subRow.className = "toolbar-sub-row";
          if (filterRowEl) subRow.appendChild(filterRowEl);
          if (hasPageActions) subRow.appendChild(toolbarActions);
          else toolbarActions.remove();
          toolbarInnerEl.appendChild(subRow);
        } else {
          toolbarActions.remove();
        }
      }
    }

    installBtnEl = document.getElementById("uxInstallBtn");

      const darkBtn = document.getElementById("uxDarkBtn");
      darkBtn.addEventListener("click", () => {
        isDark = !isDark;
        document.documentElement.classList.toggle("dark-mode", isDark);
        darkBtn.textContent = isDark ? "☀️" : "🌙";
        const mDark = document.getElementById("mobileDarkBtn");
        if (mDark) mDark.textContent = isDark ? "☀️" : "🌙";
        try {
          localStorage.setItem(DARK_KEY, isDark ? "1" : "0");
        } catch {}
      });

    const fontBtn = document.getElementById("uxFontBtn");
    fontBtn.addEventListener("click", () => {
      isLargeFont = !isLargeFont;
      document.documentElement.classList.toggle("font-scale-lg", isLargeFont);
      fontBtn.textContent = isLargeFont ? "A-" : "A+";
      try {
        localStorage.setItem(FONT_KEY, isLargeFont ? "lg" : "md");
      } catch {}
      window.dispatchEvent(new Event("resize"));
    });

    document.getElementById("uxSearchBtn").addEventListener("click", openCmdk);

    installBtnEl.addEventListener("click", async () => {
      if (deferredInstallPrompt) {
        try {
          await deferredInstallPrompt.prompt();
          const choice = await deferredInstallPrompt.userChoice;
          if (choice && choice.outcome === "accepted") installBtnEl.hidden = true;
          deferredInstallPrompt = null;
          return;
        } catch {}
      }
      alert("📱 安裝離線 App 方式：\n點選瀏覽器選單（⋮ 或分享鈕），選擇「安裝應用程式」或「加入主畫面」，斷網也能在看診途中查閱全部圖卡！");
    });
  }

  // Dynamic Collapsible Mobile Toolbar (auto-shrinks on phone screens & auto-collapses on scroll)
  const navToolbar = document.querySelector(".app-toolbar");
  if (navToolbar && !navToolbar.querySelector(".mobile-bar-header")) {
    const activePageEl = navToolbar.querySelector(".nav-link-btn.active-page");
    const pageTitle = activePageEl ? activePageEl.textContent.trim() : "🐾 寵物照護圖鑑";
    const activeSpeciesEl = navToolbar.querySelector(".level-tab.active");
    const initSpecies = activeSpeciesEl ? activeSpeciesEl.textContent.trim() : "";

    const mHeader = document.createElement("div");
    mHeader.className = "mobile-bar-header";
    mHeader.innerHTML = `
      <div class="mobile-bar-status">
        <span class="mobile-bar-page">${pageTitle}</span>
        ${initSpecies ? `<span id="mobileSpeciesBadge" class="mobile-bar-species">${initSpecies}</span>` : ""}
      </div>
      <div class="mobile-bar-controls">
        <button id="mobileDarkBtn" class="mobile-mini-btn" type="button" title="深色模式">${isDark ? "☀️" : "🌙"}</button>
        <button id="mobileMenuToggle" class="mobile-mini-btn" type="button" aria-expanded="false">☰ 選單 / 寵物</button>
      </div>
    `;
    navToolbar.insertBefore(mHeader, navToolbar.firstChild);

    // Start collapsed on mobile so >90% of screen is immediately readable
    navToolbar.classList.add("mobile-collapsed");

    const toggleBtn = document.getElementById("mobileMenuToggle");
    const speciesBadge = document.getElementById("mobileSpeciesBadge");
    const mDarkBtn = document.getElementById("mobileDarkBtn");

    function setMobileExpanded(expanded) {
      navToolbar.classList.toggle("mobile-collapsed", !expanded);
      toggleBtn.classList.toggle("active", expanded);
      toggleBtn.setAttribute("aria-expanded", expanded ? "true" : "false");
      toggleBtn.textContent = expanded ? "✕ 收合選單" : "☰ 選單 / 寵物";
    }

    toggleBtn.addEventListener("click", () => {
      const isCollapsed = navToolbar.classList.contains("mobile-collapsed");
      setMobileExpanded(isCollapsed);
    });

    if (mDarkBtn) {
      mDarkBtn.addEventListener("click", () => {
        const dBtn = document.getElementById("uxDarkBtn");
        if (dBtn) {
          dBtn.click();
        } else {
          isDark = !isDark;
          document.documentElement.classList.toggle("dark-mode", isDark);
          mDarkBtn.textContent = isDark ? "☀️" : "🌙";
          try { localStorage.setItem(DARK_KEY, isDark ? "1" : "0"); } catch {}
        }
      });
    }

    // Update species badge & auto-collapse menu after picking a species on mobile
    navToolbar.querySelectorAll(".level-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        if (speciesBadge) speciesBadge.textContent = tab.textContent.trim();
        if (window.innerWidth <= 760) {
          setTimeout(() => setMobileExpanded(false), 120);
        }
      });
    });

    // Auto-collapse expanded menu when user scrolls down to read
    let lastScrollY = window.scrollY || 0;
    window.addEventListener(
      "scroll",
      () => {
        const y = window.scrollY || 0;
        navToolbar.classList.toggle("mobile-scrolled", y > 12);
        if (window.innerWidth <= 760 && y > lastScrollY + 45 && !navToolbar.classList.contains("mobile-collapsed")) {
          // Do not auto-collapse while user is typing in search input
          const activeTag = document.activeElement ? document.activeElement.tagName : "";
          if (activeTag !== "INPUT") {
            setMobileExpanded(false);
          }
        }
        lastScrollY = y;
      },
      { passive: true }
    );
  }

  // Global Command Palette (Ctrl+K)
  let indexBuilt = false;
  let searchItems = [];
  let activeFilter = "ALL";
  let activeIdx = 0;

  function loadScriptOnce(src) {
    return new Promise((resolve) => {
      if (document.querySelector(`script[src^="${src}"]`)) {
        resolve();
        return;
      }
      const s = document.createElement("script");
      s.src = `${src}?v=20261219-10`;
      s.onload = resolve;
      s.onerror = resolve;
      document.head.appendChild(s);
    });
  }

  async function ensureAllDataLoaded() {
    if (indexBuilt) return;
    await Promise.all([
      window.CARE_CARDS ? Promise.resolve() : loadScriptOnce("data/care_cards.js"),
      window.BEHAVIOR_CARDS ? Promise.resolve() : loadScriptOnce("data/behavior_cards.js"),
      window.HEALTH_CARDS ? Promise.resolve() : loadScriptOnce("data/health_cards.js"),
      window.SCENARIO_CARDS ? Promise.resolve() : loadScriptOnce("data/scenarios_data.js")
    ]);

    searchItems = [];
    (window.CARE_CARDS || []).forEach((c) => {
      searchItems.push({
        type: "care",
        badge: `🏠 照護 · ${c.species}`,
        title: `[${c.id}] ${c.title}`,
        sub: c.core,
        url: `index.html#${c.species}/${c.id}`,
        haystack: `${c.id} ${c.species} ${c.title} ${c.core} ${c.memory || ""}`.toLowerCase()
      });
    });
    (window.BEHAVIOR_CARDS || []).forEach((c) => {
      searchItems.push({
        type: "behavior",
        badge: `🐾 行為 · ${c.species}`,
        title: `[${c.id}] ${c.title}`,
        sub: c.core,
        url: `behavior.html#${c.species}/${c.id}`,
        haystack: `${c.id} ${c.species} ${c.title} ${c.core} ${c.memory || ""}`.toLowerCase()
      });
    });
    (window.HEALTH_CARDS || []).forEach((c) => {
      searchItems.push({
        type: "health",
        badge: `🩺 疾病中毒 · ${c.species}`,
        title: `[${c.id}] ${c.title}`,
        sub: c.core,
        url: `health.html#${c.species}/${c.id}`,
        haystack: `${c.id} ${c.species} ${c.title} ${c.core} ${c.memory || ""}`.toLowerCase()
      });
    });
    (window.SCENARIO_CARDS || []).forEach((s) => {
      searchItems.push({
        type: "scenario",
        badge: `🚨 突發情境 · ${s.species}`,
        title: s.title,
        sub: s.verdict,
        url: `scenarios.html#${s.id}`,
        haystack: `${s.id} ${s.species} ${s.badge} ${s.title} ${s.verdict} ${s.summary}`.toLowerCase()
      });
    });
    indexBuilt = true;
  }

  let backdropEl = null;
  let inputEl = null;
  let listEl = null;

  function ensureModal() {
    if (backdropEl) return;
    backdropEl = document.createElement("div");
    backdropEl.className = "cmdk-backdrop";
    backdropEl.innerHTML = `
      <div class="cmdk-dialog" role="dialog" aria-modal="true" aria-label="全站搜尋">
        <div class="cmdk-head">
          <input id="cmdkInput" class="cmdk-input" type="search" placeholder="搜尋物種、症狀、毒物、行為（如：百合、磨牙、腎臟、高齡）..." />
          <button id="cmdkClose" class="cmdk-close" type="button">Esc</button>
        </div>
        <div class="cmdk-filters">
          <button class="cmdk-filter active" data-filter="ALL" type="button">全部</button>
          <button class="cmdk-filter" data-filter="care" type="button">🏠 照護與高齡</button>
          <button class="cmdk-filter" data-filter="behavior" type="button">🐾 行為解讀</button>
          <button class="cmdk-filter" data-filter="health" type="button">🩺 疾病與中毒</button>
          <button class="cmdk-filter" data-filter="scenario" type="button">🚨 突發情境</button>
        </div>
        <div id="cmdkList" class="cmdk-list"></div>
      </div>
    `;
    document.body.appendChild(backdropEl);
    inputEl = backdropEl.querySelector("#cmdkInput");
    listEl = backdropEl.querySelector("#cmdkList");

    backdropEl.addEventListener("click", (e) => {
      if (e.target === backdropEl) closeCmdk();
    });
    backdropEl.querySelector("#cmdkClose").addEventListener("click", closeCmdk);
    backdropEl.querySelectorAll(".cmdk-filter").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        activeIdx = 0;
        backdropEl.querySelectorAll(".cmdk-filter").forEach((b) => b.classList.toggle("active", b === btn));
        renderResults();
      });
    });
    inputEl.addEventListener("input", () => {
      activeIdx = 0;
      renderResults();
    });
    inputEl.addEventListener("keydown", (e) => {
      const items = listEl.querySelectorAll(".cmdk-item");
      if (e.key === "Escape") {
        closeCmdk();
      } else if (e.key === "ArrowDown" && items.length) {
        e.preventDefault();
        activeIdx = (activeIdx + 1) % items.length;
        updateActive(items);
      } else if (e.key === "ArrowUp" && items.length) {
        e.preventDefault();
        activeIdx = (activeIdx - 1 + items.length) % items.length;
        updateActive(items);
      } else if (e.key === "Enter" && items[activeIdx]) {
        e.preventDefault();
        window.location.href = items[activeIdx].dataset.url;
        closeCmdk();
      }
    });
  }

  function updateActive(items) {
    items.forEach((el, idx) => {
      el.classList.toggle("active", idx === activeIdx);
      if (idx === activeIdx) el.scrollIntoView({ block: "nearest" });
    });
  }

  function renderResults() {
    const q = (inputEl.value || "").trim().toLowerCase();
    const matched = searchItems
      .filter((it) => (activeFilter === "ALL" || it.type === activeFilter) && (!q || it.haystack.includes(q)))
      .slice(0, 30);

    if (!matched.length) {
      listEl.innerHTML = `<div class="cmdk-empty">找不到符合「${q}」的卡片</div>`;
      return;
    }

    listEl.innerHTML = matched
      .map(
        (it, idx) => `
        <a class="cmdk-item ${idx === activeIdx ? "active" : ""}" href="${it.url}" data-url="${it.url}">
          <div class="cmdk-item-top">
            <span class="cmdk-badge">${it.badge}</span>
            <span class="cmdk-title">${it.title}</span>
          </div>
          <div class="cmdk-sub">${it.sub}</div>
        </a>
      `
      )
      .join("");
  }

  async function openCmdk() {
    ensureModal();
    backdropEl.classList.add("open");
    inputEl.value = "";
    activeIdx = 0;
    listEl.innerHTML = `<div class="cmdk-empty">載入全站索引中...</div>`;
    inputEl.focus();
    await ensureAllDataLoaded();
    renderResults();
  }

  function closeCmdk() {
    if (backdropEl) backdropEl.classList.remove("open");
  }

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openCmdk();
    } else if (e.key === "Escape" && backdropEl && backdropEl.classList.contains("open")) {
      closeCmdk();
    }
  });
})();
