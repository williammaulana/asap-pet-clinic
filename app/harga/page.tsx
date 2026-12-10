import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BookingCta } from '@/components/booking-cta'
import { MarkdownContent } from '@/components/markdown-content'
import { PageIntro } from '@/components/page-intro'
import { getPublishedEntry } from '@/lib/cms'
import { createPageMetadata, whatsappUrl } from '@/lib/site'

export const metadata: Metadata = createPageMetadata(
  'Daftar Harga Klinik Hewan Bandung',
  'Informasi biaya pemeriksaan, vaksinasi anjing dan kucing, sterilisasi, scaling, dan X-ray di ASAP Pet Clinic Bandung.',
  '/harga',
)

export default async function PricingPage() {
  const pricing = await getPublishedEntry('pricing')
  if (!pricing) notFound()

  return (
    <main id="main-content">
      <PageIntro eyebrow="Informasi biaya" title="Daftar harga layanan klinik." description="Rincian biaya pemeriksaan, vaksinasi, dan tindakan medis. Harga dapat berubah; konfirmasi kembali dengan klinik sebelum kunjungan." />
      <section className="section surface">
        <div className="shell content-layout">
          <MarkdownContent markdown={pricing.body} />
          <aside className="info-panel">
            <p className="eyebrow">Konfirmasi biaya</p>
            <h2>Butuh rincian lebih lanjut?</h2>
            <p>Hubungi tim klinik untuk estimasi tindakan, obat, dan pemeriksaan penunjang.</p>
            <a className="button" href={`${whatsappUrl}?text=${encodeURIComponent('Halo ASAP Pet Clinic, saya ingin menanyakan daftar harga layanan.')}`} target="_blank" rel="noopener noreferrer">Tanya biaya via WhatsApp</a>
          </aside>
        </div>
      </section>
      <BookingCta title="Jadwalkan pemeriksaan." description="Jika sudah siap, buat reservasi untuk kunjungan Anda." />
    </main>
  )
}
