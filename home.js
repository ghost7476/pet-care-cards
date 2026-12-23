// 首頁：今日精選照護卡、接著看／新手路線、14 大寵物速覽
(() => {
  const SPECIES = [
    { id: "DOG", icon: "🐶", label: "狗", count: 3, first: "DOG-C05" },
    { id: "CAT", icon: "🐱", label: "貓", count: 3, first: "CAT-C05" },
    { id: "RAB", icon: "🐰", label: "兔", count: 3, first: "RAB-C02" },
    { id: "HAM", icon: "🐹", label: "倉鼠", count: 2, first: "HAM-C01" },
    { id: "BRD", icon: "🦜", label: "鳥", count: 2, first: "BRD-C01" },
    { id: "TRT", icon: "🐢", label: "龜", count: 2, first: "TRT-C01" },
    { id: "GCK", icon: "🦎", label: "守宮", count: 2, first: "GCK-C01" },
    { id: "FSH", icon: "🐠", label: "魚", count: 2, first: "FSH-C01" },
    { id: "GNP", icon: "🦫", label: "天竺鼠", count: 2, first: "GNP-C01" },
    { id: "SGL", icon: "🐿️", label: "蜜袋鼯", count: 2, first: "SGL-C01" },
    { id: "HDG", icon: "🦔", label: "刺蝟", count: 2, first: "HDG-C01" },
    { id: "FRG", icon: "🐸", label: "角蛙", count: 2, first: "FRG-C01" },
    { id: "FRT", icon: "🦡", label: "雪貂", count: 2, first: "FRT-C01" },
    { id: "CHN", icon: "🐭", label: "龍貓", count: 2, first: "CHN-C01" }
  ];

  const SP_MAP = Object.fromEntries(SPECIES.map((s) => [s.id, s]));
  const $ = (id) => document.getElementById(id);

  function readJson(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || "{}") || {};
    } catch {
      return {};
    }
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stripMarks(str) {
    return String(str || "").replace(/\[\[|\]\]/g, "");
  }

  function todayKey() {
    const d = new Date();
    return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
  }

  function hashStr(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  const cards = window.CARE_CARDS || [];

  /* ---- 今日精選 ---- */
  function renderFeature(card, isToday) {
    const box = $("homeFeature");
    const sp = SP_MAP[card.species];
    box.className = `home-feature theme-${card.species}`;
    box.innerHTML = `
      <p class="home-meta"><b>${esc(sp ? `${sp.icon} ${sp.label}` : card.species)}</b>${isToday ? "今日精選" : "隨機一張"}・${esc(card.id)}</p>
      <h2>${esc(card.title)}</h2>
      ${card.stage ? `<p class="home-feature-sub">${esc(card.stage)}</p>` : ""}
      <p class="home-feature-core">${esc(stripMarks(card.core))}</p>
      <div class="home-actions">
        <a class="home-btn is-main" href="care.html#${card.species}/${card.id}">打開這張圖卡</a>
        <button class="home-btn" id="homeReroll" type="button">換一張看看</button>
      </div>`;
    $("homeReroll").addEventListener("click", () => {
      if (!cards.length) return;
      const next = cards[Math.floor(Math.random() * cards.length)];
      renderFeature(next, false);
      $("homeReroll").focus({ preventScroll: true });
    });
  }

  function initFeature() {
    if (!cards.length) {
      $("homeFeature").hidden = true;
      return;
    }
    const card = cards[hashStr("pet-daily-card-" + todayKey()) % cards.length];
    renderFeature(card, true);
  }

  /* ---- 接著看 ／ 快捷入口 ---- */
  function initNext() {
    const box = $("homeNext");
    const lastCare = readJson("pet_cards_state_care_v1");
    const lastBehavior = readJson("pet_cards_state_behavior_v1");
    const lastHealth = readJson("pet_cards_state_health_v1");
    const rows = [];

    if (lastCare.cardId) {
      const card = cards.find((c) => c.id === lastCare.cardId);
      if (card) {
        rows.push([`care.html#${card.species}/${card.id}`, card.title, `上次看到的照護圖卡・${card.id}`]);
      }
    }
    if (lastBehavior.cardId) {
      rows.push([`behavior.html#${lastBehavior.level || "ALL"}/${lastBehavior.cardId}`, `回到行為解讀（${lastBehavior.cardId}）`, "接續上次閱讀的行為與忍痛訊號"]);
    }
    if (lastHealth.cardId) {
      rows.push([`health.html#${lastHealth.level || "ALL"}/${lastHealth.cardId}`, `回到疾病與中毒（${lastHealth.cardId}）`, "接續上次閱讀的健康圖卡"]);
    }

    const isNew = rows.length === 0;
    if (isNew) {
      rows.push(
        ["reference.html#symptom", "寵物不舒服？先做症狀反查", "依紅黃綠燈分流，判斷是否需立即急診"],
        ["scenarios.html", "看突發情境拆解", "誤食、抽搐、中暑、拒食等 18 種緊急處理"],
        ["reference.html#soap", "看診前填 SOAP 病史卡", "整理症狀、呼吸次數與影片，讓獸醫更快判斷"]
      );
    }

    box.innerHTML = `
      <h2 id="homeNextTitle">${isNew ? "常用入口" : "接著看"}</h2>
      <${isNew ? "ol" : "ul"} class="home-steps${isNew ? " is-new" : ""}">
        ${rows.map(([href, title, sub]) => `<li><a href="${href}"><strong>${esc(title)}</strong><span>${esc(sub)}</span></a></li>`).join("")}
      </${isNew ? "ol" : "ul"}>`;
  }

  /* ---- 14 大寵物 ---- */
  function initGrid() {
    $("homeGrid").innerHTML = SPECIES.map((s) => `
      <li class="theme-${s.id}">
        <a href="care.html#${s.id}/${s.first}">
          <span class="home-species-icon" aria-hidden="true">${s.icon}</span>
          <div>
            <strong>${esc(s.label)}</strong>
            <span>照護 ${s.count} 張</span>
          </div>
        </a>
      </li>`).join("");
  }

  initGrid();
  initNext();
  initFeature();
})();
