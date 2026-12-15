// Count a visible visit only on the published research page.
(() => {
  const page = 'https://laifangnong1.github.io/laifangnong1/';
  if (location.origin + location.pathname.replace(/\/index\.html$/, '/') !== page ||
      navigator.globalPrivacyControl || navigator.doNotTrack === '1' ||
      window.doNotTrack === '1' || window.top !== window.self) return;

  function countWhenVisible() {
    if (document.visibilityState !== 'visible') return;
    document.removeEventListener('visibilitychange', countWhenVisible);

    // A constant URL and generic device label keep query strings and device
    // categories out of the report. LibreCounter derives the country at receipt.
    const endpoint = new URL('https://librecounter.org/count');
    endpoint.searchParams.set('url', page);
    endpoint.searchParams.set('userAgent', 'anonymous');
    fetch(endpoint, {
      mode: 'no-cors',
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      cache: 'no-store',
      keepalive: true
    }).catch(() => {}); // The page works even when analytics are blocked.
  }

  document.addEventListener('visibilitychange', countWhenVisible);
  countWhenVisible();
})();
