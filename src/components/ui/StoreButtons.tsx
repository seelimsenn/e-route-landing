import Link from 'next/link';
import { ArrowUpRight, Smartphone } from 'lucide-react';
import type { StoreLinks } from '@/lib/stores';

// Resmi mağaza rozetleri yerine metin düğmeler: Apple ve Google rozet kullanımını kendi
// görselleri ve kurallarıyla sınırlıyor; metin bağlantı her ikisinde de serbest.
export function StoreButtons({ stores, tone = 'dark' }: { stores: StoreLinks; tone?: 'dark' | 'light' }) {
  return (
    <div className={`store-buttons ${tone}`}>
      <a href={stores.appStoreUrl} className="store-button" target="_blank" rel="noopener noreferrer">
        <Smartphone size={18} aria-hidden="true" />
        <span>
          <small>iPhone için</small>
          App Store’dan indir
        </span>
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
      {stores.androidStatus === 'live' ? (
        <a href={stores.playStoreUrl} className="store-button" target="_blank" rel="noopener noreferrer">
          <Smartphone size={18} aria-hidden="true" />
          <span>
            <small>Android için</small>
            Google Play’den indir
          </span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      ) : (
        <Link href="/android-test" className="store-button">
          <Smartphone size={18} aria-hidden="true" />
          <span>
            <small>Android için</small>
            Kapalı teste katıl
          </span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
