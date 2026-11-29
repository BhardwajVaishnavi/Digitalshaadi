/** @type {import('next').NextConfig} */
const chromiumBin = ['./node_modules/@sparticuz/chromium/bin/**'];
const ffmpegBin = ['./node_modules/ffmpeg-static/ffmpeg'];

const nextConfig = {
  // Headless Chromium must stay outside the bundle so its binary can be found at runtime.
  serverExternalPackages: ['@sparticuz/chromium', 'puppeteer-core', 'ffmpeg-static'],
  // The routes that can trigger rendering need the Chromium binary traced into their function.
  outputFileTracingIncludes: {
    '/api/webhooks/cashfree': chromiumBin,
    '/order/[id]': chromiumBin,
    '/admin/orders/[id]': chromiumBin,
    // The video function captures stills with Chromium and assembles them with ffmpeg.
    '/api/internal/video': [...chromiumBin, ...ffmpegBin],
  },
};

export default nextConfig;
