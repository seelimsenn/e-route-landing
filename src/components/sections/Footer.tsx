import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="product-footer">
      <div className="page-width">
        <div className="footer-top">
          <Link
            href="/"
            className="brand-lockup"
            aria-label="E-Route ana sayfa"
          >
            <Image src="/assets/icon.png" alt="" width={40} height={40} />
            <span>e-route.</span>
          </Link>
          <p>Enerjini bul, yoluna devam et.</p>
          <a href="mailto:eroute.dev@gmail.com">
            eroute.dev@gmail.com <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} E-Route{' '}
            <span>v1.1.0.261013150000</span>
          </p>
          <nav aria-label="Yasal bağlantılar">
            <Link href="/gizlilik-sozlesmesi">Gizlilik</Link>
            <Link href="/kvkk">KVKK</Link>
            <Link href="/kullanim-kosullari">Kullanım koşulları</Link>
            <Link href="/destek">Destek</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
