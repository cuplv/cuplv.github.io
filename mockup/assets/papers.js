// The Abstract, BibTeX and Copy buttons of a paper.
document.addEventListener("click", async ({ target }) => {
  const button = target.closest("button");
  if (button?.matches(".links button")) {
    const open = button.getAttribute("aria-expanded") === "false";
    // Only one of a paper's two panels is open at a time.
    for (const b of button.closest(".links").querySelectorAll("button")) {
      const show = b === button && open;
      b.setAttribute("aria-expanded", show);
      document.getElementById(b.getAttribute("aria-controls")).hidden = !show;
    }
  } else if (button?.matches("[data-copy]")) {
    const pre = button.nextElementSibling;
    try {
      await navigator.clipboard.writeText(pre.textContent);
      button.textContent = "Copied";
    } catch { // the browser refused: select the text so the reader can copy it
      getSelection().selectAllChildren(pre);
      button.textContent = "Selected, copy with the keyboard";
    }
    setTimeout(() => { button.textContent = "Copy"; }, 2500);
  }
});
