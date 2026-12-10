import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BookingCta } from '@/components/booking-cta'
import { MarkdownContent } from '@/components/markdown-content'
import { PageIntro } from '@/components/page-intro'
import { getPublishedEntry } from '@/lib/cms'
import { createPageMetadata, whatsappUrl } from '@/lib/site'

export const metadata: Metadata = createPageMetadata(
  'Dokter Hewan ASAP Pet Clinic Bandung',
  'Kenali dokter hewan ASAP Pet Clinic di Bandung, dengan minat pada penyakit dalam, kulit, kedokteran kucing, pencitraan, dan rehabilitasi.',
  '/dokter',
)

export default async function DoctorsPage() {
  const doctors = await getPublishedEntry('doctors')
  if (!doctors) notFound()

  return (
    <main id="main-content">
      <PageIntro eyebrow="Tim medis" title="Dokter yang mendampingi setiap langkah perawatan." description="Tim dokter hewan ASAP Pet Clinic merawat pasien dengan pendekatan profesional dan penuh perhatian." />
      <section className="section surface">
        <div className="shell content-layout">
          <MarkdownContent markdown={doctors.body} />
          <aside className="info-panel">
            <p className="eyebrow">Jadwal praktik</p>
            <h2>Tanyakan jadwal terbaru.</h2>
            <p>Jadwal dokter dapat berubah. Hubungi klinik sebelum kunjungan untuk memastikan ketersediaan.</p>
            <a className="button" href={`${whatsappUrl}?text=${encodeURIComponent('Halo ASAP Pet Clinic, saya ingin menanyakan jadwal praktik dokter.')}`} target="_blank" rel="noopener noreferrer">Tanya via WhatsApp</a>
          </aside>
        </div>
      </section>
      <BookingCta />
    </main>
  )
}
