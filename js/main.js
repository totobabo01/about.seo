/* 메인 페이지: Home → About → Skills → Projects → Experience → Contact */
document.addEventListener("DOMContentLoaded", () => {
  const { ICONS, escapeHtml: e, skillIcon, fillIcons, observeReveals, initMagnetic, reduceMotion, finePointer } = window.UI;
  const { L, t } = window.I18N;
  const P = window.PROFILE;
  const $ = (id) => document.getElementById(id);

  const TRACE = [
    { ko: ["문제 발생", "요청 · 응답 확인"], en: ["Problem", "Check request & response"] },
    { ko: ["원인 분석", "전체 처리 흐름 추적"], en: ["Root cause", "Trace the whole flow"] },
    { ko: ["해결 방법", "영향 범위 고려"], en: ["Solution", "Mind the impact"] },
    { ko: ["개선 결과", "실제 데이터까지 검증"], en: ["Result", "Verify the real data"] },
  ];

  /** 단어 단위로 쪼개 순차 등장 애니메이션 */
  const splitWords = (line, offset) =>
    line
      .split(" ")
      .map((w, i) => `<span class="word"><span style="transition-delay:${(offset + i) * 45}ms">${e(w)}</span></span>`)
      .join(" ");

  function render() {
    /* ---------- Home ---------- */
    $("heroEyebrow").textContent = P.hero.eyebrow;
    const lines = L(P.hero.title);
    let count = 0;
    $("heroTitle").innerHTML = lines
      .map((line) => {
        const html = `<span class="intro__line">${splitWords(line, count)}</span>`;
        count += line.split(" ").length;
        return html;
      })
      .join("");
    $("heroTitle").classList.add("reveal");
    $("heroDesc").textContent = L(P.hero.description);
    $("traceSteps").innerHTML = TRACE.map(
      (s, i) => `<li><b>0${i + 1}</b> ${e(L(s)[0])} <em>${e(L(s)[1])}</em></li>`
    ).join("");
    $("heroFacts").innerHTML = P.facts
      .map((f) => `<div class="facts__row"><dt>${e(f.label)}</dt><dd>${e(L(f.value))}</dd></div>`)
      .join("");

    /* ---------- About ---------- */
    $("aboutLead").textContent = L(P.about.intro[0]);
    $("aboutSub").textContent = L(P.about.intro[1]);
    $("strengths").innerHTML = P.about.strengths
      .map(
        (s, i) => `
        <li class="strength-row reveal" style="transition-delay:${i * 90}ms">
          <div class="strength-row__meta">
            <span class="strength-row__num">0${i + 1}</span>
            <span class="strength-row__icon">${ICONS[s.icon] || ""}</span>
          </div>
          <h3 class="strength-row__title">${e(L(s.title))}</h3>
          <div class="strength-row__body">
            <p>${e(L(s.description))}</p>
            <span class="strength-row__evidence">${e(L(s.evidence))}</span>
          </div>
        </li>`
      )
      .join("");

    /* ---------- Skills ---------- */
    $("skillsGrid").innerHTML = window.SKILLS.map(
      (group, i) => `
        <div class="skill-group reveal" style="transition-delay:${i * 70}ms">
          <h3 class="skill-group__title">${e(group.category)}</h3>
          <ul class="skill-group__list">
            ${group.items
              .map((item) => `<li class="skill"><span class="skill__icon">${skillIcon(item)}</span>${e(item.name)}</li>`)
              .join("")}
          </ul>
        </div>`
    ).join("");

    /* ---------- Projects ---------- */
    $("projectGrid").innerHTML = window.PROJECTS.map(
      (p, i) => `
        <a class="project-card reveal" style="transition-delay:${i * 90}ms"
           href="project.html?id=${encodeURIComponent(p.id)}" data-transition-label="${e(p.name)}"
           aria-label="${e(p.name)} — ${e(t("projects.more"))}">
          <div class="project-card__media">
            <img src="${e(p.image)}" alt="${e(L(p.service))}" loading="lazy" width="1400" height="1050" />
            <span class="project-card__index">0${i + 1}</span>
          </div>
          <div class="project-card__body">
            <div class="project-card__top">
              <span class="badge">${e(L(p.level))}</span>
              <span class="project-card__period">${e(p.period)}</span>
            </div>
            <h3 class="project-card__name">${e(p.name)}</h3>
            <p class="project-card__service">${e(L(p.service))}</p>
            <div class="project-card__highlight">
              <span class="project-card__label">${e(t("projects.key"))}</span>
              <p>${e(L(p.highlight))}</p>
            </div>
            <ul class="tags">
              ${p.stack.slice(0, 5).map((s) => `<li>${e(s)}</li>`).join("")}
              ${p.stack.length > 5 ? `<li class="tags__more">+${p.stack.length - 5}</li>` : ""}
            </ul>
            <div class="project-card__foot">
              <span>${ICONS.users} ${e(t("projects.team", { n: p.team }))}</span>
              <span class="project-card__more">${e(t("projects.more"))} ${ICONS.arrowRight}</span>
            </div>
          </div>
        </a>`
    ).join("");

    /* ---------- Experience ---------- */
    $("timeline").innerHTML = P.experience
      .map(
        (x) => `
        <li class="timeline__item reveal">
          <div class="timeline__meta">
            <span class="badge badge--soft">${e(x.type)}</span>
            <time>${e(x.period)}</time>
          </div>
          <div class="timeline__body">
            <h3 class="timeline__org">${e(L(x.organization))}</h3>
            <p class="timeline__title">${e(L(x.title))}</p>
            <ul class="timeline__points">${x.points.map((pt) => `<li>${e(L(pt))}</li>`).join("")}</ul>
            ${
              x.links.length
                ? `<div class="timeline__links">${x.links
                    .map((l) => `<a href="${e(l.href)}" data-transition-label="${e(l.label)}">${e(l.label)} ${ICONS.arrowRight}</a>`)
                    .join("")}</div>`
                : ""
            }
          </div>
        </li>`
      )
      .join("");

    document.title = `${L(P.name)} · Backend Developer`;
    fillIcons();
    observeReveals();
  }

  render();
  document.addEventListener("langchange", render);

  /* ---------- 히어로 대형 이름 마키 (스크롤 방향에 따라 방향 전환) ---------- */
  document.querySelectorAll("[data-marquee]").forEach((el) => (el.textContent = P.marquee));
  const track = $("heroTrack");
  const photo = document.querySelector(".hero__photo img");
  if (!reduceMotion) {
    let x = 0;
    let dir = -1;
    let lastY = window.scrollY;
    window.addEventListener(
      "scroll",
      () => {
        const y = window.scrollY;
        if (y !== lastY) dir = y > lastY ? -1 : 1;
        lastY = y;
      },
      { passive: true }
    );
    const loop = () => {
      x += 0.045 * dir;
      if (x <= -50) x += 50;
      if (x > 0) x -= 50;
      track.style.transform = `translate3d(${x}%,0,0)`;
      const y = window.scrollY;
      if (y < window.innerHeight) photo.style.transform = `translate3d(-50%, ${y * 0.18}px, 0)`;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  /* ---------- 기술 스택 티커 ---------- */
  const names = window.SKILLS.flatMap((g) => g.items.map((i) => i.name));
  const tickerRow = names.map((n) => `<span>${e(n)}</span><i>✦</i>`).join("");
  $("skillTicker").innerHTML = `<div>${tickerRow}</div><div>${tickerRow}</div>`;

  /* ---------- 프로젝트 카드 커서 ---------- */
  const cursor = $("cursorView");
  if (finePointer && !reduceMotion) {
    let tx = 0, ty = 0, cx = 0, cy = 0, active = false;
    const grid = $("projectGrid");
    grid.addEventListener("mousemove", (ev) => {
      tx = ev.clientX;
      ty = ev.clientY;
      const onCard = !!ev.target.closest(".project-card");
      if (onCard !== active) {
        active = onCard;
        cursor.classList.toggle("is-active", active);
        if (active && !cursor.dataset.init) {
          cx = tx;
          cy = ty;
          cursor.dataset.init = "1";
        }
      }
    });
    grid.addEventListener("mouseleave", () => {
      active = false;
      cursor.classList.remove("is-active");
    });
    const follow = () => {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(follow);
    };
    requestAnimationFrame(follow);
  }

  /* ---------- 현재 섹션 메뉴 활성화 ---------- */
  const links = document.querySelectorAll(".nav__link[data-section]");
  const sections = [...links].map((l) => document.getElementById(l.dataset.section)).filter(Boolean);
  const setActive = () => {
    const y = window.scrollY + window.innerHeight * 0.35;
    let current = null;
    sections.forEach((s) => {
      if (s.offsetTop <= y) current = s.id;
    });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = "contact";
    links.forEach((l) => l.classList.toggle("is-active", l.dataset.section === current));
  };
  setActive();
  window.addEventListener("scroll", setActive, { passive: true });

  initMagnetic();
});
