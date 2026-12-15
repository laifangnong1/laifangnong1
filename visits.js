// Count a visible visit only on the published research page.
(() => {
  const page = new URL('https://laifangnong1.github.io/laifangnong1/');
  if (location.origin + location.pathname.replace(/\/index\.html$/, '/') !== page.href ||
      navigator.globalPrivacyControl || navigator.doNotTrack === '1' ||
      window.doNotTrack === '1' || window.top !== window.self) return;

  function countWhenVisible() {
    if (document.visibilityState !== 'visible') return;
    document.removeEventListener('visibilitychange', countWhenVisible);

    // The site ID accepts views without granting access to the private report.
    // Send only the canonical path, without cookies, referrer or query strings.
    fetch('https://gateway.umami.is/api/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      cache: 'no-store',
      keepalive: true,
      body: JSON.stringify({
        type: 'event',
        payload: {
          website: '474633e3-5408-42de-ad0c-7f5023dbb934',
          hostname: page.hostname,
          url: page.pathname
        }
      })
    }).catch(() => {});
  }

  document.addEventListener('visibilitychange', countWhenVisible);
  countWhenVisible();
})();
