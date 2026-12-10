import Link from 'next/link'
import { whatsappUrl } from '@/lib/site'

export function BookingCta({
  title = 'Temani mereka tumbuh sehat.',
  description = 'Tim ASAP Pet Clinic siap membantu merawat kesehatan hewan kesayangan Anda.',
}: {
  title?: string
  description?: string
}) {
  return (
    <section className="section-sm">
      <div className="shell">
        <div className="cta-band">
          <div>
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
          <div className="hero-actions">
            <Link className="button" href="/reservasi">Buat reservasi</Link>
            <a className="button button-secondary" href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  )
}
