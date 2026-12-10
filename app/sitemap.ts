import type { MetadataRoute } from 'next'
import { getSiteUrl } from '@/lib/site'

const routes = [
  '/',
  '/layanan',
  '/tentang',
  '/fasilitas',
  '/dokter',
  '/testimoni',
  '/harga',
  '/jam-buka',
  '/kontak',
  '/reservasi',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl()
  if (!siteUrl) return []

  return routes.map((route) => ({
    url: new URL(route, siteUrl).toString(),
    changeFrequency: route === '/' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1 : route === '/reservasi' ? 0.9 : 0.7,
  }))
}
