// Rotates the news box every 8 seconds, like the original site. Holds while someone is reading it.
const box = document.querySelector(".news-box");
const items = [...box.querySelectorAll(".news-item")];
const count = box.querySelector(".news-count");
const toggle = box.querySelector("[data-toggle]");
let current = 0;
let paused = matchMedia("(prefers-reduced-motion: reduce)").matches;

function show(i) {
  items[current].classList.remove("current");
  current = (i + items.length) % items.length;
  items[current].classList.add("current");
  count.textContent = `${current + 1} of ${items.length}`;
}
function setPaused(value) {
  paused = value;
  toggle.textContent = paused ? "Play" : "Pause";
}

box.querySelector("[data-prev]").onclick = () => { setPaused(true); show(current - 1); };
box.querySelector("[data-next]").onclick = () => { setPaused(true); show(current + 1); };
toggle.onclick = () => setPaused(!paused);
setInterval(() => {
  if (!paused && !box.matches(":hover") && !box.querySelector(".news-item :focus")) show(current + 1);
}, 8000);

show(0);
setPaused(paused);
box.querySelector(".news-controls").hidden = false;
