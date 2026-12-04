/** @type {import('next').NextConfig} */
const ADMIN_ORIGIN = (process.env.ADMIN_ORIGIN || 'https://admin.globle-trade.com').replace(/\/+$/, '')

const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      { source: '/admin', destination: `${ADMIN_ORIGIN}/admin` },
      { source: '/admin/:path*', destination: `${ADMIN_ORIGIN}/admin/:path*` },
      { source: '/api/public/:path*', destination: `${ADMIN_ORIGIN}/api/public/:path*` },
    ]
  },
}

export default nextConfig
