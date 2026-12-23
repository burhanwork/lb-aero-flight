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
  const links = document.querySelectorAll(".flyer-zoom");
  const image = new Image(1280, 720);
  image.alt = "Original Team Zia 2028 race pilot recruitment poster";
  panel.append(image);

  function setSize(fit, x = 0.5, y = 0.5) {
    panel.classList.toggle('fit', fit);
    toggle.textContent = fit ? 'Zoom in' : 'Fit to screen';
    panel.scrollLeft = x * image.offsetWidth - panel.clientWidth / 2;
    panel.scrollTop = y * image.offsetHeight - panel.clientHeight / 2;
  }

  links.forEach(link => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (!image.hasAttribute('src')) image.src = link.href;
      viewer.showModal();
      setSize(true);
    });
  });

  toggle.addEventListener('click', () => setSize(!panel.classList.contains('fit')));
  image.addEventListener('click', event => {
    if (!image.naturalWidth) return;
    if (!panel.classList.contains('fit')) return setSize(true);
    // Account for the empty space around the fitted image on portrait screens.
    const box = image.getBoundingClientRect();
    const scale = Math.min(box.width / image.naturalWidth, box.height / image.naturalHeight);
    const x = (event.clientX - box.left - box.width / 2) / (image.naturalWidth * scale);
    const y = (event.clientY - box.top - box.height / 2) / (image.naturalHeight * scale);
    setSize(false, x + 0.5, y + 0.5);
  });
})();
