import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Content photos: Cloudinary (uploaded in the admin), Unsplash (seed data) or /public/assets.
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'res.cloudinary.com' },
    ],
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    qualities: [75, 80, 85],
  },
  async headers() {
    return [
      {
        source: '/assets/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }],
      },
    ];
  },
  async redirects() {
    // Old static-site URLs keep working.
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/:page(services|about|contact|blog).html', destination: '/:page', permanent: true },
      { source: '/blog/:slug.html', destination: '/blog/:slug', permanent: true },
    ];
  },
};

export default nextConfig;
