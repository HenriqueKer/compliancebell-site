// Public config (safe to expose: the publishable key can only call the ss_request_scan / ss_scan_status RPCs).
window.CONFIG = {
  brand: 'SiteScan',
  supabaseUrl: 'https://wgxqweltpvypxolzoxvr.supabase.co',
  anonKey: 'sb_publishable_IrfVZkW2aebndhx3cGnToQ_CpJ4nKoi',
  // Monthly monitoring checkout (Paddle.js overlay). Leave paddleToken or monitorPriceId empty and
  // monitor.html shows "not open yet" instead of a checkout.
  paddleToken: '',            // Paddle → Developer tools → Authentication → Client-side token (live_…)
  paddleEnv: 'production',    // or 'sandbox' for tests
  monitorPriceId: '',         // pri_… of the monthly monitoring price
  monitorPriceLabel: '',      // e.g. '$19 / month per site'
  monitorPages: 25,
};
