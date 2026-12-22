// The original image link remains usable without JavaScript or dialog support.
(() => {
  const details = document.querySelector('.pilot-info');
  details.addEventListener('toggle', () => {
    if (details.open) details.scrollIntoView({ block: 'nearest' });
  });

  const viewer = document.querySelector('.poster-viewer');
  if (!viewer?.showModal) return;

  const panel = viewer.querySelector('.poster-scroll');
  const toggle = viewer.querySelector('.poster-size');
  const poster = document.querySelector('.pilot-flyer img');
  const image = poster.cloneNode();
  panel.append(image);

  function setSize(fit, x = 0.5, y = 0.5) {
    panel.classList.toggle('fit', fit);
    toggle.textContent = fit ? 'Zoom in' : 'Fit to screen';
    panel.scrollLeft = x * image.offsetWidth - panel.clientWidth / 2;
    panel.scrollTop = y * image.offsetHeight - panel.clientHeight / 2;
  }

  for (const link of document.querySelectorAll('.pilot-flyer, .flyer-zoom')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const box = poster.getBoundingClientRect();
      const point = event.detail && event.target === poster
        ? [(event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height]
        : [0.5, 0.5];
      viewer.showModal();
      setSize(link.classList.contains('flyer-zoom'), ...point);
    });
  }

  toggle.addEventListener('click', () => setSize(!panel.classList.contains('fit')));
  image.addEventListener('click', event => {
    if (!panel.classList.contains('fit')) return setSize(true);
    // Account for the empty space around the fitted image on portrait screens.
    const box = image.getBoundingClientRect();
    const scale = Math.min(box.width / image.naturalWidth, box.height / image.naturalHeight);
    const x = (event.clientX - box.left - box.width / 2) / (image.naturalWidth * scale);
    const y = (event.clientY - box.top - box.height / 2) / (image.naturalHeight * scale);
    setSize(false, x + 0.5, y + 0.5);
  });
})();
