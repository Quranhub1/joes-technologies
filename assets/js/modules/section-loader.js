const components = [
  ["site-header", "components/header.html"],
  ["hero-section", "components/sections/hero.html"],
  ["services-section", "components/sections/services.html"],
  ["about-section", "components/sections/about.html"],
  ["work-section", "components/sections/work.html"],
  ["contact-section", "components/sections/contact.html"],
  ["site-footer", "components/footer.html"]
];

async function loadComponent(targetId, file) {
  const target = document.getElementById(targetId);
  const response = await fetch(file);

  if (!response.ok) {
    throw new Error(`Unable to load ${file}: HTTP ${response.status}`);
  }

  target.innerHTML = await response.text();
}

try {
  await Promise.all(components.map(([targetId, file]) => loadComponent(targetId, file)));
  await import("../main.js");
} catch (error) {
  console.error("Homepage component loading failed:", error);
  document.getElementById("home").innerHTML =
    '<p class="component-load-error">The page could not be loaded. Please refresh or try again later.</p>';
}
