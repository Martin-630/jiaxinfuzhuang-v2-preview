document.documentElement.classList.add("js");

const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");

navToggle?.addEventListener("click", () => {
  const isOpen = nav?.classList.toggle("is-open") ?? false;
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

document.querySelectorAll("[data-gallery-thumb]").forEach((thumbnail) => {
  thumbnail.addEventListener("click", () => {
    const mainImage = document.querySelector("[data-gallery-main]");
    const mainTrigger = mainImage?.closest("[data-viewer-src]");
    if (!mainImage || !thumbnail.dataset.src) return;
    mainImage.style.opacity = "0.2";
    window.setTimeout(() => {
      mainImage.src = thumbnail.dataset.src;
      mainImage.alt = thumbnail.dataset.alt || mainImage.alt;
      mainImage.style.opacity = "1";
      if (mainTrigger) {
        mainTrigger.dataset.viewerSrc = thumbnail.dataset.src;
        mainTrigger.dataset.viewerAlt = thumbnail.dataset.alt || mainImage.alt;
      }
    }, 110);
    document.querySelectorAll("[data-gallery-thumb]").forEach((item) => item.classList.remove("is-active"));
    thumbnail.classList.add("is-active");
  });
});

document.querySelectorAll("[data-preview-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = form.querySelector("[data-form-status]");
    if (status) status.textContent = document.documentElement.lang === "en"
      ? "The form has been validated. This local preview does not send information."
      : "第二版预览已完成表单校验；当前为本地预览，信息不会实际发送。";
  });
});

const viewer = document.querySelector("[data-image-viewer]");
const viewerImage = viewer?.querySelector("[data-viewer-image]");
const viewerStage = viewer?.querySelector("[data-viewer-stage]");
const viewerCaption = viewer?.querySelector("[data-viewer-caption]");
let viewerZoom = 1;
let panX = 0;
let panY = 0;
let startPanX = 0;
let startPanY = 0;
let startPointerX = 0;
let startPointerY = 0;
let pinchDistance = 0;
let pinchZoom = 1;
let activeTrigger = null;
const pointers = new Map();

function updateViewerTransform() {
  if (!viewerImage) return;
  viewerImage.style.setProperty("--zoom", viewerZoom.toFixed(3));
  viewerImage.style.setProperty("--pan-x", `${Math.round(panX)}px`);
  viewerImage.style.setProperty("--pan-y", `${Math.round(panY)}px`);
}

function resetViewerTransform() {
  viewerZoom = 1;
  panX = 0;
  panY = 0;
  pointers.clear();
  updateViewerTransform();
}

function getViewerSource(trigger) {
  if (trigger.dataset.viewerSrc) return trigger.dataset.viewerSrc;
  if (trigger instanceof HTMLImageElement) return trigger.currentSrc || trigger.src;
  const image = trigger.querySelector("img");
  return image?.currentSrc || image?.src || "";
}

function getViewerAlt(trigger) {
  if (trigger.dataset.viewerAlt) return trigger.dataset.viewerAlt;
  if (trigger instanceof HTMLImageElement) return trigger.alt;
  return trigger.querySelector("img")?.alt || "产品图片";
}

function openViewer(trigger) {
  if (!viewer || !viewerImage) return;
  const source = getViewerSource(trigger);
  if (!source) return;
  activeTrigger = trigger;
  resetViewerTransform();
  viewerImage.src = source;
  viewerImage.alt = getViewerAlt(trigger);
  if (viewerCaption) viewerCaption.textContent = getViewerAlt(trigger);
  viewer.hidden = false;
  document.body.classList.add("has-viewer");
  viewer.querySelector("[data-viewer-close]")?.focus();
}

function closeViewer() {
  if (!viewer || viewer.hidden) return;
  viewer.hidden = true;
  document.body.classList.remove("has-viewer");
  viewerImage?.removeAttribute("src");
  activeTrigger?.focus?.();
}

document.querySelectorAll(".image-viewer-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => openViewer(trigger));
  if (!(trigger instanceof HTMLButtonElement)) {
    trigger.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openViewer(trigger);
      }
    });
  }
});

viewer?.querySelectorAll("[data-viewer-close]").forEach((button) => button.addEventListener("click", closeViewer));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeViewer();
});

viewerStage?.addEventListener("wheel", (event) => {
  event.preventDefault();
  viewerZoom = Math.min(4, Math.max(0.8, viewerZoom + (event.deltaY < 0 ? 0.16 : -0.16)));
  if (viewerZoom <= 1) {
    panX = 0;
    panY = 0;
  }
  updateViewerTransform();
}, { passive: false });

function distanceBetweenPointers() {
  const values = [...pointers.values()];
  if (values.length < 2) return 0;
  return Math.hypot(values[0].x - values[1].x, values[0].y - values[1].y);
}

viewerStage?.addEventListener("pointerdown", (event) => {
  viewerStage.setPointerCapture(event.pointerId);
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  if (pointers.size === 1) {
    startPointerX = event.clientX;
    startPointerY = event.clientY;
    startPanX = panX;
    startPanY = panY;
  } else if (pointers.size === 2) {
    pinchDistance = distanceBetweenPointers();
    pinchZoom = viewerZoom;
  }
});

viewerStage?.addEventListener("pointermove", (event) => {
  if (!pointers.has(event.pointerId)) return;
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  if (pointers.size === 2) {
    const distance = distanceBetweenPointers();
    if (pinchDistance > 0) viewerZoom = Math.min(4, Math.max(0.8, pinchZoom * (distance / pinchDistance)));
  } else if (pointers.size === 1) {
    panX = startPanX + event.clientX - startPointerX;
    panY = startPanY + event.clientY - startPointerY;
  }
  updateViewerTransform();
});

function releasePointer(event) {
  pointers.delete(event.pointerId);
  if (pointers.size === 1) {
    const remaining = [...pointers.values()][0];
    startPointerX = remaining.x;
    startPointerY = remaining.y;
    startPanX = panX;
    startPanY = panY;
  }
}

viewerStage?.addEventListener("pointerup", releasePointer);
viewerStage?.addEventListener("pointercancel", releasePointer);
viewerImage?.addEventListener("dragstart", (event) => event.preventDefault());
