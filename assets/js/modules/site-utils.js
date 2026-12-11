document.getElementById('year').textContent = new Date().getFullYear();

    // Keep section navigation working without leaving a fragment in the address bar.
    function cleanSectionHash() {
      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    }
    window.addEventListener('hashchange', cleanSectionHash);
    window.addEventListener('load', () => {
      if (window.location.hash) window.setTimeout(cleanSectionHash, 0);
    });
