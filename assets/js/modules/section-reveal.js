// Staggered viewport reveals: slide-up, then alternating left/right entrances.
const revealGroups = [
  { selector: ".process-steps li", directions: ["up", "left", "right"] },
  { selector: ".why-grid article", directions: ["left", "up", "right", "up"] },
  { selector: ".faq-list details", directions: ["up", "left", "right"] },
  { selector: "#about .about > *", directions: ["left", "right"] },
  { selector: "#contact .contact-copy, #contact .contact-visual", directions: ["left", "right"] }
];

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const targets = [];

revealGroups.forEach(({ selector, directions }) => {
  document.querySelectorAll(selector).forEach((element, index) => {
    element.classList.add("scroll-reveal", `reveal-${directions[index % directions.length]}`);
    element.style.setProperty("--reveal-delay", `${(index % 5) * 90}ms`);
    targets.push(element);
  });
});

if (reduceMotion || !("IntersectionObserver" in window)) {
  targets.forEach((element) => element.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -38px 0px" });

  targets.forEach((element) => observer.observe(element));
}
