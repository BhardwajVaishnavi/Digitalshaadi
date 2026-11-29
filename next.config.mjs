/** @type {import('next').NextConfig} */
const chromiumBin = ['./node_modules/@sparticuz/chromium/bin/**'];

const nextConfig = {
  // Headless Chromium must stay outside the bundle so its binary can be found at runtime.
  serverExternalPackages: ['@sparticuz/chromium', 'puppeteer-core'],
  // The routes that can trigger rendering need the Chromium binary traced into their function.
  outputFileTracingIncludes: {
    '/api/webhooks/cashfree': chromiumBin,
    '/order/[id]': chromiumBin,
    '/admin/orders/[id]': chromiumBin,
  },
};

export default nextConfig;
