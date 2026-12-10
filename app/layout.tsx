import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { getSiteUrl, siteDescription, siteName, whatsappUrl, weeklyHours } from '@/lib/site'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })
const siteUrl = getSiteUrl()

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: 'Klinik Hewan Bandung | ASAP Pet Clinic',
    template: '%s | ASAP Pet Clinic',
  },
  description: siteDescription,
  applicationName: siteName,
  keywords: [
    'klinik hewan Bandung',
    'dokter hewan Pasirkoja',
    'vaksin kucing Bandung',
    'dokter hewan anjing Bandung',
    'rehabilitasi hewan Bandung',
    'ASAP Pet Clinic',
  ],
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    siteName,
    title: 'ASAP Pet Clinic — Klinik Hewan di Bandung',
    description: siteDescription,
    ...(siteUrl ? { images: [{ url: '/images/gedung.jpg', width: 1200, height: 800, alt: 'Gedung ASAP Pet Clinic di Bandung' }] } : {}),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ASAP Pet Clinic — Klinik Hewan di Bandung',
    description: siteDescription,
    ...(siteUrl ? { images: ['/images/gedung.jpg'] } : {}),
  },
  robots: { index: true, follow: true },
  icons: { icon: '/images/logo.png' },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
}

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'VeterinaryCare',
  name: siteName,
  description: siteDescription,
  ...(getSiteUrl() ? { url: getSiteUrl()?.toString() } : {}),
  telephone: '+62-811-1118-8936',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Ruko Gyan Plaza No B58, Jl. Terusan Pasirkoja',
    addressLocality: 'Bandung',
    addressRegion: 'Jawa Barat',
    addressCountry: 'ID',
  },
  openingHoursSpecification: weeklyHours.map((item, index) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: index === 0 ? ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] : index === 1 ? 'Saturday' : 'Sunday',
    opens: '08:00',
    closes: index === 0 ? '19:00' : index === 1 ? '16:00' : '12:00',
  })),
  sameAs: ['https://www.instagram.com/asap.petclinic'],
  image: getSiteUrl() ? new URL('/images/gedung.jpg', getSiteUrl()).toString() : undefined,
  hasMap: 'https://www.google.com/maps/search/?api=1&query=ASAP+Pet+Clinic+Gyan+Plaza+Pasirkoja+Bandung',
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+62-811-1118-8936',
    contactType: 'reservations',
    url: whatsappUrl,
    areaServed: 'Bandung, Indonesia',
    availableLanguage: ['Indonesian'],
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const safeStructuredData = JSON.stringify(structuredData).replace(/</g, '\\u003c')

  return (
    <html lang="id" className={`${geist.variable} ${geistMono.variable} bg-background`}>
      <body className="font-sans">
        <a className="skip-link" href="#main-content">Lewati ke konten utama</a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeStructuredData }} />
      </body>
    </html>
  )
}
