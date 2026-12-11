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
