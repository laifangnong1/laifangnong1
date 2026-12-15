// Count a visible visit only on the published research page.
(() => {
  const page = new URL('https://laifangnong1.github.io/laifangnong1/');
  if (location.origin + location.pathname.replace(/\/index\.html$/, '/') !== page.href ||
      navigator.globalPrivacyControl || navigator.doNotTrack === '1' ||
      window.doNotTrack === '1' || window.top !== window.self) return;

  function countWhenVisible() {
    if (document.visibilityState !== 'visible') return;
    document.removeEventListener('visibilitychange', countWhenVisible);

    // No cookies, referrer, query string or fragment goes to either service.
    const request = {
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      cache: 'no-store',
      keepalive: true
    };

    // Public report. Use a generic label for LibreCounter's device breakdown.
    const endpoint = new URL('https://librecounter.org/count');
    endpoint.searchParams.set('url', page.href);
    endpoint.searchParams.set('userAgent', 'anonymous');
    fetch(endpoint, { ...request, mode: 'no-cors' }).catch(() => {});

    // Private report. This public site ID can submit views but cannot read them.
    fetch('https://gateway.umami.is/api/send', {
      ...request,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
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
