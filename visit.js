// Lightweight passive visit beacon shared across public pages (single source of truth).
(function () {
  try {
    const rawPath = window.location.pathname || '/';
    if (rawPath.indexOf('/admin') === 0) return;

    const ua = navigator.userAgent || '';
    let inAppBrowser = 'standard';
    if (/Line\//i.test(ua)) inAppBrowser = 'LINE';
    else if (/FBAN|FBAV/i.test(ua)) inAppBrowser = 'Facebook';
    else if (/Instagram/i.test(ua)) inAppBrowser = 'Instagram';
    else if (/MicroMessenger/i.test(ua)) inAppBrowser = 'WeChat';

    const params = new URLSearchParams(window.location.search || '');
    const queryRef = (params.get('ref') || '').slice(0, 64) || null;

    const payload = {
      path: rawPath,
      query_ref: queryRef,
      in_app_browser: inAppBrowser,
      platform: (navigator.platform || '').slice(0, 64),
      language: (navigator.language || '').slice(0, 32),
      screen: window.screen ? `${window.screen.width}x${window.screen.height}` : '',
      viewport: `${window.innerWidth}x${window.innerHeight}`,
      referrer: (document.referrer || '').slice(0, 240),
    };

    fetch('/api/visit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(function () {});
  } catch {}
})();
