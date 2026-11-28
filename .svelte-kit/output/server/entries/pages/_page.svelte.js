import { a5 as head, e as escape_html, a4 as attr, a3 as ensure_array_like, a6 as attr_class } from "../../chunks/index.js";
import { p as profile, a as projects, i as internships, s as skillGroups, e as education, r as recognitions } from "../../chunks/portfolio.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    head("1uha8ag", $$renderer2, ($$renderer3) => {
      $$renderer3.push(`<meta name="description"${attr("content", profile.tagline)}/>`);
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>${escape_html(profile.name)} — ${escape_html(profile.role)}</title>`);
      });
    });
    $$renderer2.push(`<section class="hero svelte-1uha8ag"><div class="container hero-inner svelte-1uha8ag"><div class="hero-kicker mono svelte-1uha8ag"><span class="kicker-line svelte-1uha8ag" aria-hidden="true"></span> <span>${escape_html(profile.role)}</span></div> <h1 class="hero-title svelte-1uha8ag">${escape_html(profile.name)}</h1> <p class="hero-tagline svelte-1uha8ag">${escape_html(profile.tagline)}</p> <p class="hero-bio svelte-1uha8ag">${escape_html(profile.bio)}</p> <div class="hero-actions svelte-1uha8ag"><a href="#projects" class="btn btn-primary svelte-1uha8ag">View Projects</a> <a${attr("href", profile.links.resumePdf)} class="btn btn-secondary svelte-1uha8ag" target="_blank" rel="noopener noreferrer">View Resume ↗</a></div> <div class="hero-links mono svelte-1uha8ag"><a${attr("href", profile.links.github)} target="_blank" rel="noreferrer" class="svelte-1uha8ag">GitHub ↗</a> <span class="sep svelte-1uha8ag" aria-hidden="true">/</span> <a${attr("href", profile.links.linkedin)} target="_blank" rel="noreferrer" class="svelte-1uha8ag">LinkedIn ↗</a> <span class="sep svelte-1uha8ag" aria-hidden="true">/</span> <a${attr("href", profile.links.coddy)} target="_blank" rel="noreferrer" class="svelte-1uha8ag">Coddy ↗</a> <span class="sep svelte-1uha8ag" aria-hidden="true">/</span> <a${attr("href", profile.links.resumePdf)} target="_blank" rel="noopener noreferrer" class="svelte-1uha8ag">Resume ↗</a> <span class="sep svelte-1uha8ag" aria-hidden="true">/</span> <a${attr("href", `mailto:${profile.email}`)} class="svelte-1uha8ag">${escape_html(profile.email)}</a></div></div></section> <section id="projects" class="section"><div class="container"><div class="section-header"><span class="section-index">01 //</span> <h2 class="section-title">Featured Projects</h2></div> <div class="projects-grid svelte-1uha8ag"><!--[-->`);
    const each_array = ensure_array_like(projects);
    for (let $$index_1 = 0, $$length = each_array.length; $$index_1 < $$length; $$index_1++) {
      let project = each_array[$$index_1];
      $$renderer2.push(`<a${attr("href", `/projects/${project.slug}`)} class="project-card svelte-1uha8ag"><div class="project-meta mono svelte-1uha8ag"><span class="project-domain svelte-1uha8ag">${escape_html(project.domain)}</span> <span class="project-year svelte-1uha8ag">${escape_html(project.year)}</span></div> <h3 class="project-title svelte-1uha8ag">${escape_html(project.title)}</h3> <p class="project-subtitle svelte-1uha8ag">${escape_html(project.subtitle)}</p> <p class="project-summary svelte-1uha8ag">${escape_html(project.summary)}</p> <div class="project-stack svelte-1uha8ag"><!--[-->`);
      const each_array_1 = ensure_array_like(project.stack);
      for (let $$index = 0, $$length2 = each_array_1.length; $$index < $$length2; $$index++) {
        let tech = each_array_1[$$index];
        $$renderer2.push(`<span class="pill">${escape_html(tech)}</span>`);
      }
      $$renderer2.push(`<!--]--></div> <div class="project-cta mono svelte-1uha8ag"><span>Read case study</span> <span class="arrow svelte-1uha8ag" aria-hidden="true">→</span></div></a>`);
    }
    $$renderer2.push(`<!--]--></div></div></section> <section id="experience" class="section"><div class="container"><div class="section-header"><span class="section-index">02 //</span> <h2 class="section-title">Experience</h2></div> <div class="timeline svelte-1uha8ag"><!--[-->`);
    const each_array_2 = ensure_array_like(internships);
    for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
      let item = each_array_2[$$index_2];
      $$renderer2.push(`<article class="timeline-item svelte-1uha8ag"><div class="timeline-left mono svelte-1uha8ag"><span class="timeline-period svelte-1uha8ag">${escape_html(item.period)}</span> <span class="timeline-focus svelte-1uha8ag">${escape_html(item.focus)}</span></div> <div class="timeline-right"><h3 class="timeline-role svelte-1uha8ag">${escape_html(item.role)}</h3> <p class="timeline-company svelte-1uha8ag">${escape_html(item.company)}</p> <p class="timeline-desc svelte-1uha8ag">${escape_html(item.description)}</p></div></article>`);
    }
    $$renderer2.push(`<!--]--></div></div></section> <section id="skills" class="section"><div class="container"><div class="section-header"><span class="section-index">03 //</span> <h2 class="section-title">Technical Skills</h2></div> <div class="skills-grid svelte-1uha8ag"><!--[-->`);
    const each_array_3 = ensure_array_like(skillGroups);
    for (let $$index_4 = 0, $$length = each_array_3.length; $$index_4 < $$length; $$index_4++) {
      let group = each_array_3[$$index_4];
      $$renderer2.push(`<div class="skill-card svelte-1uha8ag"><div class="skill-card-head svelte-1uha8ag"><span class="skill-code mono svelte-1uha8ag">${escape_html(group.code)}</span> <h3 class="skill-cat svelte-1uha8ag">${escape_html(group.category)}</h3></div> <div class="skill-items svelte-1uha8ag"><!--[-->`);
      const each_array_4 = ensure_array_like(group.items);
      for (let $$index_3 = 0, $$length2 = each_array_4.length; $$index_3 < $$length2; $$index_3++) {
        let skill = each_array_4[$$index_3];
        $$renderer2.push(`<span class="pill">${escape_html(skill)}</span>`);
      }
      $$renderer2.push(`<!--]--></div></div>`);
    }
    $$renderer2.push(`<!--]--></div></div></section> <section id="education" class="section"><div class="container"><div class="section-header"><span class="section-index">04 //</span> <h2 class="section-title">Education &amp; Recognition</h2></div> <div class="edu-rec-grid svelte-1uha8ag"><div class="edu-column"><h3 class="subsection-label mono svelte-1uha8ag">EDUCATION</h3> <div class="edu-list svelte-1uha8ag"><!--[-->`);
    const each_array_5 = ensure_array_like(education);
    for (let $$index_5 = 0, $$length = each_array_5.length; $$index_5 < $$length; $$index_5++) {
      let edu = each_array_5[$$index_5];
      $$renderer2.push(`<div class="edu-item svelte-1uha8ag"><div class="edu-top svelte-1uha8ag"><h4 class="edu-inst svelte-1uha8ag">${escape_html(edu.institution)}</h4> <span class="edu-period mono svelte-1uha8ag">${escape_html(edu.period)}</span></div> <p class="edu-degree svelte-1uha8ag">${escape_html(edu.degree)}</p> <span class="edu-score mono svelte-1uha8ag">${escape_html(edu.score)}</span></div>`);
    }
    $$renderer2.push(`<!--]--></div></div> <div class="rec-column"><h3 class="subsection-label mono svelte-1uha8ag">HACKATHONS &amp; CERTIFICATIONS</h3> <div class="rec-list svelte-1uha8ag"><!--[-->`);
    const each_array_6 = ensure_array_like(recognitions);
    for (let $$index_6 = 0, $$length = each_array_6.length; $$index_6 < $$length; $$index_6++) {
      let rec = each_array_6[$$index_6];
      $$renderer2.push(`<div class="rec-item svelte-1uha8ag"><div class="rec-top svelte-1uha8ag"><span${attr_class("rec-type mono svelte-1uha8ag", void 0, { "is-hackathon": rec.type === "Hackathon" })}>${escape_html(rec.type)}</span> <span class="rec-year mono svelte-1uha8ag">${escape_html(rec.year)}</span></div> <h4 class="rec-title svelte-1uha8ag">${escape_html(rec.title)}</h4> <p class="rec-issuer svelte-1uha8ag">${escape_html(rec.issuer)}</p> <p class="rec-detail svelte-1uha8ag">${escape_html(rec.detail)}</p></div>`);
    }
    $$renderer2.push(`<!--]--></div></div></div></div></section> <section id="contact" class="section"><div class="container"><div class="section-header"><span class="section-index">05 //</span> <h2 class="section-title">Contact</h2></div> <div class="contact-box svelte-1uha8ag"><div class="contact-copy"><h3 class="contact-heading svelte-1uha8ag">Let’s build reliable hardware &amp; software.</h3> <p class="contact-sub svelte-1uha8ag">Open to embedded systems, EV powertrain, IoT engineering roles, and hardware-software
					collaborations.</p></div> <div class="contact-actions svelte-1uha8ag"><button type="button" class="btn btn-primary svelte-1uha8ag">${escape_html(`Copy ${profile.email}`)}</button> <a${attr("href", `mailto:${profile.email}`)} class="btn btn-secondary svelte-1uha8ag">Send Email ↗</a> <a${attr("href", profile.links.resumePdf)} class="btn btn-secondary svelte-1uha8ag" target="_blank" rel="noopener noreferrer">View Resume ↗</a></div> <div class="contact-socials mono svelte-1uha8ag"><a${attr("href", profile.links.linkedin)} target="_blank" rel="noreferrer" class="svelte-1uha8ag">LinkedIn ↗</a> <a${attr("href", profile.links.github)} target="_blank" rel="noreferrer" class="svelte-1uha8ag">GitHub ↗</a> <a${attr("href", profile.links.coddy)} target="_blank" rel="noreferrer" class="svelte-1uha8ag">Coddy ↗</a> <a${attr("href", profile.links.resumePdf)} target="_blank" rel="noopener noreferrer" class="svelte-1uha8ag">Resume ↗</a></div></div></div></section>`);
  });
}
export {
  _page as default
};
