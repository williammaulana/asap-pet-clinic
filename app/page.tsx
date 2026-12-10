import Image from 'next/image'
import Link from 'next/link'
import { BookingCta } from '@/components/booking-cta'
import { createPageMetadata, weeklyHours } from '@/lib/site'

export const metadata = createPageMetadata(
  'Klinik Hewan di Bandung untuk Anjing dan Kucing',
  'ASAP Pet Clinic di Pasirkoja, Bandung menyediakan pemeriksaan, vaksinasi, operasi, diagnostik, rawat inap, dan rehabilitasi hewan.',
  '/',
)

const careOptions = [
  { eyebrow: '01 / MEDIS', title: 'Pemeriksaan & konsultasi', text: 'Mulai dari pemeriksaan kesehatan rutin hingga penanganan saat hewan peliharaan sedang tidak sehat.', href: '/layanan' },
  { eyebrow: '02 / DIAGNOSTIK', title: 'Laboratorium & pencitraan', text: 'Pemeriksaan laboratorium, X-ray, USG, dan EKG membantu dokter mengevaluasi kondisi pasien.', href: '/fasilitas' },
  { eyebrow: '03 / PEMULIHAN', title: 'Rehabilitasi hewan', text: 'Akupunktur, terapi laser, water treadmill, dan pet pool untuk mendukung latihan serta pemulihan.', href: '/layanan' },
]

export default function HomePage() {
  return (
    <main id="main-content">
      <div className="pet-marquee" aria-label="Layanan ASAP Pet Clinic">
        <p className="sr-only">Layanan: konsultasi dokter, vaksinasi, diagnostik, operasi, dan rehabilitasi hewan.</p>
        <div className="pet-marquee-window" aria-hidden="true">
          <div className="pet-marquee-track">
            {[0, 1].map((copy) => (
              <span className="pet-marquee-group" key={copy}>
                <span>Konsultasi dokter</span><i /><span>Vaksinasi</span><i /><span>Diagnostik</span><i /><span>Operasi</span><i /><span>Rehabilitasi hewan</span><i />
              </span>
            ))}
          </div>
        </div>
      </div>
      <section className="hero">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Klinik hewan · Bandung</p>
            <h1 className="display">Perawatan yang terasa seperti keluarga.</h1>
            <p className="lead">Layanan medis dan rehabilitasi hewan kesayangan, dengan perhatian pada setiap tahap perawatannya.</p>
            <div className="hero-actions">
              <Link className="button" href="/reservasi">Buat reservasi</Link>
              <Link className="button button-secondary" href="/layanan">Jelajahi layanan</Link>
            </div>
            <p className="hero-caption"><span className="status-dot" aria-hidden="true" /> Berlokasi di Pasirkoja, Kota Bandung</p>
          </div>
          <div>
            <div className="hero-photo">
              <Image src="/images/gedung.jpg" alt="Gedung ASAP Pet Clinic di Bandung" fill priority sizes="(max-width: 760px) 100vw, 52vw" />
            </div>
            <p className="hero-caption">ASAP Pet Clinic · Ruko Gyan Plaza, Pasirkoja</p>
          </div>
        </div>
      </section>

      <section className="section surface">
        <div className="shell">
          <div className="section-intro">
            <div>
              <p className="eyebrow">Dukungan menyeluruh</p>
              <h2 className="section-title">Satu tempat untuk kesehatan dan pemulihan.</h2>
            </div>
            <p className="lead">Dari konsultasi dokter sampai pemeriksaan penunjang dan terapi rehabilitasi.</p>
          </div>
          <div className="card-grid">
            {careOptions.map((item) => (
              <article className="service-card" key={item.title}>
                <p className="card-kicker">{item.eyebrow}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <Link className="arrow-link" href={item.href}>Pelajari layanan <span aria-hidden="true">→</span></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell split">
          <div className="editorial-image">
            <Image src="/images/gedung.png" alt="Fasilitas ASAP Pet Clinic" fill sizes="(max-width: 760px) 100vw, 48vw" />
          </div>
          <div className="text-stack">
            <p className="eyebrow">ASAP Pet Clinic</p>
            <h2 className="section-title">Dirintis sejak 2010. Terus merawat dengan sepenuh hati.</h2>
            <p>ASAP Pet Clinic hadir untuk mendukung kesehatan dan kualitas hidup hewan melalui layanan medis, fasilitas penunjang, serta rehabilitasi dalam satu tempat.</p>
            <p>Fasilitas terbaru klinik dibuka pada Januari 2026 di Pasirkoja, Bandung.</p>
            <Link className="arrow-link" href="/tentang">Kenali klinik kami <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="section-sm surface">
        <div className="shell">
          <div className="section-intro">
            <div>
              <p className="eyebrow">Rencanakan kunjungan</p>
              <h2 className="section-title">Jam operasional klinik.</h2>
            </div>
            <Link className="arrow-link" href="/jam-buka">Informasi lengkap <span aria-hidden="true">→</span></Link>
          </div>
          <div className="hours-strip">
            {weeklyHours.map((item) => (
              <div className="hours-item" key={item.day}>
                <span>{item.day}</span>
                <strong>{item.hours}</strong>
              </div>
            ))}
          </div>
          <p className="hero-caption">Kedatangan terakhir: 1 jam sebelum klinik tutup.</p>
        </div>
      </section>

      <BookingCta />
    </main>
  )
}
