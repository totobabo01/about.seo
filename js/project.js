/* 프로젝트 상세 페이지: project.html?id=findex */
document.addEventListener("DOMContentLoaded", () => {
  const { ICONS, escapeHtml: e, fillIcons, observeReveals, initMagnetic } = window.UI;
  const { L, t } = window.I18N;
  const projects = window.PROJECTS;
  const root = document.getElementById("detail");
  const id = new URLSearchParams(location.search).get("id");
  const index = projects.findIndex((p) => p.id === id);

  function renderNotFound() {
    document.title = `${t("detail.notFound")} | ${L(window.PROFILE.name)}`;
    root.innerHTML = `
      <section class="container detail__empty">
        <h1>${e(t("detail.notFound"))}</h1>
        <p>${e(t("detail.notFoundDesc"))}</p>
        <a class="btn btn--primary" href="index.html#projects">${e(t("detail.back"))}</a>
      </section>`;
  }

  function render() {
    if (index === -1) return renderNotFound();

    const p = projects[index];
    const prev = projects[(index - 1 + projects.length) % projects.length];
    const next = projects[(index + 1) % projects.length];
    const githubUrl = p.github || window.PROFILE.github;
    const githubLabel = t(p.github ? "detail.repo" : "detail.profile");

    document.title = `${p.name} · ${L(p.service)} | ${L(window.PROFILE.name)}`;
    document.body.dataset.pageLabel = p.name;
    const curtainLabel = document.getElementById("curtainLabel");
    const curtain = document.getElementById("curtain");
    if (curtainLabel && curtain && !curtain.classList.contains("is-in")) curtainLabel.textContent = p.name;

    const step = (key, body) => `
      <div class="step step--${key}">
        <span class="step__label">${e(t("step." + key))}</span>
        <div class="step__body">${body}</div>
      </div>`;

    const resultHtml = (r) =>
      r.before
        ? `<div class="compare">
             <div class="compare__item compare__item--before"><span>Before</span><p>${e(L(r.before))}</p></div>
             <div class="compare__item compare__item--after"><span>After</span><p>${e(L(r.after))}</p></div>
           </div>`
        : `<p>${e(L(r.after))}</p>`;

    const caseHtml = (c, i) => `
      <article class="case reveal">
        <header class="case__head">
          <span class="case__num">${String(i + 1).padStart(2, "0")}</span>
          <h3 class="case__title">${e(L(c.title))}</h3>
        </header>
        ${c.context ? `<p class="case__context">${e(L(c.context))}</p>` : ""}
        ${c.formula ? `<code class="case__formula">${e(L(c.formula))}</code>` : ""}
        <div class="steps">
          ${step("problem", `<p>${e(L(c.problem))}</p>`)}
          ${step("cause", `<p>${e(L(c.cause))}</p>`)}
          ${step(
            "solution",
            `<p>${e(L(c.solution))}</p>${
              c.flow ? `<ol class="flow">${c.flow.map((f) => `<li>${e(L(f))}</li>`).join("")}</ol>` : ""
            }`
          )}
          ${step("result", resultHtml(c.result))}
        </div>
      </article>`;

    root.innerHTML = `
      <section class="detail__hero">
        <div class="container">
          <a class="back-link" href="index.html#projects" data-transition-label="Projects">${ICONS.arrowLeft} ${e(t("detail.back"))}</a>
          <span class="badge badge--dark">${e(L(p.level))}</span>
          <h1 class="detail__title">${e(p.name)}</h1>
          <p class="detail__service">${e(L(p.summary))}</p>
          <div class="detail__actions">
            <a class="btn btn--primary" href="${e(githubUrl)}" target="_blank" rel="noopener" data-magnetic>${ICONS.github} ${e(githubLabel)}</a>
          </div>
        </div>
        <div class="container detail__cover-wrap">
          <figure class="detail__cover"><img src="${e(p.image)}" alt="${e(L(p.service))}" width="1400" height="1050" /></figure>
        </div>
      </section>

      <div class="container detail__body">
        <section class="detail__block reveal">
          <h2 class="detail__h2">${e(t("detail.overview"))}</h2>
          <dl class="meta">
            <div class="meta__item"><dt>${ICONS.layers} ${e(t("detail.service"))}</dt><dd>${e(L(p.summary))}</dd></div>
            <div class="meta__item"><dt>${ICONS.calendar} ${e(t("detail.period"))}</dt><dd>${e(p.period)}</dd></div>
            <div class="meta__item"><dt>${ICONS.users} ${e(t("detail.team"))}</dt><dd>${e(t("projects.team", { n: p.team }))}</dd></div>
            <div class="meta__item"><dt>${ICONS.user} ${e(t("detail.role"))}</dt><dd>${e(L(p.role))}</dd></div>
          </dl>
        </section>

        <section class="detail__block reveal">
          <h2 class="detail__h2">${e(t("detail.stack"))}</h2>
          <ul class="tags tags--lg">${p.stack.map((s) => `<li>${e(s)}</li>`).join("")}</ul>
        </section>

        <section class="detail__block reveal">
          <h2 class="detail__h2">${e(t("detail.features"))} <small>${e(t("detail.featuresSub"))}</small></h2>
          <ul class="feature-list">${p.features.map((f) => `<li>${ICONS.check}<span>${e(L(f))}</span></li>`).join("")}</ul>
        </section>

        <section class="detail__block">
          <h2 class="detail__h2 reveal">${e(t("detail.cases"))}</h2>
          <p class="detail__lead">${e(t("detail.lead"))}</p>
          <div class="cases">${p.cases.map(caseHtml).join("")}</div>
        </section>

        <nav class="pager" aria-label="Projects">
          <a class="pager__link" href="project.html?id=${encodeURIComponent(prev.id)}" data-transition-label="${e(prev.name)}">
            <small>${ICONS.arrowLeft} ${e(t("detail.prev"))}</small><strong>${e(prev.name)}</strong>
          </a>
          <a class="pager__link pager__link--next" href="project.html?id=${encodeURIComponent(next.id)}" data-transition-label="${e(next.name)}">
            <small>${e(t("detail.next"))} ${ICONS.arrowRight}</small><strong>${e(next.name)}</strong>
          </a>
        </nav>
      </div>`;

    fillIcons(root);
    observeReveals(root);
    initMagnetic(root);
  }

  render();
  document.addEventListener("langchange", render);
});
