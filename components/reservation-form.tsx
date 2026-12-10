'use client'

import { useState, type FormEvent } from 'react'
import { whatsappUrl } from '@/lib/site'

const services = [
  'Pemeriksaan & Konsultasi',
  'Vaksinasi',
  'Operasi',
  'Grooming',
  'Rawat Inap',
  'Laboratorium',
  'Rehabilitasi',
  'Pet pool',
  'X-ray',
  'USG',
]

export function ReservationForm() {
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const owner = String(form.get('owner') ?? '').trim()
    const pet = String(form.get('pet') ?? '').trim()
    const date = String(form.get('date') ?? '')
    const time = String(form.get('time') ?? '')

    if (!owner || !pet || !date || !time) {
      setError('Lengkapi nama pemilik, nama hewan, tanggal, dan jam reservasi.')
      return
    }

    setError('')
    const message = [
      'Halo ASAP Pet Clinic, saya ingin reservasi.',
      `Nama pemilik: ${owner}`,
      `Nomor HP: ${String(form.get('phone') ?? '').trim() || '-'}`,
      `Hewan: ${pet} (${String(form.get('species') ?? '')})`,
      `Layanan: ${String(form.get('service') ?? '')}`,
      `Tanggal: ${date}`,
      `Jam: ${time}`,
      String(form.get('notes') ?? '').trim() ? `Catatan: ${String(form.get('notes')).trim()}` : '',
    ].filter(Boolean).join('\n')

    window.open(`${whatsappUrl}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <form className="form-shell" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="owner">Nama pemilik</label>
          <input id="owner" name="owner" autoComplete="name" required maxLength={100} />
        </div>
        <div className="form-field">
          <label htmlFor="phone">Nomor HP</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={24} />
        </div>
        <div className="form-field">
          <label htmlFor="pet">Nama hewan</label>
          <input id="pet" name="pet" required maxLength={80} />
        </div>
        <div className="form-field">
          <label htmlFor="species">Jenis hewan</label>
          <select id="species" name="species" defaultValue="Kucing">
            <option>Kucing</option>
            <option>Anjing</option>
            <option>Kelinci</option>
            <option>Lainnya</option>
          </select>
        </div>
        <div className="form-field form-field-full">
          <label htmlFor="service">Layanan</label>
          <select id="service" name="service" defaultValue={services[0]}>
            {services.map((service) => <option key={service}>{service}</option>)}
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="date">Tanggal reservasi</label>
          <input id="date" name="date" type="date" required />
        </div>
        <div className="form-field">
          <label htmlFor="time">Jam reservasi</label>
          <input id="time" name="time" type="time" required />
        </div>
        <div className="form-field form-field-full">
          <label htmlFor="notes">Catatan <span>(opsional)</span></label>
          <textarea id="notes" name="notes" rows={4} maxLength={500} />
        </div>
        <div className="form-field form-field-full">
          <p className="form-error" role="alert" aria-live="polite">{error}</p>
          <button className="button" type="submit">Lanjutkan ke WhatsApp</button>
        </div>
      </div>
    </form>
  )
}
