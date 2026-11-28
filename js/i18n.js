/**
 * 한/영 전환
 * - 데이터 값은 { ko: "...", en: "..." } 형태 또는 공통 문자열
 * - 정적 HTML 텍스트는 data-i18n="키" 속성으로 번역
 * - 선택한 언어는 localStorage에 저장 (?lang=en 으로도 지정 가능)
 */
(function () {
  const STRINGS = {
    "hero.based": { ko: "활동 지역", en: "Based in" },
    "hero.location": { ko: "대한민국", en: "South Korea" },
    "hero.role1": { ko: "Backend Developer", en: "Backend Developer" },
    "hero.role2": { ko: "Java · Spring Boot", en: "Java · Spring Boot" },
    "hero.scroll": { ko: "스크롤", en: "Scroll" },

    "intro.cta": { ko: "프로젝트 보기", en: "View projects" },

    "about.title": { ko: "개발자로서의 강점", en: "Strengths as a developer" },
    "about.desc": {
      ko: "요청이 들어와 응답이 나가기까지, 전체 흐름을 먼저 확인합니다.",
      en: "From the moment a request arrives until its response leaves, I check the whole flow first.",
    },
    "exp.desc": {
      ko: "인턴십과 백엔드 교육 과정에서 쌓아 온 경험입니다.",
      en: "Experience built through an internship and a backend program.",
    },
    "skills.title": { ko: "기술 스택", en: "Tech stack" },
    "skills.desc": {
      ko: "팀 프로젝트와 교육 과정에서 직접 사용한 기술입니다.",
      en: "Technologies I have used hands-on in team projects and training.",
    },
    "projects.title": { ko: "팀 프로젝트", en: "Team projects" },
    "projects.desc": {
      ko: "카드를 클릭하면 문제 발생 → 원인 분석 → 해결 → 개선 결과를 자세히 볼 수 있습니다.",
      en: "Open a card to see the full story: problem → root cause → solution → result.",
    },
    "projects.key": { ko: "Key Problem", en: "Key Problem" },
    "projects.more": { ko: "자세히 보기", en: "View details" },
    "projects.view": { ko: "보기", en: "View" },
    "projects.team": { ko: "{n}명", en: "{n} members" },
    "exp.title": { ko: "경험", en: "Experience" },

    "contact.title1": { ko: "함께 일할", en: "Let's work" },
    "contact.title2": { ko: "기회를 기다립니다", en: "together" },
    "contact.desc": { ko: "편하게 연락 주세요.", en: "Feel free to reach out anytime." },
    "contact.cta": { ko: "메일 보내기", en: "Get in touch" },

    "footer.version": { ko: "Version", en: "Version" },
    "footer.time": { ko: "Local time", en: "Local time" },
    "footer.socials": { ko: "Links", en: "Links" },
    "footer.source": { ko: "Source", en: "Source" },
    "footer.top": { ko: "맨 위로 ↑", en: "Back to top ↑" },

    "detail.back": { ko: "프로젝트 목록", en: "All projects" },
    "detail.overview": { ko: "프로젝트 개요", en: "Overview" },
    "detail.service": { ko: "서비스", en: "Service" },
    "detail.period": { ko: "개발 기간", en: "Duration" },
    "detail.team": { ko: "팀원 수", en: "Team size" },
    "detail.role": { ko: "담당 역할", en: "My role" },
    "detail.stack": { ko: "기술 스택", en: "Tech stack" },
    "detail.features": { ko: "주요 기능", en: "Key features" },
    "detail.featuresSub": { ko: "담당", en: "My part" },
    "detail.cases": { ko: "문제 해결 과정", en: "Problem solving" },
    "detail.lead": {
      ko: "문제 발생 → 원인 분석 → 해결 방법 → 개선 결과",
      en: "Problem → Root cause → Solution → Result",
    },
    "step.problem": { ko: "문제 발생", en: "Problem" },
    "step.cause": { ko: "원인 분석", en: "Root cause" },
    "step.solution": { ko: "해결 방법", en: "Solution" },
    "step.result": { ko: "개선 결과", en: "Result" },
    "detail.prev": { ko: "이전 프로젝트", en: "Previous" },
    "detail.next": { ko: "다음 프로젝트", en: "Next" },
    "detail.repo": { ko: "GitHub Repository", en: "GitHub Repository" },
    "detail.profile": { ko: "GitHub 프로필", en: "GitHub Profile" },
    "detail.notFound": { ko: "프로젝트를 찾을 수 없습니다.", en: "Project not found." },
    "detail.notFoundDesc": {
      ko: "주소를 다시 확인하거나 프로젝트 목록으로 돌아가 주세요.",
      en: "Please check the address or go back to the project list.",
    },

    "menu.open": { ko: "메뉴 열기", en: "Open menu" },
    "menu.close": { ko: "메뉴 닫기", en: "Close menu" },
    "menu.label": { ko: "메뉴", en: "Navigation" },
    "nav.about": { ko: "소개", en: "About" },
    "nav.skills": { ko: "기술", en: "Skills" },
    "nav.projects": { ko: "프로젝트", en: "Projects" },
    "nav.experience": { ko: "경험", en: "Experience" },
    "nav.contact": { ko: "연락처", en: "Contact" },
    "nav.email": { ko: "이메일", en: "Email" },
  };

  const SUPPORTED = ["ko", "en"];

  function detect() {
    const q = new URLSearchParams(location.search).get("lang");
    if (SUPPORTED.includes(q)) return q;
    try {
      const saved = localStorage.getItem("lang");
      if (SUPPORTED.includes(saved)) return saved;
    } catch (_) {}
    return "ko";
  }

  let lang = detect();

  /** 데이터 값 번역: {ko, en} → 현재 언어 문자열 */
  function L(value) {
    if (value && typeof value === "object" && !Array.isArray(value) && "ko" in value) {
      return value[lang] ?? value.ko;
    }
    return value;
  }

  /** UI 문자열 번역 */
  function t(key, vars) {
    let s = STRINGS[key] ? STRINGS[key][lang] : key;
    if (vars) Object.keys(vars).forEach((k) => (s = s.replace(`{${k}}`, vars[k])));
    return s;
  }

  function applyStatic(root = document) {
    root.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
    root.querySelectorAll("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const active = btn.dataset.langBtn === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function setLang(next) {
    if (!SUPPORTED.includes(next) || next === lang) return;
    lang = next;
    try {
      localStorage.setItem("lang", lang);
    } catch (_) {}
    const url = new URL(location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.set("lang", lang);
      history.replaceState(null, "", url);
    }
    applyStatic();
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
  }

  window.I18N = {
    L,
    t,
    setLang,
    applyStatic,
    get lang() {
      return lang;
    },
  };
})();
