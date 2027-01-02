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


// Follow a fine-pointer cursor with a restrained cyan/blue spotlight.
const cursorMotionQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
if (cursorMotionQuery.matches && !reducedMotionQuery.matches) {
  let cursorFrame = 0;
  let cursorX = 0;
  let cursorY = 0;
  const updateCursorGlow = () => {
    cursorFrame = 0;
    document.documentElement.style.setProperty('--jt-cursor-x', `${cursorX}px`);
    document.documentElement.style.setProperty('--jt-cursor-y', `${cursorY}px`);
    document.body.classList.add('jt-cursor-active');
  };
  window.addEventListener('pointermove', (event) => {
    cursorX = event.clientX;
    cursorY = event.clientY;
    if (!cursorFrame) cursorFrame = window.requestAnimationFrame(updateCursorGlow);
  }, { passive: true });
  window.addEventListener('pointerleave', () => {
    document.body.classList.remove('jt-cursor-active');
  }, { passive: true });
  window.addEventListener('pointerenter', () => {
    document.body.classList.add('jt-cursor-active');
  }, { passive: true });
}
