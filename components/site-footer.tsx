import Link from 'next/link'
import { clinicAddress, whatsappUrl } from '@/lib/site'

const exploreLinks = [
  { href: '/tentang', label: 'Tentang klinik' },
  { href: '/layanan', label: 'Layanan' },
  { href: '/fasilitas', label: 'Fasilitas' },
  { href: '/dokter', label: 'Tim dokter' },
  { href: '/testimoni', label: 'Ulasan' },
]

const visitorLinks = [
  { href: '/harga', label: 'Daftar harga' },
  { href: '/jam-buka', label: 'Jam operasional' },
  { href: '/kontak', label: 'Lokasi & kontak' },
  { href: '/reservasi', label: 'Buat reservasi' },
]

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div className="footer-about">
            <Link className="brand-lockup" href="/">
              <span className="brand-mark" aria-hidden="true">AS</span>
              <span className="brand-name">ASAP Pet Clinic</span>
            </Link>
            <p>Perawatan medis dan rehabilitasi hewan dengan perhatian yang terasa seperti keluarga.</p>
          </div>
          <div className="footer-links">
            <h2 className="footer-heading">Jelajahi</h2>
            {exploreLinks.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
          </div>
          <div className="footer-links">
            <h2 className="footer-heading">Informasi</h2>
            {visitorLinks.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
          </div>
          <div className="footer-links">
            <h2 className="footer-heading">Kunjungi</h2>
            <p>{clinicAddress}</p>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">+62 811 1118 8936</a>
            <a href="https://www.instagram.com/asap.petclinic" target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} ASAP Pet Clinic</span>
          <span>Bandung, Jawa Barat</span>
        </div>
      </div>
    </footer>
  )
}
