/** Server-side environment access. Reading a missing required value fails loudly with its name. */

function required(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Missing environment variable ${name}`);
  return v;
}

export const env = {
  appUrl: () => (process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000').replace(/\/$/, ''),
  supabaseUrl: () => required('SUPABASE_URL'),
  supabaseServiceKey: () => required('SUPABASE_SERVICE_ROLE_KEY'),
  cashfreeAppId: () => required('CASHFREE_APP_ID'),
  cashfreeSecret: () => required('CASHFREE_SECRET_KEY'),
  cashfreeBaseUrl: () =>
    // CASHFREE_API_BASE is for automated tests against a stand-in server; leave it unset otherwise.
    process.env.CASHFREE_API_BASE ||
    (process.env.CASHFREE_ENV === 'production' ? 'https://api.cashfree.com/pg' : 'https://sandbox.cashfree.com/pg'),
  renderSecret: () => required('RENDER_SECRET'),
  chromePath: () => process.env.CHROME_EXECUTABLE_PATH || undefined,
  videoMusicUrl: () => process.env.VIDEO_MUSIC_URL || undefined,
  notifyWebhookUrl: () => process.env.NOTIFY_WEBHOOK_URL || undefined,
  metaPixelId: () => process.env.NEXT_PUBLIC_META_PIXEL_ID || undefined,
  metaCapiToken: () => process.env.META_CAPI_ACCESS_TOKEN || undefined,
  metaGraphVersion: () => process.env.META_GRAPH_VERSION || 'v21.0',
  creatomateKey: () => process.env.CREATOMATE_API_KEY || undefined,
  creatomateWebhookSecret: () => process.env.CREATOMATE_WEBHOOK_SECRET || undefined,
};
