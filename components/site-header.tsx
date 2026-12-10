'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { whatsappUrl } from '@/lib/site'

const links = [
  { href: '/layanan', label: 'Layanan' },
  { href: '/fasilitas', label: 'Fasilitas' },
  { href: '/dokter', label: 'Dokter' },
  { href: '/testimoni', label: 'Ulasan' },
  { href: '/harga', label: 'Harga' },
  { href: '/kontak', label: 'Kontak' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link className="brand-lockup" href="/" aria-label="ASAP Pet Clinic — Beranda" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">AS</span>
          <span className="brand-name">ASAP Pet Clinic</span>
        </Link>
        <nav id="primary-navigation" className="primary-nav" aria-label="Navigasi utama" data-open={open}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="header-action">
          <a className="button" href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={open}
            aria-controls="primary-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="menu-icon" data-open={open} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  )
}
