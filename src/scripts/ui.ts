// Small progressive enhancements. Without JS every block is readable: all programme panels, both price
// columns and all activity groups are visible, the menu links show as a row, the action bar is static.
const mqMobile = window.matchMedia("(max-width: 59.99rem)");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Header: hairline once the page scrolls.
const header = document.querySelector<HTMLElement>("[data-header]");
const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Mobile menu: full-height panel under the header.
const toggle = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
const menu = document.querySelector<HTMLElement>("[data-menu]");
const setMenu = (open: boolean) => {
  if (!toggle || !menu) return;
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Закрити меню" : "Меню");
  menu.classList.toggle("is-open", open);
  document.documentElement.classList.toggle("menu-open", open);
};
toggle?.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
menu?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && toggle?.getAttribute("aria-expanded") === "true") { setMenu(false); toggle.focus(); }
});
mqMobile.addEventListener("change", (e) => { if (!e.matches) setMenu(false); });

// Segmented switchers (programmes on 390, price columns on 390). Desktop shows everything.
document.querySelectorAll<HTMLElement>("[data-switch]").forEach((group) => {
  const name = group.dataset.switch;
  const area = document.querySelector<HTMLElement>(`[data-switch-area="${name}"]`);
  const btns = group.querySelectorAll<HTMLButtonElement>("[data-switch-btn]");
  const select = (btn: HTMLButtonElement) => {
    const id = btn.dataset.switchValue ?? btn.dataset.switchBtn ?? "";
    btns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    if (!area) return;
    area.dataset.active = id;
    area.querySelectorAll<HTMLElement>("[data-switch-panel]").forEach((p) => p.classList.toggle("is-active", p.dataset.switchPanel === id));
  };
  btns.forEach((b) => b.addEventListener("click", () => select(b)));
});

// Hero programme tiles open the matching programme panel on the phone.
document.querySelectorAll<HTMLAnchorElement>("[data-prog-link]").forEach((a) => {
  a.addEventListener("click", () => {
    const id = a.dataset.progLink;
    document.querySelector<HTMLButtonElement>(`[data-switch="prog"] [data-switch-btn="${id}"]`)?.click();
  });
});

// Activities: all groups open on desktop; on the phone the first two stay open.
const groups = document.querySelectorAll<HTMLDetailsElement>("[data-acts-group]");
const syncGroups = () => groups.forEach((d, i) => { d.open = !mqMobile.matches || i < 2; });
syncGroups();
mqMobile.addEventListener("change", syncGroups);

// Marker strokes under addresses are drawn once when they enter the screen.
const strokes = document.querySelectorAll<SVGElement>("[data-stroke]");
if (reduce || !("IntersectionObserver" in window)) {
  strokes.forEach((s) => s.classList.add("is-drawn"));
} else {
  // Observe the stroke's parent: the hidden stroke itself is clipped to nothing.
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.querySelectorAll("[data-stroke]").forEach((s) => s.classList.add("is-drawn"));
      io.unobserve(e.target);
    }
  }, { threshold: 0.5 });
  new Set([...strokes].map((s) => s.parentElement!)).forEach((p) => io.observe(p));
}

// Bottom action bar on the phone: slides in once the first screen is gone.
const bar = document.querySelector<HTMLElement>("[data-action-bar]");
const hero = document.getElementById("top");
if (bar && hero && "IntersectionObserver" in window) {
  bar.classList.add("is-armed");
  new IntersectionObserver(([e]) => bar.classList.toggle("is-shown", !e.isIntersecting), { threshold: 0 }).observe(hero);
}
