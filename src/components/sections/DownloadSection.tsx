import { StoreButtons } from '@/components/ui/StoreButtons';
import type { StoreLinks } from '@/lib/stores';

export function DownloadSection({ stores }: { stores: StoreLinks }) {
  return (
    <section id="indir" className="download-section" aria-labelledby="download-title">
      <div className="page-width download-card">
        <div>
          <p className="download-kicker">Ücretsiz · Reklamsız</p>
          <h2 id="download-title">
            Enerjini bul.
            <br />
            Yoluna devam et.
          </h2>
          <p className="download-copy">
            iPhone için App Store’da yayında.{' '}
            {stores.androidStatus === 'live'
              ? 'Android için Google Play’de.'
              : 'Android sürümü Google Play’de kapalı testte; katılmak için başvurabilirsin.'}
          </p>
        </div>
        <div>
          <StoreButtons stores={stores} tone="light" />
          <p className="download-note">
            Tek bağlantı: <strong>eroute.tr/indir</strong> telefonuna uygun mağazayı açar.
          </p>
        </div>
      </div>
    </section>
  );
}
