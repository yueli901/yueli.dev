"use strict";

document.documentElement.classList.add("js");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

for (const viewer of document.querySelectorAll("[data-viewer]")) {
  const track = viewer.querySelector(".viewer-track");
  const slides = [...track.querySelectorAll(".slide")];
  const prev = viewer.querySelector("[data-prev]");
  const next = viewer.querySelector("[data-next]");
  const count = viewer.querySelector("[data-count]");
  let current = 0;
  viewer.querySelector(".viewer-bar").hidden = false;

  const show = (index, smooth = true) => {
    const target = slides[Math.max(0, Math.min(slides.length - 1, index))];
    track.scrollTo({ left: target.offsetLeft, behavior: smooth && !reduceMotion.matches ? "smooth" : "auto" });
  };

  const update = () => {
    const pitch = slides.length > 1 ? slides[1].offsetLeft - slides[0].offsetLeft : track.clientWidth;
    const index = Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / pitch)));
    if (index === current && count.textContent) return;
    current = index;
    count.textContent = `${current + 1} / ${slides.length}`;
    prev.disabled = current === 0;
    next.disabled = current === slides.length - 1;
  };

  let frame = 0;
  track.addEventListener("scroll", () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(update);
  }, { passive: true });
  track.addEventListener("keydown", (event) => {
    const target = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: slides.length - 1 }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    show(target);
  });
  prev.addEventListener("click", () => show(current - 1));
  next.addEventListener("click", () => show(current + 1));
  addEventListener("resize", () => show(current, false));
  count.textContent = "";
  update();
}

for (const group of document.querySelectorAll("[data-tabs]")) {
  const list = group.querySelector('[role="tablist"]');
  const tabs = [...list.querySelectorAll('[role="tab"]')];
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));
  list.hidden = false;

  const select = (index, focus) => {
    tabs.forEach((tab, k) => {
      const on = k === index;
      tab.setAttribute("aria-selected", String(on));
      tab.tabIndex = on ? 0 : -1;
      panels[k].hidden = !on;
    });
    if (focus) tabs[index].focus();
  };

  tabs.forEach((tab, k) => {
    panels[k].tabIndex = 0;
    tab.addEventListener("click", () => select(k, false));
    tab.addEventListener("keydown", (event) => {
      const target = { ArrowRight: k + 1, ArrowLeft: k - 1, Home: 0, End: tabs.length - 1 }[event.key];
      if (target === undefined) return;
      event.preventDefault();
      select((target + tabs.length) % tabs.length, true);
    });
  });
  select(Math.max(0, tabs.findIndex((tab) => tab.getAttribute("aria-selected") === "true")), false);
}

for (const box of document.querySelectorAll("[data-compare]")) {
  const range = box.querySelector('input[type="range"]');
  range.hidden = false;

  const set = (value) => {
    range.value = String(Math.round(Math.min(100, Math.max(0, value))));
    box.style.setProperty("--pos", `${range.value}%`);
    range.setAttribute("aria-valuetext", `${range.value}% as shot, ${100 - range.value}% as printed`);
  };
  const follow = (event) => {
    const rect = box.getBoundingClientRect();
    set(((event.clientX - rect.left) / rect.width) * 100);
  };

  range.addEventListener("input", () => set(Number(range.value)));
  // Touch waits for a horizontal move, so a vertical swipe still scrolls the page.
  box.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    box.setPointerCapture(event.pointerId);
    if (event.pointerType === "mouse") follow(event);
  });
  box.addEventListener("pointermove", (event) => {
    if (box.hasPointerCapture(event.pointerId)) follow(event);
  });
  set(Number(range.value));
}

for (const button of document.querySelectorAll("[data-copy]")) {
  if (!navigator.clipboard) continue;
  const source = document.getElementById(button.dataset.copy);
  const status = button.closest(".code").querySelector(".copy-status");
  button.hidden = false;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(`${source.textContent.trim()}\n`);
      button.textContent = "Copied";
      status.textContent = "Commands copied to the clipboard";
    } catch {
      button.textContent = "Copy failed";
    }
    setTimeout(() => {
      button.textContent = "Copy";
      status.textContent = "";
    }, 2000);
  });
}
