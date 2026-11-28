/* 공통: 아이콘 · 헤더 · 모바일 메뉴 · 언어 전환 · 마그네틱 버튼 · 페이지 전환 · 등장 애니메이션 */
(function () {
  const { L, t, setLang, applyStatic } = window.I18N;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- Icons ---------- */
  const svg = (paths) =>
    `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

  const ICONS = {
    github:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>',
    mail: svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
    search: svg('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
    graph: svg('<circle cx="5" cy="6" r="2.5"/><circle cx="19" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M7 7.5 10.5 16M17 7.5 13.5 16M7.5 6h9"/>'),
    check: svg('<path d="M9 12l2 2 4-4"/><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/>'),
    arrowRight: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    arrowLeft: svg('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
    arrowDownRight: svg('<path d="M7 7l10 10M17 8v9H8"/>'),
    calendar: svg('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>'),
    users: svg('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5 6.5-5s5.7 1.5 6.5 5"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.3 0 4 1.3 4.5 4"/>'),
    user: svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>'),
    layers: svg('<path d="m12 3 9 5-9 5-9-5 9-5z"/><path d="m3 13 9 5 9-5"/>'),
    globe:
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><ellipse class="globe-spin" cx="12" cy="12" rx="4.5" ry="9.5"/><path d="M2.5 12h19M4 7h16M4 17h16"/></svg>',
  };

  const escapeHtml = (value) =>
    String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  /** 기술 아이콘: Simple Icons CDN → 실패 시 약어 배지 */
  function skillIcon(item) {
    const mono = escapeHtml(item.mono || item.name.charAt(0));
    if (!item.icon) return `<span class="skill__mono">${mono}</span>`;
    return `<img class="skill__img" src="https://cdn.simpleicons.org/${item.icon}" alt="" loading="lazy"
      onerror="this.outerHTML='<span class=&quot;skill__mono&quot;>${mono}</span>'" />`;
  }

  function fillIcons(root = document) {
    root.querySelectorAll("[data-icon]").forEach((el) => {
      const icon = ICONS[el.dataset.icon];
      if (icon && !el.innerHTML.trim()) el.innerHTML = icon;
    });
  }

  /* ---------- 프로필 링크 · 이름 ---------- */
  function applyProfile(root = document) {
    const P = window.PROFILE;
    const links = { github: P.github, email: `mailto:${P.email}`, source: P.source };
    root.querySelectorAll("[data-link]").forEach((a) => (a.href = links[a.dataset.link] || "#"));
    root.querySelectorAll("[data-text]").forEach((el) => {
      el.textContent = el.dataset.text === "email" ? P.email : P.github.replace("https://", "");
    });
    root.querySelectorAll("[data-name]").forEach((el) => (el.textContent = L(P.name)));
    root.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
  }

  function startClock() {
    const els = document.querySelectorAll("[data-clock]");
    if (!els.length) return;
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Seoul", hour: "2-digit", minute: "2-digit" });
    const tick = () => els.forEach((el) => (el.textContent = `${fmt.format(new Date())} KST`));
    tick();
    setInterval(tick, 30000);
  }

  /* ---------- Header ---------- */
  function initHeader() {
    const header = document.getElementById("header");
    const nav = document.getElementById("nav");
    const toggle = document.getElementById("navToggle");
    const hero = document.getElementById("home");

    const setOpen = (open) => {
      nav.classList.toggle("is-open", open);
      toggle.classList.toggle("is-open", open);
      header.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.dataset.i18nAria = open ? "menu.close" : "menu.open";
      toggle.setAttribute("aria-label", t(toggle.dataset.i18nAria));
      document.body.classList.toggle("nav-open", open);
    };
    toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => e.key === "Escape" && setOpen(false));
    window.addEventListener("resize", () => window.innerWidth > 860 && setOpen(false));

    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (hero) header.classList.toggle("is-solid", y > hero.offsetHeight - 80);
      const goingDown = y > lastY + 4;
      const goingUp = y < lastY - 4;
      if (y < 200 || goingUp) header.classList.remove("is-hidden");
      else if (goingDown && !nav.classList.contains("is-open")) header.classList.add("is-hidden");
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- 언어 전환 ---------- */
  function initLang() {
    document.querySelectorAll("[data-lang-btn]").forEach((btn) =>
      btn.addEventListener("click", () => setLang(btn.dataset.langBtn))
    );
    document.addEventListener("langchange", () => applyProfile());
  }

  /* ---------- 마그네틱 버튼 ---------- */
  function initMagnetic(root = document) {
    if (!finePointer || reduceMotion) return;
    root.querySelectorAll("[data-magnetic]:not([data-magnetic-ready])").forEach((el) => {
      el.dataset.magneticReady = "1";
      const strength = el.classList.contains("circle-btn") ? 0.4 : 0.25;
      const text = el.querySelector(".circle-btn__text");
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
        if (text) text.style.transform = `translate(${x * strength * 0.4}px, ${y * strength * 0.4}px)`;
      });
      el.addEventListener("mouseleave", () => {
        el.style.transform = "";
        if (text) text.style.transform = "";
      });
    });
  }

  /* ---------- 페이지 전환 (커튼) ---------- */
  function initTransitions() {
    const curtain = document.getElementById("curtain");
    const label = document.getElementById("curtainLabel");
    if (!curtain || reduceMotion) return;

    label.textContent = document.body.dataset.pageLabel || L(window.PROFILE.name);

    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[href]");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || !/^https?:|^file:/.test(url.protocol)) return;
      const samePage = url.pathname === location.pathname && url.search === location.search;
      if (samePage) return; // 같은 페이지의 #섹션 이동은 부드러운 스크롤로 처리
      e.preventDefault();
      label.textContent = a.dataset.transitionLabel || a.textContent.trim().split("\n")[0] || "";
      curtain.classList.remove("is-out");
      curtain.classList.add("is-in");
      setTimeout(() => (location.href = url.href), 620);
    });

    // 뒤로가기(bfcache) 복귀 시 커튼 정리
    window.addEventListener("pageshow", (e) => {
      if (e.persisted) curtain.classList.remove("is-in");
    });
  }

  /* ---------- 프리로더 (홈, 세션당 1회) ---------- */
  function runPreloader() {
    const root = document.documentElement;
    const el = document.getElementById("preloader");
    if (!el || !root.classList.contains("show-preloader")) return;
    const wordEl = document.getElementById("preloaderWord");
    const words = ["Hello", "안녕하세요", "Bonjour", "Hola", "Ciao", "こんにちは", "Hallo", "안녕하세요"];
    let i = 0;
    const next = () => {
      i += 1;
      if (i < words.length) {
        wordEl.textContent = words[i];
        setTimeout(next, i === words.length - 1 ? 420 : 140);
      } else {
        el.classList.add("is-done");
        root.classList.add("preloader-done");
        try {
          sessionStorage.setItem("intro-seen", "1");
        } catch (_) {}
        setTimeout(() => (el.hidden = true), 1000);
      }
    };
    setTimeout(next, 650);
  }

  /* ---------- 등장 애니메이션 ---------- */
  let io = null;
  function observeReveals(root = document) {
    const items = root.querySelectorAll(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window) || reduceMotion) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    if (!io) {
      io = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          }),
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
    }
    items.forEach((el) => io.observe(el));
  }

  window.UI = { ICONS, escapeHtml, skillIcon, fillIcons, observeReveals, initMagnetic, reduceMotion, finePointer };

  document.addEventListener("DOMContentLoaded", () => {
    applyStatic();
    applyProfile();
    fillIcons();
    initHeader();
    initLang();
    initMagnetic();
    initTransitions();
    runPreloader();
    startClock();
  });
})();
