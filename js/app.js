/* ==========================================================================
   Ran Classic (Maxion Tech) — Shared UI, Modals, i18n, and Page Logic
   ========================================================================== */

(function () {
  const DATA = window.RAN_DATA;
  let currentLang = localStorage.getItem("ran_lang") || "en";

  // ------------------------------------------------------------------------
  // Toast Notification
  // ------------------------------------------------------------------------
  function ensureToast() {
    let el = document.getElementById("ran-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "ran-toast";
      el.className = "toast";
      document.body.appendChild(el);
    }
    return el;
  }

  window.showToast = function (msg) {
    const el = ensureToast();
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
  };

  // ------------------------------------------------------------------------
  // Shared Navbar & Footer Injection
  // ------------------------------------------------------------------------
  function getActivePage() {
    const path = window.location.pathname.split("/").pop() || "index.html";
    return path.toLowerCase();
  }

  function renderNavbar() {
    const mount = document.getElementById("navbar-mount");
    if (!mount) return;
    const active = getActivePage();
    const linkClass = (page) => (active === page ? "active" : "");

    mount.innerHTML = `
      <header class="navbar">
        <div class="container navbar-inner">
          <a href="index.html" class="nav-logo" aria-label="Ran Classic Home">
            <div class="nav-logo-mark">RA<span>N</span></div>
          </a>

          <ul class="nav-links" id="nav-links">
            <li><a href="index.html" class="${linkClass("index.html")}" data-i18n="nav_main">Main page</a></li>
            <li><a href="guide.html" class="${linkClass("guide.html") || linkClass("guide-detail.html") ? "active" : ""}" data-i18n="nav_guide">Guide</a></li>
            <li><a href="rules.html" class="${linkClass("rules.html")}" data-i18n="nav_rule">Rule</a></li>
            <li><a href="ranking.html" class="${linkClass("ranking.html")}" data-i18n="nav_ranking">Ranking</a></li>
            <li><a href="about.html" class="${linkClass("about.html")}" data-i18n="nav_about">About</a></li>
            <li><a href="news.html" class="${linkClass("news.html")}" data-i18n="nav_news">News</a></li>
            <li><a href="topup.html" class="${linkClass("topup.html")}" data-i18n="nav_topup">Topup</a></li>
            <li><a href="redeem.html" class="${linkClass("redeem.html")}" data-i18n="nav_redeem">Redeem</a></li>
          </ul>

          <div class="nav-actions">
            <div class="lang-toggle" role="group" aria-label="Language">
              <button type="button" data-lang="en" class="${currentLang === "en" ? "active" : ""}">EN</button>
              <button type="button" data-lang="th" class="${currentLang === "th" ? "active" : ""}">TH</button>
            </div>
            <span id="nav-account-slot"></span>
            <button type="button" class="btn-nav-light" onclick="openDownloadModal()" data-i18n="btn_download">Download</button>
            <button type="button" class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Menu">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
      </header>
    `;

    document.getElementById("mobile-menu-btn")?.addEventListener("click", () => {
      document.getElementById("nav-links")?.classList.toggle("open");
    });

    mount.querySelectorAll(".lang-toggle button").forEach((btn) => {
      btn.addEventListener("click", () => {
        setLanguage(btn.dataset.lang);
      });
    });
  }

  function renderCommunityAndFooter() {
    const commMount = document.getElementById("community-mount");
    if (commMount) {
      commMount.innerHTML = `
        <section class="community-banner">
          <div class="container community-inner">
            <div class="community-text">
              <div class="eyebrow" data-i18n="community_eyebrow">Join our Community</div>
              <h3 data-i18n="community_title">Ran Classic Community</h3>
              <p data-i18n="community_sub">เข้าร่วมกับเรา เพื่อรับข่าวสารและสังคมใหม่ๆ</p>
            </div>
            <div class="community-btns">
              <a href="https://discord.com" target="_blank" rel="noopener" class="btn-discord">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/></svg>
                Discord
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener" class="btn-facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                Facebook
              </a>
            </div>
          </div>
        </section>
      `;
    }

    const footerMount = document.getElementById("footer-mount");
    if (footerMount) {
      footerMount.innerHTML = `
        <footer class="site-footer">
          <div class="container footer-grid">
            <div class="footer-col">
              <h4 data-i18n="footer_support">Support</h4>
              <p data-i18n="footer_support_desc">Maxion Tech Customer Care — 24/7 Ticket & Discord Support for Ran Classic (PC, Android, iOS).</p>
            </div>
            <div class="footer-col">
              <h4 data-i18n="footer_help">ช่วยเหลือ</h4>
              <ul class="footer-links">
                <li><a href="guide.html" data-i18n="footer_guide">คู่มือเกม</a></li>
                <li><button type="button" onclick="openDownloadModal()" data-i18n="footer_download">ดาวน์โหลดเกม</button></li>
                <li><a href="about.html" data-i18n="footer_about">เกี่ยวกับเกม</a></li>
                <li><button type="button" onclick="openSupportModal()" data-i18n="footer_help_link">ช่วยเหลือ</button></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4 data-i18n="footer_info">ข้อมูลเกม</h4>
              <ul class="footer-links">
                <li><a href="about.html" data-i18n="footer_server_info">ข้อมูลเซิร์ฟเวอร์</a></li>
                <li><a href="guide.html#classes" data-i18n="footer_class_info">ข้อมูลคลาส</a></li>
                <li><a href="ranking.html" data-i18n="footer_leaderboard">ตารางคะแนน</a></li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <div class="footer-crimson-accent"></div>
            <div class="container footer-bottom-inner">
              <div class="footer-policies">
                <button type="button" onclick="openPolicyModal('Privacy Policy')">Privacy Policy</button>
                <span>|</span>
                <button type="button" onclick="openPolicyModal('Terms and Conditions')">Terms and Conditions</button>
                <span>|</span>
                <button type="button" onclick="openPolicyModal('Cookie Policy')">Cookie Policy</button>
              </div>
              <button type="button" class="btn-support-pill" onclick="openSupportModal()" data-i18n="support_btn">SUPPORT</button>
            </div>
          </div>
        </footer>
      `;
    }
  }

  // ------------------------------------------------------------------------
  // Bilingual i18n
  // ------------------------------------------------------------------------
  window.setLanguage = function (lang) {
    currentLang = lang;
    localStorage.setItem("ran_lang", lang);
    const dict = DATA.i18n[lang] || DATA.i18n.en;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll(".lang-toggle button").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === lang);
    });
    document.dispatchEvent(new CustomEvent("ran:langchange", { detail: { lang } }));
  };

  // ------------------------------------------------------------------------
  // Shared Modal System (Download / Support / Policy)
  // ------------------------------------------------------------------------
  function ensureModalRoot() {
    let root = document.getElementById("ran-modal-backdrop");
    if (!root) {
      root = document.createElement("div");
      root.id = "ran-modal-backdrop";
      root.className = "modal-backdrop";
      root.innerHTML = `
        <div class="modal-box" role="dialog" aria-modal="true">
          <button type="button" class="modal-close" aria-label="Close">✕</button>
          <div id="ran-modal-body"></div>
        </div>
      `;
      document.body.appendChild(root);
      root.addEventListener("click", (e) => {
        if (e.target === root || e.target.closest(".modal-close")) {
          closeModal();
        }
      });
    }
    return root;
  }

  window.openModal = function (html) {
    const root = ensureModalRoot();
    document.getElementById("ran-modal-body").innerHTML = html;
    root.classList.add("open");
  };

  window.closeModal = function () {
    document.getElementById("ran-modal-backdrop")?.classList.remove("open");
  };

  window.openDownloadModal = function () {
    openModal(`
      <h2 class="font-display" style="font-size:1.6rem;margin-bottom:6px;">Download Ran Classic</h2>
      <p style="color:var(--text-secondary);font-size:0.86rem;margin-bottom:18px;">
        Unreal Engine 5.8 Client • Cross-Play PC, Android & iOS (OBT: Mid-March 2027)
      </p>
      <div style="display:flex;flex-direction:column;gap:12px;">
        <div style="background:var(--bg-card);border:1px solid var(--border-crimson);border-radius:10px;padding:14px;display:flex;justify-content:space-between;align-items:center;">
          <div>
            <strong>Windows PC (Full Client)</strong>
            <div style="font-size:0.78rem;color:var(--text-secondary);">DirectX 12 • 1920x1080 / 2K Borderless • 2-Client HWID</div>
          </div>
          <button class="btn-nav-crimson" onclick="showToast('กำลังเริ่มดาวน์โหลด RanClassic_Setup_v1.0.exe (Mock)')">Download .EXE</button>
        </div>
        <div style="background:var(--bg-card);border:1px solid var(--border-card);border-radius:10px;padding:14px;display:flex;justify-content:space-between;align-items:center;">
          <div>
            <strong>Android (Google Play / APK)</strong>
            <div style="font-size:0.78rem;color:var(--text-secondary);">Android 11+ • Snapdragon 778G or higher recommended</div>
          </div>
          <button class="btn-nav-light" onclick="showToast('ลิงก์ Google Play Store จะเปิดให้ Pre-Download มี.ค. 2027')">Pre-Download</button>
        </div>
        <div style="background:var(--bg-card);border:1px solid var(--border-card);border-radius:10px;padding:14px;display:flex;justify-content:space-between;align-items:center;">
          <div>
            <strong>iOS (App Store / TestFlight)</strong>
            <div style="font-size:0.78rem;color:var(--text-secondary);">iOS 15+ • iPhone 12 / iPad Air M1 or higher</div>
          </div>
          <button class="btn-nav-light" onclick="showToast('ลิงก์ App Store จะเปิดให้ Pre-Download มี.ค. 2027')">Pre-Download</button>
        </div>
      </div>
    `);
  };

  window.openSupportModal = function () {
    openModal(`
      <h2 class="font-display" style="font-size:1.5rem;margin-bottom:6px;">Maxion Tech Support</h2>
      <p style="color:var(--text-secondary);font-size:0.84rem;margin-bottom:14px;">
        SLA ตอบกลับ P1 (ปัญหาเติมเงิน / ช่องโหว่) &lt; 15 นาที | P2 (แจ้งโปร / กิลด์วอร์) &lt; 1 ชม.
      </p>
      <form onsubmit="event.preventDefault(); showToast('ส่ง Ticket เรียบร้อยแล้ว! ทีมงานจะติดต่อกลับทาง Email/Discord'); closeModal();" style="display:flex;flex-direction:column;gap:12px;">
        <input class="crimson-input" type="text" placeholder="Character Name / Account ID" required />
        <input class="crimson-input" type="email" placeholder="Contact Email" required />
        <textarea class="crimson-input" rows="3" style="border-radius:14px;" placeholder="รายละเอียดปัญหาที่พบ..." required></textarea>
        <button type="submit" class="btn-nav-crimson" style="padding:12px;border-radius:999px;">Submit Support Ticket</button>
      </form>
    `);
  };

  window.openPolicyModal = function (title) {
    openModal(`
      <h2 class="font-display" style="font-size:1.45rem;margin-bottom:10px;">${title}</h2>
      <p style="color:var(--text-secondary);font-size:0.86rem;line-height:1.7;">
        เอกสาร <strong>${title}</strong> สำหรับผู้เล่น Ran Classic (Maxion Tech):<br><br>
        1. ข้อมูลบัญชี HWID และประวัติการเล่นถูกจัดเก็บเพื่อใช้ป้องกันโปรแกรมโกง (Anti-Cheat) และบังคับใช้กฎจำกัดสูงสุด 2 จอต่อ 1 เครื่อง PC เท่านั้น<br>
        2. การซื้อขายนอกระบบ (Off-Platform RMT) ไม่อยู่ในความคุ้มครองของทีมงาน Maxion Tech แนะนำให้ใช้ระบบ Maxion Marketplace เสมอ<br>
        3. ทีมงาน GM ปฏิบัติการภายใต้กฎ Zero GM Spawn ไม่มีสิทธิ์เสกไอเทมหรือเงิน M บนเซิร์ฟเวอร์จริง
      </p>
    `);
  };

  // ------------------------------------------------------------------------
  // Shared Podium Renderer
  // ------------------------------------------------------------------------
  window.renderPodium = function (containerId, typeKey) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const list = DATA.rankings[typeKey] || DATA.rankings.type1;
    const top3 = [list[1], list[0], list[2]]; // 2nd, 1st, 3rd visual order
    const ranks = [2, 1, 3];
    const crownColors = { 1: "var(--gold)", 2: "var(--silver)", 3: "var(--bronze)" };

    el.innerHTML = top3
      .map((item, idx) => {
        const r = ranks[idx];
        const initials = item.name.slice(0, 2).toUpperCase();
        return `
          <div class="podium-item rank-${r}">
            <div class="podium-name">${item.name}</div>
            <div class="podium-avatar-wrap">
              ${initials}
              <div class="podium-crown" style="color:${crownColors[r]};">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1v-1h14v1z"/></svg>
              </div>
            </div>
            <div class="podium-point">${item.point}</div>
            <div class="podium-bar"></div>
          </div>
        `;
      })
      .join("");
  };

  // ------------------------------------------------------------------------
  // Mock Account State & CP Balance (localStorage)
  // ------------------------------------------------------------------------
  window.getRanAccount = function () {
    try {
      return JSON.parse(localStorage.getItem("ran_account") || "null");
    } catch {
      return null;
    }
  };

  window.saveRanAccount = function (acc) {
    if (acc) localStorage.setItem("ran_account", JSON.stringify(acc));
    else localStorage.removeItem("ran_account");
    renderAccountSlot();
  };

  window.loginRanAccount = function (email, campus, bonusCp) {
    const existing = getRanAccount();
    const acc = existing && existing.email === email
      ? existing
      : { email, campus: campus || "Sacred Gate", cp: bonusCp || 500, items: [] };
    saveRanAccount(acc);
    return acc;
  };

  window.addRanCP = function (amount, itemLabel) {
    let acc = getRanAccount();
    if (!acc) acc = { email: "player@ranclassic.gg", campus: "Sacred Gate", cp: 0, items: [] };
    acc.cp = (acc.cp || 0) + amount;
    if (itemLabel) acc.items.push(itemLabel);
    saveRanAccount(acc);
  };

  window.spendRanCP = function (cost, itemLabel) {
    let acc = getRanAccount();
    if (!acc) {
      showToast("กรุณาลงทะเบียน / Login ก่อนซื้อไอเทม");
      return false;
    }
    if ((acc.cp || 0) < cost) {
      showToast(`CP ไม่เพียงพอ (มี ${acc.cp.toLocaleString()} CP, ต้องการ ${cost.toLocaleString()} CP)`);
      return false;
    }
    acc.cp -= cost;
    acc.items.push(itemLabel);
    saveRanAccount(acc);
    return true;
  };

  function renderAccountSlot() {
    const slot = document.getElementById("nav-account-slot");
    if (!slot) return;
    const acc = getRanAccount();
    if (!acc) {
      slot.innerHTML = `<a href="pre-register.html" class="btn-nav-light" data-i18n="btn_preregister">Pre-register</a>`;
    } else {
      const shortName = acc.email.split("@")[0].slice(0, 12);
      slot.innerHTML = `
        <button type="button" class="account-pill" onclick="openAccountModal()">
          <span>${shortName}</span>
          <span class="cp-val">${(acc.cp || 0).toLocaleString()} CP</span>
        </button>
      `;
    }
  }

  window.openAccountModal = function () {
    const acc = getRanAccount();
    if (!acc) return;
    const itemsHtml = acc.items && acc.items.length
      ? `<ul style="list-style:none;display:flex;flex-direction:column;gap:6px;font-size:0.84rem;color:var(--text-secondary);">${acc.items.map((x) => `<li>• ${x}</li>`).join("")}</ul>`
      : `<p style="font-size:0.84rem;color:var(--text-muted);">ยังไม่มีไอเทมในคลัง</p>`;
    openModal(`
      <span class="event-tag">${acc.campus}</span>
      <h2 class="font-display" style="font-size:1.5rem;margin-bottom:4px;">${acc.email}</h2>
      <div style="color:var(--gold);font-weight:700;font-size:1.1rem;margin-bottom:16px;">Balance: ${(acc.cp || 0).toLocaleString()} CP</div>
      <h4 style="font-size:0.9rem;margin-bottom:8px;">Web Inventory / Orders</h4>
      <div style="background:var(--bg-card);border:1px solid var(--border-subtle);border-radius:8px;padding:12px;margin-bottom:18px;max-height:160px;overflow-y:auto;">
        ${itemsHtml}
      </div>
      <div style="display:flex;gap:10px;justify-content:flex-end;">
        <a href="topup.html" class="btn-nav-crimson">Top Up CP</a>
        <button type="button" class="btn-nav-light" onclick="saveRanAccount(null); closeModal(); showToast('ออกจากระบบแล้ว');">Logout</button>
      </div>
    `);
  };

  // ------------------------------------------------------------------------
  // Custom SVG Item Icons (Shop & Topup)
  // ------------------------------------------------------------------------
  window.getItemIconSvg = function (id) {
    const map = {
      "pack-1": `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#ff6b6b" stroke-width="1.6"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`,
      "pack-2": `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#f5b942" stroke-width="1.6"><path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/></svg>`,
      "pack-3": `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#ff4d4d" stroke-width="1.6"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
      "pack-4": `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#f5b942" stroke-width="1.6"><path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5z"/><path d="M5 19h14"/></svg>`,
      "ref-01": `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#ff6b6b" stroke-width="1.6"><circle cx="12" cy="14" r="6"/><path d="M12 8V3"/><path d="M9 3h6"/></svg>`,
      "ref-04": `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" stroke-width="1.6"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 9h6v6H9z"/></svg>`,
      "cnv-02": `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/></svg>`,
      "pet-01": `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#f5b942" stroke-width="1.6"><path d="M12 21c4.5 0 7-3 7-7 0-2-1-4-3-5l1-5-4 2h-2L7 4l1 5c-2 1-3 3-3 5 0 4 2.5 7 7 7z"/></svg>`,
      "cp-100": `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#f5b942" stroke-width="1.6"><circle cx="12" cy="12" r="8"/><path d="M12 8v8M9 12h6"/></svg>`,
      "cp-1500": `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#f5b942" stroke-width="1.6"><circle cx="9" cy="14" r="6"/><circle cx="15" cy="10" r="6"/></svg>`,
      "cp-4500": `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#ff6b6b" stroke-width="1.6"><polygon points="12 2 22 9 18 21 6 21 2 9 12 2"/></svg>`,
      "cp-10000": `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#f5b942" stroke-width="1.6"><path d="M6 3h12l4 6-10 12L2 9z"/></svg>`,
      "pass-vip": `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#f5b942" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 10l2.5 4L12 10l2.5 4L17 10"/></svg>`,
      "pass-bp": `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#ff4d4d" stroke-width="1.6"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>`,
      "pass-gacha": `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#c084fc" stroke-width="1.6"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13"/><path d="M3 12h18"/><path d="M12 8c-2-3-5-3-5 0s3 0 5 0 5 3 5 0-3-3-5 0z"/></svg>`,
      "pass-war": `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#ff4d4d" stroke-width="1.6"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/></svg>`
    };
    return map[id] || `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#ff6b6b" stroke-width="1.6"><circle cx="12" cy="12" r="9"/></svg>`;
  };

  // ------------------------------------------------------------------------
  // Live Countdown Helper
  // ------------------------------------------------------------------------
  window.initCountdown = function (containerId, targetIso, labelText) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const targetMs = new Date(targetIso).getTime();

    function tick() {
      const diff = Math.max(0, targetMs - Date.now());
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      el.innerHTML = `
        <div class="countdown-box">
          <div class="countdown-label">${labelText}</div>
          <div class="countdown-digits">
            <div class="cd-unit"><strong>${String(d).padStart(2, "0")}</strong><span>Days</span></div>
            <div class="cd-unit"><strong>${String(h).padStart(2, "0")}</strong><span>Hrs</span></div>
            <div class="cd-unit"><strong>${String(m).padStart(2, "0")}</strong><span>Min</span></div>
            <div class="cd-unit"><strong>${String(s).padStart(2, "0")}</strong><span>Sec</span></div>
          </div>
        </div>
      `;
    }
    tick();
    setInterval(tick, 1000);
  };

  // ------------------------------------------------------------------------
  // Init on DOM Ready
  // ------------------------------------------------------------------------
  document.addEventListener("DOMContentLoaded", () => {
    renderNavbar();
    renderAccountSlot();
    renderCommunityAndFooter();
    setLanguage(currentLang);
  });
})();
