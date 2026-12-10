import type { Metadata } from 'next'

export const siteName = 'ASAP Pet Clinic'
export const siteDescription =
  'Klinik hewan di Pasirkoja, Bandung untuk pemeriksaan, vaksinasi, operasi, rawat inap, diagnostik, dan rehabilitasi hewan kesayangan.'
export const whatsappNumber = '6281111188936'
export const whatsappUrl = `https://wa.me/${whatsappNumber}`
export const clinicAddress = 'Ruko Gyan Plaza No B58, Jl. Terusan Pasirkoja, Kota Bandung'

export function getSiteUrl() {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL
  const deploymentHost =
    process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL
  const value = configuredUrl ?? (deploymentHost ? `https://${deploymentHost}` : undefined)

  if (!value) return undefined

  try {
    return new URL(value.startsWith('http') ? value : `https://${value}`)
  } catch {
    return undefined
  }
}

export function createPageMetadata(title: string, description: string, path: string): Metadata {
  const siteUrl = getSiteUrl()

  return {
    title,
    description,
    ...(siteUrl ? { alternates: { canonical: new URL(path, siteUrl) } } : {}),
  }
}

export const weeklyHours = [
  { day: 'Senin–Jumat', hours: '08.00–19.00', lastArrival: '18.00' },
  { day: 'Sabtu', hours: '08.00–16.00', lastArrival: '15.00' },
  { day: 'Minggu', hours: '08.00–12.00', lastArrival: '11.00' },
]
