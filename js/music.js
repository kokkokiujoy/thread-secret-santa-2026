/* Background song, looping, with a round mute / sound button.
   Browsers block sound until the visitor interacts with the page, so if
   autoplay is refused the song starts on their first tap, click or key. */
(function () {
  const audio = document.getElementById('song');
  const btn = document.getElementById('soundBtn');
  const KEY = 'ss-thread-muted';
  let muted = false;
  try { muted = localStorage.getItem(KEY) === '1'; } catch (e) {}
  audio.volume = 0.5;

  function render() {
    const on = !muted && !audio.paused;
    btn.classList.toggle('is-on', on);
    btn.classList.toggle('is-waiting', !muted && audio.paused);
    btn.setAttribute('aria-pressed', String(!muted));
    btn.setAttribute('aria-label', muted ? 'Turn music on' : 'Mute music');
    btn.title = muted ? 'Turn music on' : (audio.paused ? 'Tap anywhere to start the music' : 'Mute music');
  }

  function tryPlay() {
    if (muted) return;
    const p = audio.play();
    if (p && p.catch) p.catch(() => {}).finally(render);
  }

  function firstInteraction(e) {
    if (btn.contains(e.target)) return; // the button handles itself
    tryPlay();
    if (!audio.paused || muted) removeListeners();
  }
  const evs = ['pointerdown', 'keydown', 'touchstart'];
  function removeListeners() { evs.forEach(ev => removeEventListener(ev, firstInteraction, true)); }
  evs.forEach(ev => addEventListener(ev, firstInteraction, true));

  btn.addEventListener('click', () => {
    if (muted || audio.paused) {
      muted = false;
      audio.muted = false;
      tryPlay();
    } else {
      muted = true;
      audio.pause();
    }
    try { localStorage.setItem(KEY, muted ? '1' : '0'); } catch (e) {}
    render();
  });

  audio.addEventListener('play', render);
  audio.addEventListener('pause', render);
  render();
  tryPlay();
})();
