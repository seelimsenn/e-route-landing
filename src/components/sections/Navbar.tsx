'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import type { SiteContent } from '@/lib/content';

const links = [
  { name: 'Deneyim', href: '/#deneyim' },
  { name: 'Özellikler', href: '/#ozellikler' },
  { name: 'İndir', href: '/#indir' },
  { name: 'Merak edilenler', href: '/#sss' },
];

export function Navbar({ logo = '/assets/icon.png' }: { logo?: SiteContent['media']['logo'] }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        document.getElementById('menu-toggle')?.focus();
      }
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">
        İçeriğe geç
      </a>
      <div className="nav-shell">
        <Link
          href="/"
          className="brand-lockup"
          aria-label="E-Route ana sayfa"
          onClick={() => setOpen(false)}
        >
          <Image
            src={logo}
            alt=""
            width={40}
            height={40}
            priority
          />
          <span>
            e-route<span className="brand-dot">.</span>
          </span>
        </Link>
        <nav className="desktop-links" aria-label="Ana menü">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.name}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <Link
            href="/#iletisim"
            className="nav-cta"
            onClick={() => setOpen(false)}
          >
            İletişime geç <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <button
            id="menu-toggle"
            className="menu-toggle"
            aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" className="mobile-links" aria-label="Mobil menü">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
