import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, LifeBuoy, Mail } from 'lucide-react';
import { Navbar } from '@/components/sections/Navbar';
import { Footer } from '@/components/sections/Footer';

export const metadata: Metadata = {
  title: 'Destek',
  description:
    'E-Route mobil uygulaması destek, hesap silme, içerik şikâyeti ve gizlilik talepleri için iletişim.',
  alternates: {
    canonical: '/destek',
  },
};

const sorular = [
  {
    soru: 'Uygulamayı nereden indiririm?',
    cevap:
      'iPhone için App Store’dan ücretsiz indirebilirsin. Android sürümü Google Play’de kapalı testte; eroute.tr/android-test sayfasından teste katılabilirsin. eroute.tr/indir bağlantısı telefonuna uygun mağazayı açar.',
  },
  {
    soru: 'Hesabımı nasıl silerim?',
    cevap:
      'Uygulamada Profil → Hesap Ayarları → Hesabı sil adımını izle, şifreni girip onayla. Hesabın, profilin, araçların, puan/yorumların, engellerin ve şikâyetlerin kalıcı olarak silinir. Misafir kullanıyorsan Profil → Misafir hesabını sil ile ya da misafir modundan çıkıp giriş ekranına döndüğünde geçici misafir hesabın silinir. Ayrıntı: eroute.tr/hesap-silme',
  },
  {
    soru: 'Şifremi unuttum.',
    cevap:
      'Giriş ekranında e-posta adresini yazıp "Şifremi unuttum"a dokun. Adres kayıtlıysa şifre sıfırlama bağlantısı gönderilir.',
  },
  {
    soru: 'Uygunsuz bir yorumu nasıl bildiririm?',
    cevap:
      'İstasyon detayındaki yorumun altında "Şikâyet et"e dokun. Yazarı "Kullanıcıyı engelle" ile engelleyebilirsin. Şikâyetler en geç 24 saat içinde incelenir.',
  },
  {
    soru: 'İstasyon bilgisi yanlış.',
    cevap:
      'İstasyonun adını, ilini ve neyin yanlış olduğunu aşağıdaki adrese yaz. İstasyon ve fiyat bilgileri bilgilendirme amaçlıdır; şarja gitmeden önce operatörle doğrulamanı öneririz.',
  },
  {
    soru: 'Uygulama ücretli mi, ödeme alıyor mu?',
    cevap:
      'Hayır. E-Route ücretsizdir, uygulama içi satın alma veya abonelik yoktur ve şarj ödemesi almaz.',
  },
];

export default function SupportPage() {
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
                <LifeBuoy className="w-3.5 h-3.5" />
                <span>E-Route Mobil Uygulama</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-ink tracking-tight">Destek</h1>
              <p className="text-sm text-ink-soft mt-3">
                Soru, hata bildirimi, hesap silme, içerik şikâyeti ve gizlilik talepleri için bize
                e-postayla ulaş. Genellikle 24 saat içinde dönüyoruz.
              </p>
            </div>

            <div className="space-y-8 text-sm sm:text-base text-ink-soft leading-relaxed">
              <a
                href="mailto:eroute.dev@gmail.com?subject=E-Route%20destek"
                className="flex items-center gap-3 p-4 rounded-xl bg-brand-soft text-brand-dark font-semibold"
              >
                <Mail className="w-5 h-5 text-brand shrink-0" />
                <span>eroute.dev@gmail.com</span>
              </a>

              <section className="space-y-5">
                <h2 className="text-lg sm:text-xl font-bold text-ink">Sık sorulanlar</h2>
                {sorular.map((s) => (
                  <div key={s.soru} className="space-y-1">
                    <h3 className="font-bold text-ink">{s.soru}</h3>
                    <p>{s.cevap}</p>
                  </div>
                ))}
              </section>

              <section className="space-y-2 border-t border-black/10 pt-6 text-sm">
                <p>
                  <Link href="/gizlilik-sozlesmesi" className="text-brand underline">
                    Gizlilik Sözleşmesi
                  </Link>
                  {' · '}
                  <Link href="/kvkk" className="text-brand underline">
                    KVKK Aydınlatma Metni
                  </Link>
                  {' · '}
                  <Link href="/kullanim-kosullari" className="text-brand underline">
                    Kullanım Koşulları
                  </Link>
                  {' · '}
                  <Link href="/hesap-silme" className="text-brand underline">
                    Hesap ve Veri Silme
                  </Link>
                  {' · '}
                  <Link href="/android-test" className="text-brand underline">
                    Android kapalı test
                  </Link>
                </p>
              </section>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
