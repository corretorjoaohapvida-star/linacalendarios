'use strict';

const previewVideo = document.querySelector('.mini-video-frame video');
const playPreview = document.querySelector('.mini-video-play');
const previewEnd = document.querySelector('.mini-video-end');
const replayPreview = document.querySelector('.mini-video-replay');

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
  previewVideo.addEventListener('playing', () => {
    playPreview.hidden = true;
    if (previewEnd) previewEnd.hidden = true;
  });

  if (previewEnd && replayPreview) {
    previewVideo.addEventListener('ended', () => {
      const focusWasOnVideo = document.activeElement === previewVideo;
      previewEnd.hidden = false;
      previewVideo.controls = false;
      if (document.fullscreenElement === previewVideo) {
        document.exitFullscreen().catch(() => {});
      } else if (previewVideo.webkitDisplayingFullscreen) {
        previewVideo.webkitExitFullscreen();
      }
      if (focusWasOnVideo) previewEnd.querySelector('a').focus({preventScroll: true});
    });

    replayPreview.addEventListener('click', async () => {
      previewVideo.currentTime = 0;
      previewVideo.controls = true;
      try {
        await previewVideo.play();
        previewVideo.focus();
      } catch {
        previewEnd.hidden = true;
        playPreview.hidden = false;
        playPreview.focus();
      }
    });
  }
}
