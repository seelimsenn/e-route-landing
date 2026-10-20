import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import type { SiteContent } from '@/lib/content';

const defaultContent: SiteContent['footer'] = { tagline: 'Enerjini bul, yoluna devam et.', email: 'eroute.dev@gmail.com' };

export function Footer({ content = defaultContent, logo = '/assets/icon.png' }: { content?: SiteContent['footer']; logo?: string }) {
  return (
    <footer className="product-footer">
      <div className="page-width">
        <div className="footer-top">
          <Link
            href="/"
            className="brand-lockup"
            aria-label="E-Route ana sayfa"
          >
            <Image src={logo} alt="" width={40} height={40} />
            <span>e-route.</span>
          </Link>
          <p>{content.tagline}</p>
          <a href={`mailto:${content.email}`}>
            {content.email} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} E-Route{' '}
            <span>v1.1.0.261013150000</span>
          </p>
          <nav aria-label="Yasal bağlantılar">
            <Link href="/indir">İndir</Link>
            <Link href="/gizlilik-sozlesmesi">Gizlilik</Link>
            <Link href="/kvkk">KVKK</Link>
            <Link href="/kullanim-kosullari">Kullanım koşulları</Link>
            <Link href="/hesap-silme">Hesap silme</Link>
            <Link href="/destek">Destek</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
