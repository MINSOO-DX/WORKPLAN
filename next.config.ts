// import type { NextConfig } from 'next';

// const contentSecurityPolicy = [
//   "default-src 'self'",
//   "base-uri 'self'",
//   "img-src 'self' data: blob:",
//   "font-src 'self' data:",
//   "script-src 'self'",
//   "style-src 'self' 'unsafe-inline'",
//   "connect-src 'self'",
//   "object-src 'none'",
//   "form-action 'self'",
//   "frame-ancestors 'none'",
//   'upgrade-insecure-requests',
// ].join('; ');

// const securityHeaders = [
//   { key: 'Content-Security-Policy', value: contentSecurityPolicy },
//   { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
//   { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
//   { key: 'X-Frame-Options', value: 'DENY' },
//   { key: 'X-Content-Type-Options', value: 'nosniff' },
//   { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
//   { key: 'Cross-Origin-Resource-Policy', value: 'same-origin' },
//   { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains; preload' },
// ];

// const nextConfig: NextConfig = {
//   reactStrictMode: true,
//   poweredByHeader: false,
//   compress: true,
//   compiler: {
//     styledComponents: true,
//   },
//   async redirects() {
//     return [
//       { source: '/Main', destination: '/main', permanent: false },
//       { source: '/TaskMain', destination: '/task-main', permanent: false },
//       { source: '/Task', destination: '/task', permanent: false },
//       { source: '/TaskDetail', destination: '/task-detail', permanent: false },
//       { source: '/Dashboard', destination: '/dashboard', permanent: false },
//       { source: '/DX_VIEW', destination: '/dx-view', permanent: false },
//     ];
//   },
//   async headers() {
//     return [
//       {
//         source: '/:path*',
//         headers: securityHeaders,
//       },
//     ];
//   },
// };

// export default nextConfig;
import type { NextConfig } from 'next';

const isDev = process.env.NODE_ENV === 'development';

const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  `style-src 'self' 'unsafe-inline'`,
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self' ws: wss:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');

const nextConfig: NextConfig = {
  reactStrictMode: true,
  compiler: {
    styledComponents: true,
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: contentSecurityPolicy,
          },
        ],
      },
    ];
  },
};

export default nextConfig;