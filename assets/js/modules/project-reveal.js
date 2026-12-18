// Reveal project cards as they enter the viewport, alternating direction for a staggered layout.
const projectCards = document.querySelectorAll('#work .grid .project');

if (projectCards.length && 'IntersectionObserver' in window) {
  projectCards.forEach((card, index) => {
    card.classList.add('project-reveal', index % 2 === 0 ? 'reveal-from-left' : 'reveal-from-right');
  });

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -45px 0px' });

  projectCards.forEach((card) => revealObserver.observe(card));
} else {
  projectCards.forEach((card) => card.classList.add('is-visible'));
}
