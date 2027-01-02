// Add lightweight, continuously rising bubbles behind the page content.
    const bubbleLayer = document.querySelector('.water-effects');
    if (bubbleLayer && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      for (let i = 0; i < 26; i += 1) {
        const bubble = document.createElement('span');
        bubble.className = 'water-bubble';
        bubble.style.setProperty('--bubble-x', `${(i * 37 + 11) % 100}%`);
        bubble.style.setProperty('--bubble-size', `${5 + (i * 7) % 13}px`);
        bubble.style.setProperty('--bubble-duration', `${13 + (i * 5) % 15}s`);
        bubble.style.setProperty('--bubble-delay', `-${(i * 1.9) % 24}s`);
        bubbleLayer.appendChild(bubble);
      }
    }




// Build independent, compositor-friendly background layers above the existing image.
const ambientReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const ambientStage = document.createElement('div');
ambientStage.className = 'jt-ambient-stage';
ambientStage.setAttribute('aria-hidden', 'true');
const ambientLayer = (className) => {
  const layer = document.createElement('div');
  layer.className = `jt-ambient-layer ${className}`;
  ambientStage.appendChild(layer);
  return layer;
};
ambientLayer('jt-ambient-aurora');
ambientLayer('jt-ambient-beam');
ambientLayer('jt-ambient-grid');
ambientLayer('jt-ambient-echo');
const particleLayer = ambientLayer('jt-ambient-particles');
if (!ambientReducedMotion) {
  for (let i = 0; i < 18; i += 1) {
    const particle = document.createElement('i');
    particle.style.setProperty('--particle-x', `${(i * 47 + 9) % 100}%`);
    particle.style.setProperty('--particle-y', `${(i * 29 + 13) % 100}%`);
    particle.style.setProperty('--particle-size', `${2 + (i % 3)}px`);
    particle.style.setProperty('--particle-duration', `${19 + (i * 7) % 17}s`);
    particle.style.setProperty('--particle-delay', `-${(i * 2.7) % 31}s`);
    particle.style.setProperty('--particle-drift', `${((i * 31) % 90) - 45}px`);
    particleLayer.appendChild(particle);
  }
}
const cursorSpotlight = document.createElement('div');
cursorSpotlight.className = 'jt-cursor-spotlight';
ambientStage.appendChild(cursorSpotlight);
document.body.prepend(ambientStage);

// Smooth cursor interpolation is isolated from the autonomous background animations.
const cursorAvailable = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
if (cursorAvailable && !ambientReducedMotion) {
  let targetX = -1000;
  let targetY = -1000;
  let currentX = targetX;
  let currentY = targetY;
  let cursorFrame = 0;
  const animateCursor = () => {
    currentX += (targetX - currentX) * 0.22;
    currentY += (targetY - currentY) * 0.22;
    cursorSpotlight.style.transform = `translate3d(${currentX}px,${currentY}px,0)`;
    if (Math.abs(targetX - currentX) > 0.4 || Math.abs(targetY - currentY) > 0.4) {
      cursorFrame = window.requestAnimationFrame(animateCursor);
    } else {
      cursorFrame = 0;
    }
  };
  window.addEventListener('pointermove', (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
    ambientStage.classList.add('jt-cursor-active');
    if (!cursorFrame) cursorFrame = window.requestAnimationFrame(animateCursor);
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => {
    ambientStage.classList.remove('jt-cursor-active');
  }, { passive: true });
}
