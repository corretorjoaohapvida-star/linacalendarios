'use strict';

const previewVideo = document.querySelector('.mini-video-frame video');
const playPreview = document.querySelector('.mini-video-play');

if (previewVideo && playPreview) {
  playPreview.hidden = false;
  playPreview.addEventListener('click', async () => {
    try {
      await previewVideo.play();
      previewVideo.focus();
    } catch {
      playPreview.textContent = '▶ Tentar reproduzir';
    }
  });
  previewVideo.addEventListener('playing', () => { playPreview.hidden = true; });
}
