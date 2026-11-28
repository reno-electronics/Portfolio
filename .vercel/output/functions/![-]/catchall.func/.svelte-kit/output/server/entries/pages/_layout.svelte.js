import "clsx";
import { a3 as ensure_array_like, a4 as attr, e as escape_html } from "../../chunks/index.js";
import { p as profile } from "../../chunks/portfolio.js";
function Navbar($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let menuOpen = false;
    const navItems = [
      { label: "Projects", href: "/#projects" },
      { label: "Experience", href: "/#experience" },
      { label: "Skills", href: "/#skills" },
      { label: "Education", href: "/#education" },
      { label: "Contact", href: "/#contact" }
    ];
    $$renderer2.push(`<header class="navbar svelte-rfuq4y"><div class="container nav-inner svelte-rfuq4y"><a href="/" class="brand svelte-rfuq4y"><span class="brand-dot svelte-rfuq4y" aria-hidden="true"></span> <span class="brand-text mono">MITHUN.S</span></a> <nav class="nav-links svelte-rfuq4y" aria-label="Primary navigation"><!--[-->`);
    const each_array = ensure_array_like(navItems);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let item = each_array[$$index];
      $$renderer2.push(`<a${attr("href", item.href)} class="nav-link svelte-rfuq4y">${escape_html(item.label)}</a>`);
    }
    $$renderer2.push(`<!--]--> <a${attr("href", profile.links.resumePdf)} class="nav-resume mono svelte-rfuq4y" target="_blank" rel="noopener noreferrer">Resume ↗</a></nav> <button type="button" class="menu-toggle svelte-rfuq4y"${attr("aria-label", "Open navigation menu")}${attr("aria-expanded", menuOpen)}><span class="mono">${escape_html("[≡]")}</span></button></div> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></header>`);
  });
}
function Footer($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    $$renderer2.push(`<footer class="footer svelte-jz8lnl"><div class="container footer-inner svelte-jz8lnl"><div class="footer-left svelte-jz8lnl"><span class="mono footer-name svelte-jz8lnl">${escape_html(profile.name)}</span> <span class="footer-sep" aria-hidden="true">·</span> <span class="footer-loc">${escape_html(profile.location)}</span></div> <a href="/#top" class="footer-top mono svelte-jz8lnl">Back to top ↑</a></div></footer>`);
  });
}
function _layout($$renderer, $$props) {
  let { children } = $$props;
  $$renderer.push(`<div id="top" class="app-shell svelte-12qhfyh">`);
  Navbar($$renderer);
  $$renderer.push(`<!----> <main class="main-content svelte-12qhfyh">`);
  children($$renderer);
  $$renderer.push(`<!----></main> `);
  Footer($$renderer);
  $$renderer.push(`<!----></div>`);
}
export {
  _layout as default
};
