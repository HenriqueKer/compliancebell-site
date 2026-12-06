// Public config (safe to expose: the publishable key can only call the ss_request_scan / ss_scan_status RPCs).
window.CONFIG = {
  brand: 'Compliancebell',
  supabaseUrl: 'https://wgxqweltpvypxolzoxvr.supabase.co',
  anonKey: 'sb_publishable_IrfVZkW2aebndhx3cGnToQ_CpJ4nKoi',
  // Monthly monitoring checkout (Paddle.js overlay). Leave paddleToken or monitorPriceId empty and
  // monitor.html shows "not open yet" instead of a checkout.
  paddleToken: 'live_52fbdf4dd75f112fa917d8d9d04',            // Paddle → Developer tools → Authentication → Client-side token (live_…)
  paddleEnv: 'production',    // or 'sandbox' for tests
  monitorPriceId: 'pri_01m94df7njmvmktw2yf1sk8p0t',         // pri_… of the monthly monitoring price
  monitorPriceLabel: '$19 / month per site',
  monitorPages: 25,
  // One-time full-site audit (Paddle.js overlay, one-time price). Empty auditPriceId = audit.html says "not open yet".
  auditPriceId: 'pri_01m96n1th36zrcv0xxy294psrf',
  auditPriceLabel: '$49, one-time payment',
  auditPages: 30,
};
