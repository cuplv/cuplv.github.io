// Underlines the menu item for the section being read. At the top of the page nothing is underlined.
const links = [...document.querySelectorAll('nav a[href*="#"]')];
const byId = (id) => links.find((a) => a.hash === `#${id}`);
// The PhD box is one line near the top, so "Join us" underlines on click only.
const sections = [...document.querySelectorAll("main section[id]")];
let clicked = null; // { id, y }: a clicked item keeps its underline until the page scrolls away from where it landed

const line = () => innerHeight / 3;
const atBottom = () => scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
const top = (el) => el.getBoundingClientRect().top;

function sectionInView() {
  if (scrollY <= 0) return null;
  if (atBottom()) return sections.at(-1).id;
  const last = sections.filter((s) => top(s) <= line()).at(-1);
  if (!last) return null;
  // Papers and Updates sit side by side on a wide screen: each gets half of the way past them.
  const row = sections.filter((s) => Math.abs(top(s) - top(last)) < 2);
  const passed = (line() - top(last)) / last.offsetHeight;
  return row[Math.min(row.length - 1, Math.floor(passed * row.length))].id;
}
function update() {
  if (clicked && Math.abs(scrollY - clicked.y) > 4) clicked = null;
  const current = byId(clicked ? clicked.id : sectionInView());
  for (const a of links) a === current ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
}
function landed() {
  const target = document.getElementById(location.hash.slice(1));
  const there = target && byId(target.id) && ((top(target) >= 0 && top(target) <= line()) || atBottom());
  clicked = there ? { id: target.id, y: scrollY } : null;
  update();
}

addEventListener("scroll", update, { passive: true });
addEventListener("resize", update);
addEventListener("hashchange", landed);
addEventListener("load", landed);
document.querySelector("nav").addEventListener("click", () => requestAnimationFrame(landed));
