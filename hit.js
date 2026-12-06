// Cookieless page-view counter: sends the page path and the referring site's domain, nothing else.
// Needs config.js first. Skips automated browsers and local previews.
window.cbHit = (path) => {
  try {
    if (navigator.webdriver || !/compliancebell\.com$/.test(location.hostname)) return;
    let ref = '';
    try { const h = new URL(document.referrer).hostname; if (h && h !== location.hostname) ref = h.replace(/^www\./, ''); } catch { /* no referrer */ }
    fetch(`${CONFIG.supabaseUrl}/rest/v1/rpc/ss_hit`, {
      method: 'POST', keepalive: true,
      headers: { apikey: CONFIG.anonKey, authorization: `Bearer ${CONFIG.anonKey}`, 'content-type': 'application/json' },
      body: JSON.stringify({ p_path: path, p_ref: ref }),
    }).catch(() => {});
  } catch { /* never break the page */ }
};
window.cbHit(location.pathname.replace(/\/index\.html$/, '/'));
