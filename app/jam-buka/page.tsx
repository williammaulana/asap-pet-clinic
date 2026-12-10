import { BookingCta } from '@/components/booking-cta'
import { PageIntro } from '@/components/page-intro'
import { createPageMetadata, weeklyHours } from '@/lib/site'

export const metadata = createPageMetadata(
  'Jam Buka ASAP Pet Clinic',
  'Lihat jam operasional dan waktu kedatangan terakhir ASAP Pet Clinic di Pasirkoja, Bandung.',
  '/jam-buka',
)

export default function HoursPage() {
  return (
    <main id="main-content">
      <PageIntro eyebrow="Jam operasional" title="Pilih waktu kunjungan Anda." description="Datang paling lambat satu jam sebelum klinik tutup agar tersedia waktu untuk registrasi dan pemeriksaan." />
      <section className="section surface">
        <div className="shell content-layout">
          <div className="table-wrap">
            <table>
              <thead><tr><th scope="col">Hari</th><th scope="col">Jam buka</th><th scope="col">Kedatangan terakhir</th></tr></thead>
              <tbody>{weeklyHours.map((item) => <tr key={item.day}><th scope="row">{item.day}</th><td>{item.hours}</td><td>{item.lastArrival}</td></tr>)}</tbody>
            </table>
          </div>
          <aside className="info-panel">
            <p className="eyebrow">Informasi penting</p>
            <h2>Kondisi darurat?</h2>
            <p>Untuk kondisi darurat, datang langsung ke klinik selama jam operasional.</p>
            <a className="button" href="/kontak">Lihat lokasi klinik</a>
          </aside>
        </div>
      </section>
      <BookingCta />
    </main>
  )
}
