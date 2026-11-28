import { a5 as head, e as escape_html, a3 as ensure_array_like, a4 as attr, a2 as derived } from "../../../../chunks/index.js";
import { p as profile } from "../../../../chunks/portfolio.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    const project = derived(() => data.project);
    head("gygcht", $$renderer2, ($$renderer3) => {
      $$renderer3.push(`<meta name="description"${attr("content", project().summary)}/>`);
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>${escape_html(project().title)} — ${escape_html(profile.name)}</title>`);
      });
    });
    $$renderer2.push(`<article class="case-study svelte-gygcht"><div class="container"><a href="/#projects" class="back-link mono svelte-gygcht">← Back to Projects</a> <header class="case-header svelte-gygcht"><div class="case-meta mono svelte-gygcht"><span class="case-domain svelte-gygcht">${escape_html(project().domain)}</span> <span aria-hidden="true">·</span> <span class="case-year">${escape_html(project().year)}</span></div> <h1 class="case-title svelte-gygcht">${escape_html(project().title)}</h1> <p class="case-subtitle svelte-gygcht">${escape_html(project().subtitle)}</p> <div class="case-stack svelte-gygcht"><!--[-->`);
    const each_array = ensure_array_like(project().stack);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let tech = each_array[$$index];
      $$renderer2.push(`<span class="pill">${escape_html(tech)}</span>`);
    }
    $$renderer2.push(`<!--]--></div></header> <section class="specs-grid svelte-gygcht" aria-label="Technical specifications"><!--[-->`);
    const each_array_1 = ensure_array_like(project().specs);
    for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
      let spec = each_array_1[$$index_1];
      $$renderer2.push(`<div class="spec-card svelte-gygcht"><span class="spec-label mono svelte-gygcht">${escape_html(spec.label)}</span> <span class="spec-value svelte-gygcht">${escape_html(spec.value)}</span></div>`);
    }
    $$renderer2.push(`<!--]--></section> <div class="case-body svelte-gygcht"><section class="case-section"><h2 class="case-heading svelte-gygcht">Overview</h2> <p class="case-text svelte-gygcht">${escape_html(project().overview)}</p></section> <section class="case-section"><h2 class="case-heading svelte-gygcht">System Architecture</h2> <ul class="case-list svelte-gygcht"><!--[-->`);
    const each_array_2 = ensure_array_like(project().architecture);
    for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
      let item = each_array_2[$$index_2];
      $$renderer2.push(`<li class="svelte-gygcht">${escape_html(item)}</li>`);
    }
    $$renderer2.push(`<!--]--></ul></section> <section class="case-section"><h2 class="case-heading svelte-gygcht">Key Outcomes</h2> <ul class="case-list svelte-gygcht"><!--[-->`);
    const each_array_3 = ensure_array_like(project().outcomes);
    for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
      let outcome = each_array_3[$$index_3];
      $$renderer2.push(`<li class="svelte-gygcht">${escape_html(outcome)}</li>`);
    }
    $$renderer2.push(`<!--]--></ul></section></div> <footer class="case-footer svelte-gygcht"><a${attr("href", project().repoUrl)} class="btn-repo mono svelte-gygcht" target="_blank" rel="noreferrer">View Repository ↗</a> <a href="/#contact" class="btn-contact mono svelte-gygcht">Discuss this project →</a></footer></div></article>`);
  });
}
export {
  _page as default
};
