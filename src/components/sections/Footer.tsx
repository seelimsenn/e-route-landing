import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import type { SiteContent } from '@/lib/content';

const defaultContent: SiteContent['footer'] = { tagline: 'Enerjini bul, yoluna devam et.', email: 'eroute.dev@gmail.com' };

// Gece paneli: altta LED nokta matris marka yazısı.
export function Footer({ content = defaultContent, logo = '/assets/icon.png' }: { content?: SiteContent['footer']; logo?: string }) {
  return (
    <footer className="t-footer">
      <div className="t-wrap">
        <div className="t-footer-grid">
          <div className="t-footer-brand">
            <Link href="/" className="t-brand" aria-label="E-Route ana sayfa">
              <Image src={logo} alt="" width={42} height={42} />
              <span>e-route.</span>
            </Link>
            <p>{content.tagline}</p>
            <a className="t-mail" href={`mailto:${content.email}`}>
              {content.email} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <nav className="t-footer-col" aria-label="Ürün">
            <b>Ürün</b>
            <Link href="/#deneyim">Deneyim</Link>
            <Link href="/#ozellikler">Özellikler</Link>
            <Link href="/#sss">Merak edilenler</Link>
            <Link href="/#iletisim">İletişim</Link>
          </nav>
          <nav className="t-footer-col" aria-label="Uygulamayı edin">
            <b>Uygulama</b>
            <Link href="/indir">İndir</Link>
            <Link href="/android-test">Android test</Link>
            <Link href="/destek">Destek</Link>
          </nav>
          <nav className="t-footer-col" aria-label="Yasal bağlantılar">
            <b>Yasal</b>
            <Link href="/gizlilik-sozlesmesi">Gizlilik</Link>
            <Link href="/kvkk">KVKK</Link>
            <Link href="/kullanim-kosullari">Kullanım koşulları</Link>
            <Link href="/hesap-silme">Hesap silme</Link>
          </nav>
        </div>
        <div className="t-footer-bottom">
          <p>© {new Date().getFullYear()} E-Route</p>
          <span>v1.3.0.261218021047</span>
        </div>
      </div>
      <div className="t-wordmark t-dots" aria-hidden="true">
        e-route.
      </div>
    </footer>
  );
}
