import "./modules/ambient-effects.js";
import "./modules/scroll-progress.js";
import "./modules/site-utils.js";
import "./modules/project-gallery.js";
import "./modules/project-reveal.js";
import "./modules/section-reveal.js";

// Register persistent caching for static site assets.
if ("serviceWorker" in navigator && location.protocol === "https:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch((error) => {
      console.warn("Service worker registration failed:", error);
    });
  }, { once: true });
}
