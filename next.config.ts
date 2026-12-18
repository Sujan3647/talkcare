import type { NextConfig } from 'next';

const isDev = process.env.NODE_ENV !== 'production';

// Every outside host the site loads from. Anything not listed is blocked,
// which stops injected scripts from loading or sending data elsewhere.
const csp = [
  "default-src 'self'",
  // 'unsafe-inline' is needed by Next.js bootstrap + Webflow/Lenis inline config.
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''} https://ajax.googleapis.com https://cdn.prod.website-files.com https://d3e54v103j8qbb.cloudfront.net https://unpkg.com`,
  "style-src 'self' 'unsafe-inline' https://cdn.prod.website-files.com fonts.googleapis.com",
  "font-src 'self' data: fonts.gstatic.com https://cdn.prod.website-files.com",
  "img-src 'self' data: blob: https://cdn.prod.website-files.com https://d3e54v103j8qbb.cloudfront.net https://*.supabase.co https://lh3.googleusercontent.com",
  "media-src 'self' https://cdn.prod.website-files.com",
  `connect-src 'self' https://*.supabase.co wss://*.supabase.co https://cdn.prod.website-files.com${isDev ? ' ws:' : ''}`,
  'frame-src https://lottie.host',
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://*.supabase.co",
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
  // Browsers only honour HSTS over HTTPS, so this is harmless on localhost.
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      // Never cache private pages or API responses in shared caches.
      { source: '/(account|admin|api)/:path*', headers: [{ key: 'Cache-Control', value: 'no-store' }] },
      { source: '/admin', headers: [{ key: 'Cache-Control', value: 'no-store' }, { key: 'X-Robots-Tag', value: 'noindex' }] },
    ];
  },
};

export default nextConfig;
