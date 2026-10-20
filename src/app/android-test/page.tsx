import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Smartphone } from 'lucide-react';
import { Navbar } from '@/components/sections/Navbar';
import { Footer } from '@/components/sections/Footer';
import { AndroidTestForm } from '@/components/sections/AndroidTestForm';
import { StoreButtons } from '@/components/ui/StoreButtons';
import { getSiteContent } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Android Kapalı Test',
  description:
    'E-Route Android sürümünün Google Play kapalı testine katıl: başvur, test bağlantısını aç, uygulamayı indir.',
  alternates: { canonical: '/android-test' },
};

// Test bağlantısı ve Android durumu admin panelinden değişir.
export const dynamic = 'force-dynamic';

export default async function AndroidTestPage() {
  const { stores } = await getSiteContent();
  const live = stores.androidStatus === 'live';
  return (
    <>
      <Navbar />
      <main id="main-content" className="pt-28 pb-20 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold text-ink-soft hover:text-brand transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Ana Sayfaya Dön</span>
            </Link>
          </div>

          <article className="bg-white rounded-3xl p-6 sm:p-12 shadow-resting border border-black/5 text-ink">
            <div className="border-b border-black/10 pb-6 mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-soft text-brand-dark text-xs font-bold mb-3">
                <Smartphone className="w-3.5 h-3.5" />
                <span>E-Route Android</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-ink tracking-tight">
                {live ? 'E-Route artık Google Play’de' : 'Android kapalı teste katıl'}
              </h1>
              <p className="text-sm text-ink-soft mt-3">
                {live
                  ? 'Android sürümü herkese açık. Aşağıdaki bağlantıdan ücretsiz indirebilirsin.'
                  : 'E-Route’un Android sürümü Google Play’de kapalı testte. Google, uygulamanın herkese açılması için en az 12 kişinin 14 gün boyunca test etmesini istiyor. Bize katılırsan Android sürümünü herkesten önce kullanırsın.'}
              </p>
            </div>

            {live ? (
              <StoreButtons stores={stores} tone="dark" />
            ) : (
              <div className="space-y-10 text-sm sm:text-base text-ink-soft leading-relaxed">
                <section className="space-y-4">
                  <h2 className="text-lg sm:text-xl font-bold text-ink">1. Başvur</h2>
                  <p>
                    Play Store’da kullandığın Google hesabının e-posta adresini gönder. Seni test listesine ekleyip
                    e-postayla haber veririz.
                  </p>
                  <AndroidTestForm />
                </section>

                <section className="space-y-3">
                  <h2 className="text-lg sm:text-xl font-bold text-ink">2. Test bağlantısını aç</h2>
                  <p>
                    Listeye eklendiğini bildiren e-postadan sonra, Play Store’da oturum açtığın hesapla aşağıdaki
                    bağlantıyı aç ve <strong>Test kullanıcısı ol</strong>’a dokun. Ardından aynı sayfadaki Google Play
                    bağlantısından E-Route’u yükle.
                  </p>
                  <a
                    href={stores.androidTestUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 p-4 rounded-xl bg-brand-soft text-brand-dark font-semibold break-all"
                  >
                    {stores.androidTestUrl.replace('https://', '')}
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </a>
                  <p className="text-xs text-ink-muted">
                    Listeye eklenmeden önce açarsan Google “uygulama bulunamadı” diyebilir; birkaç saat sonra tekrar
                    dene.
                  </p>
                </section>

                <section className="space-y-3">
                  <h2 className="text-lg sm:text-xl font-bold text-ink">3. 14 gün yüklü tut</h2>
                  <ul className="list-disc pl-5 space-y-1.5">
                    <li>Uygulamayı en az 14 gün telefonunda tut; ara sıra açman yeterli.</li>
                    <li>
                      Hata ya da önerini Play Store’daki E-Route sayfasından “Geri bildirim gönder” ile veya{' '}
                      <strong>eroute.dev@gmail.com</strong> adresine yaz.
                    </li>
                    <li>Testten çıkmak istersen 2. adımdaki sayfadan “Testten ayrıl”a dokunman yeterli.</li>
                  </ul>
                </section>

                <section className="space-y-3 border-t border-black/10 pt-6">
                  <h2 className="text-lg sm:text-xl font-bold text-ink">iPhone kullanıyorsan</h2>
                  <p>E-Route iPhone için App Store’da yayında; teste gerek yok.</p>
                  <div className="store-buttons dark">
                    <a href={stores.appStoreUrl} className="store-button" target="_blank" rel="noopener noreferrer">
                      <Smartphone size={18} aria-hidden="true" />
                      <span>
                        <small>iPhone için</small>
                        App Store’dan indir
                      </span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </div>
                </section>
              </div>
            )}
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
