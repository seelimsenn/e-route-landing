import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Mail, ScrollText } from 'lucide-react';
import { Navbar } from '@/components/sections/Navbar';
import { Footer } from '@/components/sections/Footer';

export const metadata: Metadata = {
  title: 'Kullanım Koşulları ve Topluluk Kuralları',
  description:
    'E-Route mobil uygulamasının kullanım koşulları, topluluk kuralları, kullanıcı içeriği politikası ve üçüncü taraf hizmet şartları.',
  alternates: {
    canonical: '/kullanim-kosullari',
  },
};

export default function TermsPage() {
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
                <ScrollText className="w-3.5 h-3.5" />
                <span>E-Route Mobil Uygulama</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-ink tracking-tight">
                Kullanım Koşulları ve Topluluk Kuralları
              </h1>
              <p className="text-xs text-ink-muted mt-2">
                Son güncelleme: 20 Ekim 2026 • Versiyon: 1.1.0
              </p>
            </div>

            <div className="space-y-8 text-sm sm:text-base text-ink-soft leading-relaxed">
              <p className="text-ink font-medium leading-relaxed bg-[#F8FAFC] p-4 rounded-xl border border-black/5">
                Bu koşullar, E-Route mobil uygulamasını (&ldquo;Uygulama&rdquo;) kullanan herkes için
                geçerlidir. Uygulamayı misafir olarak veya bir hesapla kullanarak bu koşulları,{' '}
                <Link href="/gizlilik-sozlesmesi" className="text-brand underline">
                  Gizlilik Sözleşmesi
                </Link>
                &apos;ni ve{' '}
                <Link href="/kvkk" className="text-brand underline">
                  KVKK Aydınlatma Metni
                </Link>
                &apos;ni okuduğunu kabul etmiş olursun.
              </p>

              <section className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-ink">1. Taraflar</h2>
                <p>
                  Uygulama, <strong>Melik Mirza Çelik</strong> ve <strong>Selim Şen</strong>{' '}
                  (&ldquo;E-Route&rdquo;, &ldquo;biz&rdquo;) tarafından geliştirilir ve sunulur.
                  İletişim: <strong>eroute.dev@gmail.com</strong>.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-ink">2. Hizmetin Tanımı</h2>
                <p>
                  E-Route; elektrikli araç şarj istasyonlarını bulma, istasyon bilgilerini
                  inceleme, araç uyumluluğunu değerlendirme ve şarj duraklı rota planlama için
                  ücretsiz bir bilgi aracıdır. E-Route bir şarj operatörü değildir; şarj seansı
                  satmaz ve ödeme almaz.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-ink">
                  3. Bilgilerin Doğruluğu ve Sürüş Güvenliği
                </h2>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    İstasyon konumu, soket, müsaitlik, fiyat, menzil ve rota bilgileri üçüncü taraf
                    kaynaklardan gelir ve bilgilendirme amaçlıdır; güncel veya eksiksiz olmayabilir.
                    Şarja gitmeden önce bilgileri operatörle doğrulamalısın.
                  </li>
                  <li>
                    Yol ve trafik koşulları uygulamadaki rotadan farklı olabilir. Her zaman trafik
                    kurallarına ve yol işaretlerine uy. Sürerken telefonu elinle kullanma.
                  </li>
                  <li>
                    Yanlış veya eski bilgiden kaynaklanan gecikme, menzil yetersizliği veya
                    masraflardan, yürürlükteki mevzuatın izin verdiği ölçüde sorumlu değiliz.
                  </li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-ink">4. Hesap ve Misafir Kullanım</h2>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    E-Route&apos;u kullanmak için 18 yaşını doldurmuş olmalısın; uygulama çocuklara yönelik
                    değildir.
                  </li>
                  <li>
                    Harita, istasyon listesi ve rota özellikleri hesapsız (misafir) kullanılabilir.
                    Misafir kullanımda geçici, anonim bir hesap oluşturulur; misafir modundan
                    çıkarken bu hesap ve ona bağlı engel/şikâyet kayıtları silinir.
                  </li>
                  <li>
                    Araç profili ve puan/yorum için hesap gerekir. Hesap bilgilerinin doğruluğundan
                    ve şifrenin gizliliğinden sen sorumlusun.
                  </li>
                  <li>
                    Hesabını istediğin an uygulamada <strong>Profil → Hesap Ayarları → Hesabı sil</strong>{' '}
                    adımlarıyla kalıcı olarak silebilirsin. Ayrıntılar ve e-postayla silme talebi:{' '}
                    <Link href="/hesap-silme" className="text-brand underline">
                      Hesap ve Veri Silme
                    </Link>
                    .
                  </li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-ink">
                  5. Kullanıcı İçeriği ve Topluluk Kuralları
                </h2>
                <div className="p-4 rounded-xl bg-brand-soft/70 border border-brand/20 text-ink font-semibold">
                  E-Route, uygunsuz içeriğe ve kötüye kullanan kullanıcılara karşı sıfır tolerans
                  uygular.
                </div>
                <p>Puan ve yorumlarında şunları paylaşmak yasaktır:</p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>hakaret, taciz, tehdit, zorbalık veya ayrımcılık içeren ifadeler,</li>
                  <li>çıplaklık, cinsel veya aşırı derecede rahatsız edici içerik,</li>
                  <li>bilerek yanlış, yanıltıcı veya manipülatif istasyon bilgisi,</li>
                  <li>reklam, spam veya başka kişilerin kişisel verileri,</li>
                  <li>yasa dışı içerik ya da başkalarının fikri mülkiyet haklarını ihlal eden içerik.</li>
                </ul>
                <p>Kuralların uygulanması:</p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Yorumlar yayınlanmadan önce otomatik uygunsuz içerik filtresinden geçer.</li>
                  <li>
                    Her yorum &ldquo;Şikâyet et&rdquo; ile bildirilebilir ve yazarı &ldquo;Kullanıcıyı
                    engelle&rdquo; ile engellenebilir; engellenen kişinin içerikleri sana gösterilmez.
                  </li>
                  <li>Şikâyetler en geç 24 saat içinde incelenir.</li>
                  <li>
                    Kurallara aykırı içerik kaldırılır; ağır veya tekrarlanan ihlalde hesap uyarı
                    yapılmaksızın kapatılır.
                  </li>
                </ul>
                <p>
                  Paylaştığın içerikten sen sorumlusun. İçeriğini uygulamada göstermemiz için bize
                  ücretsiz, münhasır olmayan bir kullanım izni verirsin; hesabını sildiğinde
                  içeriğin de silinir.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-ink">
                  6. Üçüncü Taraf Hizmetler ve Veri Kaynakları
                </h2>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <strong>Google Haritalar:</strong> Uygulama Google Haritalar özelliklerini ve
                    içeriğini kullanır. Bu özelliklerin ve içeriğin kullanımı, güncel{' '}
                    <a
                      href="https://maps.google.com/help/terms_maps/"
                      className="text-brand underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Google Haritalar/Google Earth Ek Hizmet Şartları
                    </a>{' '}
                    ile{' '}
                    <a
                      href="https://policies.google.com/privacy"
                      className="text-brand underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Google Gizlilik Politikası
                    </a>
                    &apos;na tabidir.
                  </li>
                  <li>
                    <strong>TomTom:</strong> istasyon araması, istasyon ve müsaitlik bilgileri.
                  </li>
                  <li>
                    <strong>Open Charge Map:</strong> yedek istasyon verisi; veri sağlayıcı ve lisans
                    bilgisi uygulamada gösterilir.
                  </li>
                  <li>
                    <strong>OpenStreetMap ve OSRM:</strong> rota hesaplama. Yol verisi © OpenStreetMap
                    katkıcıları, ODbL lisansıyla.
                  </li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-ink">7. Fikri Mülkiyet</h2>
                <p>
                  Uygulamanın tasarımı, yazılımı, adı ve logosu E-Route&apos;a aittir. Üçüncü taraf
                  harita ve veri içerikleri sahiplerinin haklarına tabidir. Uygulamayı tersine
                  mühendislik, otomatik veri toplama (scraping) veya içeriği toplu kopyalama
                  amacıyla kullanamazsın.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-ink">8. App Store ve Google Play</h2>
                <p>
                  Uygulamayı Apple App Store&apos;dan indirdiysen Apple&apos;ın{' '}
                  <a
                    href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
                    className="text-brand underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Standart Son Kullanıcı Lisans Sözleşmesi
                  </a>{' '}
                  de geçerlidir. Bu koşullar yalnızca seninle E-Route arasındadır; Apple bu
                  koşulların tarafı değildir ve uygulamaya ilişkin destek veya bakımdan sorumlu
                  değildir.
                </p>
                <p>
                  Uygulamayı Google Play&apos;den indirdiysen{' '}
                  <a
                    href="https://play.google.com/about/play-terms/"
                    className="text-brand underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Google Play Hizmet Şartları
                  </a>{' '}
                  da geçerlidir; Google bu koşulların tarafı değildir.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-ink">
                  9. Değişiklikler, Uygulanacak Hukuk
                </h2>
                <p>
                  Bu koşulları güncelleyebiliriz; önemli değişiklikleri uygulama veya bu sayfa
                  üzerinden duyururuz. Koşullar Türkiye Cumhuriyeti hukukuna tabidir.
                </p>
              </section>

              <section className="space-y-3 border-t border-black/10 pt-6">
                <h2 className="text-lg sm:text-xl font-bold text-ink">10. İletişim ve Şikâyet</h2>
                <p>Destek, içerik şikâyeti ve bu koşullarla ilgili sorular için:</p>
                <div className="flex items-center gap-3 p-4 rounded-xl bg-brand-soft text-brand-dark font-medium">
                  <Mail className="w-5 h-5 text-brand shrink-0" />
                  <a href="mailto:eroute.dev@gmail.com">eroute.dev@gmail.com</a>
                </div>
              </section>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
