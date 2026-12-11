// Uploaded project images are shown first; remaining SVGs are fallback placeholders.
    // Each project image panel rotates through the available images every five seconds.
    const imageFiles = [
      'site-images/image1.webp',
      'site-images/image2.webp',
      ...Array.from({ length: 17 }, (_, index) => `site-images/image${index + 3}.png`),
      ...Array.from({ length: 3 }, (_, index) => `site-images/image-${index + 18}.svg`)
    ];

    document.querySelectorAll('[data-image-rotation]').forEach((panel, panelIndex) => {
      const image = document.createElement('img');
      image.alt = 'Joes Technologies project showcase';
      image.loading = 'lazy';
      panel.appendChild(image);

      let currentIndex = panelIndex;
      let rotationTimer;

      function showNextAvailableImage() {
        let checked = 0;

        function tryNext() {
          if (checked >= imageFiles.length) return;
          const file = imageFiles[currentIndex % imageFiles.length];
          currentIndex = (currentIndex + 1) % imageFiles.length;
          checked += 1;

          const candidate = new Image();
          candidate.onload = () => {
            image.src = file;
            image.classList.add('is-visible');
            panel.classList.add('has-image');
            rotationTimer = window.setTimeout(showNextAvailableImage, 5000);
          };
          candidate.onerror = tryNext;
          candidate.src = file;
        }

        tryNext();
      }

      showNextAvailableImage();
    });
