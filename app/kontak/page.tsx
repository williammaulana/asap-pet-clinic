import { BookingCta } from '@/components/booking-cta'
import { PageIntro } from '@/components/page-intro'
import { clinicAddress, createPageMetadata, whatsappUrl, weeklyHours } from '@/lib/site'

export const metadata = createPageMetadata(
  'Kontak dan Lokasi Klinik Hewan Bandung',
  'Hubungi ASAP Pet Clinic melalui WhatsApp atau kunjungi klinik hewan kami di Ruko Gyan Plaza, Pasirkoja, Bandung.',
  '/kontak',
)

const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=ASAP+Pet+Clinic+Gyan+Plaza+Pasirkoja+Bandung'

export default function ContactPage() {
  return (
    <main id="main-content">
      <PageIntro eyebrow="Lokasi & kontak" title="Kami ada di Pasirkoja, Bandung." description="Hubungi tim klinik untuk informasi layanan dan jadwal kunjungan." />
      <section className="section surface">
        <div className="shell">
          <div className="card-grid">
            <article className="service-card"><p className="card-kicker">ALAMAT</p><h2>Datang ke klinik</h2><p>{clinicAddress}</p><a className="arrow-link" href={mapsUrl} target="_blank" rel="noopener noreferrer">Buka Google Maps <span aria-hidden="true">↗</span></a></article>
            <article className="service-card"><p className="card-kicker">WHATSAPP</p><h2>Hubungi kami</h2><p>+62 811 1118 8936</p><a className="arrow-link" href={whatsappUrl} target="_blank" rel="noopener noreferrer">Mulai percakapan <span aria-hidden="true">↗</span></a></article>
            <article className="service-card"><p className="card-kicker">INSTAGRAM</p><h2>Ikuti kabar klinik</h2><p>@asap.petclinic</p><a className="arrow-link" href="https://www.instagram.com/asap.petclinic" target="_blank" rel="noopener noreferrer">Buka Instagram <span aria-hidden="true">↗</span></a></article>
          </div>
          <div className="section-sm">
            <div className="section-intro"><div><p className="eyebrow">Waktu kunjungan</p><h2 className="section-title">Jam operasional.</h2></div><a className="arrow-link" href="/jam-buka">Lihat detail <span aria-hidden="true">→</span></a></div>
            <div className="hours-strip">{weeklyHours.map((item) => <div className="hours-item" key={item.day}><span>{item.day}</span><strong>{item.hours}</strong></div>)}</div>
          </div>
        </div>
      </section>
      <BookingCta />
    </main>
  )
}
