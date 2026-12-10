import Image from 'next/image'
import { BookingCta } from '@/components/booking-cta'
import { PageIntro } from '@/components/page-intro'
import { createPageMetadata } from '@/lib/site'

export const metadata = createPageMetadata(
  'Tentang ASAP Pet Clinic',
  'Kenali perjalanan dan komitmen ASAP Pet Clinic dalam merawat hewan kesayangan di Pasirkoja, Bandung sejak 2010.',
  '/tentang',
)

const values = [
  ['Kepedulian', 'Mengutamakan kesejahteraan dan kenyamanan setiap pasien.'],
  ['Profesionalisme', 'Bertanggung jawab dan mengedepankan kompetensi dalam pelayanan.'],
  ['Perbaikan berkelanjutan', 'Mengembangkan kualitas layanan, fasilitas, dan standar perawatan.'],
  ['Integritas', 'Menjunjung komunikasi yang jujur dan transparan bersama pawrents.'],
]

export default function AboutPage() {
  return (
    <main id="main-content">
      <PageIntro eyebrow="Tentang kami" title="Lebih dari sekadar perawatan medis." description="ASAP Pet Clinic mendampingi kesehatan hewan melalui pelayanan medis, fasilitas penunjang, dan rehabilitasi yang terintegrasi." />
      <section className="section surface">
        <div className="shell split">
          <div className="text-stack">
            <p className="eyebrow">Perjalanan klinik</p>
            <h2 className="section-title">Tumbuh bersama keluarga dan sahabat berbulu.</h2>
            <p>ASAP Pet Clinic dirintis sejak 2010. Seiring berkembangnya kebutuhan perawatan hewan, fasilitas terbaru klinik dibuka pada Januari 2026.</p>
            <p>Kami percaya perhatian, penjelasan yang jelas, dan dukungan medis yang tepat membantu pawrents mengambil keputusan dengan lebih tenang.</p>
          </div>
          <div className="editorial-image">
            <Image src="/images/gedung.png" alt="Gedung terbaru ASAP Pet Clinic di Pasirkoja" fill sizes="(max-width: 760px) 100vw, 48vw" />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="shell">
          <div className="section-intro">
            <div><p className="eyebrow">Prinsip perawatan</p><h2 className="section-title">Hal yang kami jaga di setiap kunjungan.</h2></div>
          </div>
          <div className="card-grid">
            {values.map(([title, text], index) => (
              <article className="service-card" key={title}>
                <p className="card-kicker">PRINSIP 0{index + 1}</p>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <BookingCta />
    </main>
  )
}
