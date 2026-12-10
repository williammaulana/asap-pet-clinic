import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BookingCta } from '@/components/booking-cta'
import { MarkdownContent } from '@/components/markdown-content'
import { PageIntro } from '@/components/page-intro'
import { getPublishedEntry } from '@/lib/cms'
import { createPageMetadata } from '@/lib/site'

export const metadata: Metadata = createPageMetadata(
  'Layanan Klinik Hewan Bandung',
  'Pemeriksaan dokter hewan, vaksinasi, operasi, laboratorium, X-ray, USG, rawat inap, dan rehabilitasi di ASAP Pet Clinic Bandung.',
  '/layanan',
)

export default async function ServicesPage() {
  const services = await getPublishedEntry('services')
  if (!services) notFound()

  return (
    <main id="main-content">
      <PageIntro eyebrow="Layanan" title="Perawatan hewan, dari pemeriksaan hingga pemulihan." description="Berbagai layanan kesehatan dan perawatan hewan yang didukung tim profesional serta fasilitas penunjang medis di Pasirkoja, Bandung." />
      <section className="section surface">
        <div className="shell content-layout">
          <MarkdownContent markdown={services.body} />
          <aside className="info-panel">
            <p className="eyebrow">Jadwalkan kunjungan</p>
            <h2>Butuh bantuan dokter hewan?</h2>
            <p>Hubungi klinik untuk informasi layanan, jadwal dokter, atau kebutuhan pasien.</p>
            <a className="button" href="/reservasi">Buat reservasi</a>
          </aside>
        </div>
      </section>
      <BookingCta title="Ada yang ingin ditanyakan?" description="Hubungi tim kami untuk berdiskusi tentang layanan yang sesuai bagi hewan kesayangan Anda." />
    </main>
  )
}
