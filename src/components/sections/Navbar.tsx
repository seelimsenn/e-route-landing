'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X, Download } from 'lucide-react';
import type { SiteContent } from '@/lib/content';

const links = [
  { name: 'Deneyim', href: '/#deneyim' },
  { name: 'Özellikler', href: '/#ozellikler' },
  { name: 'İndir', href: '/#indir' },
  { name: 'Merak edilenler', href: '/#sss' },
  { name: 'İletişim', href: '/#iletisim' },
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
    <header className="lp-header">
      <a className="lp-skip" href="#main-content">
        İçeriğe geç
      </a>
      <div className="lp-nav">
        <Link href="/" className="lp-brand" aria-label="E-Route ana sayfa" onClick={() => setOpen(false)}>
          <Image src={logo} alt="" width={36} height={36} priority />
          <span>
            e-route<i>.</i>
          </span>
        </Link>
        <nav className="lp-links" aria-label="Ana menü">
          {links.slice(0, 4).map((link) => (
            <Link key={link.href} href={link.href}>
              {link.name}
            </Link>
          ))}
        </nav>
        <div className="lp-nav-actions">
          {/* Ana çağrı düğmesi üst menüde her zaman erişilebilir (AGENTS.md §4). */}
          <Link href="/#indir" className="lp-btn lp-btn--green" onClick={() => setOpen(false)}>
            <Download size={16} aria-hidden="true" /> Uygulamayı indir
          </Link>
          <button
            id="menu-toggle"
            type="button"
            className="lp-menu"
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
        <nav id="mobile-menu" className="lp-drawer" aria-label="Mobil menü">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.name}
            </Link>
          ))}
          <Link href="/indir" className="lp-btn lp-btn--green" onClick={() => setOpen(false)}>
            <Download size={18} aria-hidden="true" /> Uygulamayı indir
          </Link>
        </nav>
      )}
    </header>
  );
}
