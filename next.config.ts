import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        ],
      },
    ]
  },
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/layanan.html', destination: '/layanan', permanent: true },
      { source: '/tentang.html', destination: '/tentang', permanent: true },
      { source: '/fasilitas.html', destination: '/fasilitas', permanent: true },
      { source: '/dokter.html', destination: '/dokter', permanent: true },
      { source: '/testimoni.html', destination: '/testimoni', permanent: true },
      { source: '/harga.html', destination: '/harga', permanent: true },
      { source: '/jam-buka.html', destination: '/jam-buka', permanent: true },
      { source: '/kontak.html', destination: '/kontak', permanent: true },
      { source: '/reservasi.html', destination: '/reservasi', permanent: true },
    ]
  },
}

export default nextConfig
