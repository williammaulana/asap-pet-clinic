import { ReservationForm } from '@/components/reservation-form'
import { PageIntro } from '@/components/page-intro'
import { createPageMetadata } from '@/lib/site'

export const metadata = createPageMetadata(
  'Reservasi Klinik Hewan Bandung',
  'Atur kunjungan ke ASAP Pet Clinic Bandung. Isi data hewan, tanggal, dan layanan untuk melanjutkan reservasi melalui WhatsApp.',
  '/reservasi',
)

export default function ReservationPage() {
  return (
    <main id="main-content">
      <PageIntro eyebrow="Reservasi" title="Mari atur kunjungan Anda." description="Isi informasi berikut. Kami akan menyiapkan pesan reservasi untuk dikirim langsung melalui WhatsApp." />
      <section className="section surface">
        <div className="shell content-layout">
          <ReservationForm />
          <aside className="info-panel">
            <p className="eyebrow">Sebelum berkunjung</p>
            <h2>Informasi kunjungan.</h2>
            <p>Datang paling lambat satu jam sebelum klinik tutup. Untuk jadwal praktik dokter terkini, silakan konfirmasi melalui WhatsApp.</p>
            <a className="button button-secondary" href="/jam-buka">Lihat jam operasional</a>
          </aside>
        </div>
      </section>
    </main>
  )
}
