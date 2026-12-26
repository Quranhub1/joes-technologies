const progress = document.createElement("div");
progress.className = "scroll-progress";
progress.setAttribute("role", "progressbar");
progress.setAttribute("aria-label", "Page scroll progress");
progress.setAttribute("aria-valuemin", "0");
progress.setAttribute("aria-valuemax", "100");
progress.setAttribute("aria-valuenow", "0");

const fill = document.createElement("span");
fill.className = "scroll-progress__fill";
progress.append(fill);
document.documentElement.append(progress);

let framePending = false;

function updateScrollProgress() {
  const root = document.documentElement;
  const scrollable = root.scrollHeight - window.innerHeight;
  const percent = scrollable > 0
    ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100))
    : 0;

  fill.style.transform = `scaleX(${percent / 100})`;
  progress.setAttribute("aria-valuenow", String(Math.round(percent)));
  framePending = false;
}

function requestProgressUpdate() {
  if (framePending) return;
  framePending = true;
  window.requestAnimationFrame(updateScrollProgress);
}

window.addEventListener("scroll", requestProgressUpdate, { passive: true });
window.addEventListener("resize", requestProgressUpdate, { passive: true });
window.addEventListener("load", requestProgressUpdate, { once: true });
requestProgressUpdate();
