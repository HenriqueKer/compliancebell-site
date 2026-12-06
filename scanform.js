// Free-scan form, shared by the homepage, the guides and the tools. Needs config.js first and a #scan form with #url, #email, #msg.
// A tool page sets data-focus on the form ("gpc", "cookies", "a11y", "alt") so the result page shows that check first.
(() => {
  const $ = (s) => document.querySelector(s);
  document.querySelectorAll('[data-brand]').forEach((e) => { e.textContent = CONFIG.brand; });
  const form = $('#scan');
  if (!form) return;
  const ERR = { 'invalid email': 'Please check the e-mail address.', 'invalid url': 'Please enter a public website address, like yourstore.com.', 'rate limit': "You've reached today's limit of free scans. Try again tomorrow.", busy: 'Lots of scans right now. Please try again in an hour.' };
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const url = $('#url').value.trim(), email = $('#email').value.trim();
    const say = (t, ok) => { $('#msg').textContent = t; $('#msg').className = `msg ${ok ? 'ok' : 'bad'}`; };
    if (!/^(https?:\/\/)?[a-z0-9.-]+\.[a-z]{2,}(\/.*)?$/i.test(url)) return say(ERR['invalid url']);
    if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(email)) return say(ERR['invalid email']);
    const btn = form.querySelector('button'); btn.disabled = true; btn.classList.add('loading'); say('');
    try {
      const r = await fetch(`${CONFIG.supabaseUrl}/rest/v1/rpc/ss_request_scan`, { method: 'POST', headers: { apikey: CONFIG.anonKey, authorization: `Bearer ${CONFIG.anonKey}`, 'content-type': 'application/json' }, body: JSON.stringify({ p_url: url, p_email: email }) });
      const body = await r.json().catch(() => null);
      if (!r.ok) { const k = Object.keys(ERR).find((k) => String(body?.message ?? '').includes(k)); say(ERR[k] ?? 'Something went wrong. Please try again.'); }
      else {
        window.cbHit?.(`scan:${location.pathname.replace(/\/index\.html$/, '/')}`);
        const focus = form.dataset.focus ? `&focus=${encodeURIComponent(form.dataset.focus)}` : '';
        location.href = `/scan.html?t=${encodeURIComponent(body)}${focus}`;
        return;
      }
    } catch { say('No connection. Please try again.'); }
    btn.disabled = false; btn.classList.remove('loading');
  });
})();
