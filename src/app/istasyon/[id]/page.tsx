import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { Navbar } from '@/components/sections/Navbar';
import { Footer } from '@/components/sections/Footer';
import { StoreButtons } from '@/components/ui/StoreButtons';
import { getSiteContent } from '@/lib/content';

// Paylaşılan istasyon bağlantısının web yedeği. Uygulama yüklüyse iOS (apple-app-site-association)
// ve Android (assetlinks.json) bu adresi doğrudan uygulamada açar; yüklü değilse bu sayfa görünür.
export const metadata: Metadata = {
  title: 'Bir şarj istasyonu paylaşıldı',
  description: 'Bu istasyonu E-Route uygulamasında aç.',
  robots: { index: false, follow: true },
};

export const dynamic = 'force-dynamic';

export default async function SharedStationPage() {
  const { stores } = await getSiteContent();
  return (
    <>
      <Navbar />
      <main id="main-content" className="pt-28 pb-20 bg-[#F8FAFC]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <article className="bg-white rounded-3xl p-6 sm:p-12 shadow-resting border border-black/5 text-ink space-y-6">
            <div className="w-12 h-12 rounded-2xl bg-brand-soft text-brand flex items-center justify-center">
              <MapPin className="w-6 h-6" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Seninle bir şarj istasyonu paylaşıldı
            </h1>
            <p className="text-ink-soft leading-relaxed">
              Bu bağlantı E-Route uygulamasında açılır. Uygulama telefonunda yüklüyse bağlantıya tekrar dokun; yüklü
              değilse ücretsiz indir, ardından bağlantıyı yeniden aç.
            </p>
            <StoreButtons stores={stores} tone="dark" />
            <p className="text-sm text-ink-muted">
              E-Route’u tanımak için{' '}
              <Link href="/" className="text-brand underline">
                ana sayfaya
              </Link>{' '}
              göz at.
            </p>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
