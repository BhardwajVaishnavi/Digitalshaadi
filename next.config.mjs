/** @type {import('next').NextConfig} */
const chromiumBin = ['./node_modules/@sparticuz/chromium/bin/**'];
const ffmpegBin = ['./node_modules/ffmpeg-static/ffmpeg'];

/** Sent with every page. Keeps the site out of other sites' frames and limits what leaks in referrers. */
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig = {
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
  // Headless Chromium must stay outside the bundle so its binary can be found at runtime.
  serverExternalPackages: ['@sparticuz/chromium', 'puppeteer-core', 'ffmpeg-static'],
  // The routes that can trigger rendering need the Chromium binary traced into their function.
  outputFileTracingIncludes: {
    '/api/webhooks/cashfree': chromiumBin,
    '/order/[id]': chromiumBin,
    '/admin/orders/[id]': chromiumBin,
    '/order/[id]/edit': chromiumBin,
    '/order/[id]/invoice': chromiumBin,
    // The video function captures stills with Chromium and assembles them with ffmpeg.
    '/api/internal/video': [...chromiumBin, ...ffmpegBin],
  },
};

export default nextConfig;
