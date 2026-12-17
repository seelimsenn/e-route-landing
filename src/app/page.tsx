import { Navbar } from '@/components/sections/Navbar';
import { Hero } from '@/components/sections/Hero';
import { ProductJourney } from '@/components/sections/ProductJourney';
import { Features } from '@/components/sections/Features';
import { DownloadSection } from '@/components/sections/DownloadSection';
import { FAQ } from '@/components/sections/FAQ';
import { ContactSection } from '@/components/sections/ContactSection';
import { Footer } from '@/components/sections/Footer';
import { getSiteContent } from '@/lib/content';

// İçerik admin panelinden düzenlenir ve sunucuda /data/site-content.json'da durur. Sayfa
// build sırasında statik üretilirse panelde kaydedilen hiçbir değişiklik canlıya yansımaz
// (öyle oluyordu); bu yüzden her istekte okunur.
export const dynamic = 'force-dynamic';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://eroute.tr';

export default async function HomePage() {
  const content = await getSiteContent();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MobileApplication',
    name: 'E-Route',
    description: 'Elektrikli araçlar için şarj istasyonu bulma ve şarj duraklı rota planlama uygulaması.',
    applicationCategory: 'TravelApplication',
    operatingSystem: 'iOS, Android',
    inLanguage: 'tr',
    url: siteUrl,
    image: `${siteUrl}/assets/icon.png`,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY' },
    downloadUrl: [
      content.stores.appStoreUrl,
      ...(content.stores.androidStatus === 'live' ? [content.stores.playStoreUrl] : []),
    ],
    author: [
      { '@type': 'Person', name: 'Melik Mirza Çelik' },
      { '@type': 'Person', name: 'Selim Şen' },
    ],
  };
  return (
    <>
      <Navbar logo={content.media.logo} />
      <main id="main-content" className="lp-main">
        <Hero content={content.hero} media={content.media} stores={content.stores} />
        <ProductJourney content={content.journey} media={content.media} />
        <Features content={content.features} media={content.media} />
        <DownloadSection stores={content.stores} />
        <FAQ content={content.faq} />
        <ContactSection content={content.contact} />
      </main>
      <Footer content={content.footer} logo={content.media.logo} />
      <script
        type="application/ld+json"
        // JSON.stringify çıktısındaki "<" kaçırılır; içerik admin'den gelse de </script> kırılamaz.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
    </>
  );
}
