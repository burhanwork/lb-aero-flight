(() => {
  const video = document.getElementById('training-promo-video');
  const button = document.querySelector('.training-promo-play');
  if (!video || !button) return;
  video.controls = false;
  button.hidden = false;
  button.addEventListener('click', () => {
    if (video.ended) video.currentTime = 0;
    video.play().catch(() => { button.hidden = false; });
  });
  video.addEventListener('play', () => {
    video.controls = true;
    button.hidden = true;
  });
  video.addEventListener('ended', () => {
    video.controls = false;
    button.hidden = false;
  });
  video.addEventListener('error', () => {
    video.controls = true;
    button.hidden = true;
  });
})();
