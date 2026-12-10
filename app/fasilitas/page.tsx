import Image from 'next/image'
import { BookingCta } from '@/components/booking-cta'
import { PageIntro } from '@/components/page-intro'
import { createPageMetadata } from '@/lib/site'

export const metadata = createPageMetadata(
  'Fasilitas Klinik Hewan di Bandung',
  'Lihat fasilitas pemeriksaan, laboratorium, radiologi, rawat inap, dan rehabilitasi di ASAP Pet Clinic, Pasirkoja.',
  '/fasilitas',
)

const facilities = [
  ['Layanan pasien', 'Area registrasi, ruang tunggu, poliklinik, ruang tindakan, ruang persiapan operasi, dan ruang pemulihan.'],
  ['Rawat inap', 'Ruang perawatan dan ruang isolasi untuk pasien yang membutuhkan pemantauan lanjutan.'],
  ['Diagnostik', 'Fasilitas laboratorium, pemeriksaan darah, feses dan urin, X-ray, USG, serta EKG.'],
  ['Rehabilitasi', 'Pusat rehabilitasi dengan water treadmill, pet pool, dan area terapi.'],
  ['Kebutuhan harian', 'Apotek hewan, pet store, grooming, serta layanan informasi bagi pawrents.'],
]

export default function FacilitiesPage() {
  return (
    <main id="main-content">
      <PageIntro eyebrow="Fasilitas" title="Ruang yang mendukung perawatan lebih menyeluruh." description="Fasilitas klinik dirancang untuk membantu proses pemeriksaan, diagnosis, perawatan, hingga rehabilitasi hewan kesayangan." />
      <section className="section surface">
        <div className="shell split">
          <div className="editorial-image">
            <Image src="/images/gedung.jpg" alt="Gedung ASAP Pet Clinic" fill sizes="(max-width: 760px) 100vw, 48vw" />
          </div>
          <div className="text-stack">
            <p className="eyebrow">Pasirkoja, Bandung</p>
            <h2 className="section-title">Fasilitas medis dan rehabilitasi dalam satu lokasi.</h2>
            <p>Area pelayanan mencakup pendaftaran, pemeriksaan, tindakan medis, diagnostik, rawat inap, dan terapi rehabilitasi.</p>
            <p><a className="arrow-link" href="https://www.google.com/maps/search/?api=1&query=ASAP+Pet+Clinic+Gyan+Plaza+Pasirkoja+Bandung" target="_blank" rel="noopener noreferrer">Lihat lokasi di Google Maps <span aria-hidden="true">↗</span></a></p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="shell">
          <div className="section-intro"><div><p className="eyebrow">Di dalam klinik</p><h2 className="section-title">Fasilitas untuk setiap tahap perawatan.</h2></div></div>
          <div className="card-grid">
            {facilities.map(([title, text], index) => (
              <article className="service-card" key={title}>
                <p className="card-kicker">AREA 0{index + 1}</p>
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
