'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import type { SiteContent } from '@/lib/content';

const links = [
  { name: 'Deneyim', href: '/#deneyim' },
  { name: 'Özellikler', href: '/#ozellikler' },
  { name: 'İndir', href: '/#indir' },
  { name: 'SSS', href: '/#sss' },
  { name: 'İletişim', href: '/#iletisim' },
];

// İstasyon kanopisi: emaye yeşil alın bandı ve altında sarı şerit.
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
    <header className="t-header">
      <a className="t-skip" href="#main-content">
        İçeriğe geç
      </a>
      <div className="t-canopy">
        <div className="t-wrap t-canopy-inner">
          <Link href="/" className="t-brand" aria-label="E-Route ana sayfa" onClick={() => setOpen(false)}>
            <Image src={logo} alt="" width={50} height={50} priority />
            <span>e-route.</span>
          </Link>
          <nav className="t-links" aria-label="Ana menü">
            {links.slice(0, 4).map((link) => (
              <Link key={link.href} href={link.href}>
                {link.name}
              </Link>
            ))}
          </nav>
          <div className="t-nav-actions">
            {/* Ana çağrı düğmesi üst menüde her zaman erişilebilir (AGENTS.md §4). */}
            <Link href="/#indir" className="t-btn t-btn--yellow" onClick={() => setOpen(false)}>
              Uygulamayı indir
            </Link>
            <button
              id="menu-toggle"
              type="button"
              className="t-menu"
              aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>
      {open && (
        <div className="t-drawer">
          <nav id="mobile-menu" className="t-wrap" aria-label="Mobil menü">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
                {link.name}
              </Link>
            ))}
            <Link href="/indir" className="t-btn t-btn--yellow" onClick={() => setOpen(false)}>
              Uygulamayı indir
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
