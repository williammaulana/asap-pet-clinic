import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BookingCta } from '@/components/booking-cta'
import { MarkdownContent } from '@/components/markdown-content'
import { PageIntro } from '@/components/page-intro'
import { getPublishedEntry } from '@/lib/cms'
import { createPageMetadata } from '@/lib/site'

export const metadata: Metadata = createPageMetadata(
  'Ulasan Pawrents ASAP Pet Clinic',
  'Baca pengalaman pemilik hewan yang pernah berkunjung dan mendapatkan perawatan di ASAP Pet Clinic, Bandung.',
  '/testimoni',
)

export default async function TestimonialsPage() {
  const testimonials = await getPublishedEntry('testimonials')
  if (!testimonials) notFound()

  return (
    <main id="main-content">
      <PageIntro eyebrow="Cerita pawrents" title="Perhatian kecil. Arti besar bagi mereka." description="Pengalaman pemilik hewan yang pernah berkunjung ke ASAP Pet Clinic." />
      <section className="section surface">
        <div className="shell content-layout">
          <MarkdownContent markdown={testimonials.body} />
          <aside className="info-panel">
            <p className="eyebrow">Untuk kunjungan berikutnya</p>
            <h2>Setiap pasien punya cerita.</h2>
            <p>Tim kami siap membantu merawat hewan kesayangan Anda.</p>
            <a className="button" href="/reservasi">Buat reservasi</a>
          </aside>
        </div>
      </section>
      <BookingCta />
    </main>
  )
}
