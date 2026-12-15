/* Small Business Kit home page: offline support and an install button.
 * No network requests, nothing saved. MIT License. */
(function () {
  'use strict';

  const btn = document.getElementById('installBtn');
  let prompt = null;

  // Chrome and Edge offer an install prompt; show our button only when they do.
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    prompt = e;
    if (btn) btn.hidden = false;
  });

  if (btn) {
    btn.addEventListener('click', async () => {
      if (!prompt) return;
      btn.hidden = true;
      prompt.prompt();
      try { await prompt.userChoice; } catch (_) { /* the person closed it */ }
      prompt = null;
    });
  }

  window.addEventListener('appinstalled', () => { if (btn) btn.hidden = true; });

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register('sw.js').catch(() => { /* offline support is optional */ });
  }
}());
