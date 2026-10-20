import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Shield, Mail, CheckCircle2, Lock } from 'lucide-react';
import { Navbar } from '@/components/sections/Navbar';
import { Footer } from '@/components/sections/Footer';

export const metadata: Metadata = {
  title: 'Gizlilik Sözleşmesi ve Politikası',
  description:
    'E-Route mobil uygulaması gizlilik politikası, kullanıcı sözleşmesi, konum verisi işleme ilkeleri ve veri silme süreçleri.',
  alternates: {
    canonical: '/gizlilik-sozlesmesi',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="pt-28 pb-20 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb / Back */}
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
            {/* Header */}
            <div className="border-b border-black/10 pb-6 mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-soft text-brand-dark text-xs font-bold mb-3">
                <Shield className="w-3.5 h-3.5" />
                <span>E-Route Mobil Uygulama Politikası</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-ink tracking-tight">
                E-Route Gizlilik Sözleşmesi ve Politikası
              </h1>
              <p className="text-xs text-ink-muted mt-2">
                Son güncelleme: 20 Ekim 2026 • Versiyon: 1.1.1
              </p>
            </div>

            <div className="space-y-8 text-sm sm:text-base text-ink-soft leading-relaxed">
              <p className="text-ink font-medium leading-relaxed bg-[#F8FAFC] p-4 rounded-xl border border-black/5">
                E-Route, elektrikli araç kullanıcılarının şarj istasyonlarını bulmasına, istasyon bilgilerini incelemesine, araç uyumluluğunu değerlendirmesine ve rota oluşturmasına yardımcı olan bir mobil uygulamadır. Uygulama Melik Mirza Çelik ve Selim Şen tarafından geliştirilir ve sunulur. Bu politika, E-Route kullanılırken hangi verilerin nasıl toplandığını, neden kullanıldığını, kimlerle paylaşıldığını, ne kadar saklandığını ve kullanıcıların seçeneklerini açıklar. Kişisel verilerin işlenmesine ilişkin ayrıntılı bilgi için{' '}
                <Link href="/kvkk" className="text-brand underline">KVKK Aydınlatma Metni</Link>&apos;ne, kullanım kuralları için{' '}
                <Link href="/kullanim-kosullari" className="text-brand underline">Kullanım Koşulları</Link>&apos;na bakın.
              </p>

              <section className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-ink">
                  1. Topladığımız Veriler
                </h2>
                <p>
                  E-Route&apos;un kullandığınız özelliklere bağlı olarak işleyebileceği veriler şunlardır:
                </p>
                <ul className="space-y-2.5 pt-1">
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-ink min-w-[140px] shrink-0">• Hesap Bilgileri:</span>
                    <span>Ad, e-posta adresi, Firebase kullanıcı kimliği ve hesap oluşturma/giriş bilgileri. Şifreniz E-Route tarafından okunmaz veya saklanmaz; kimlik doğrulama doğrudan Google Firebase Authentication tarafından yürütülür. Kayıt sırasında girdiğiniz bilgiler doğrudan sizden toplanır.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-ink min-w-[140px] shrink-0">• Misafir Kullanım:</span>
                    <span>&ldquo;Misafir olarak devam et&rdquo; seçildiğinde ad veya e-posta istenmez; yalnız geçici, anonim bir Firebase kullanıcı kimliği oluşturulur.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-ink min-w-[140px] shrink-0">• Araç Bilgileri:</span>
                    <span>Eklediğiniz elektrikli araçların marka, model, batarya kapasitesi (kWh), soket türü ve maksimum şarj gücü bilgileri.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-ink min-w-[140px] shrink-0">• Konum Bilgisi:</span>
                    <span>Yalnızca uygulamayı kullanırken ve izin verdiğinizde hassas cihaz konumu. Konum; yakındaki istasyonları göstermek, haritayı konumunuza taşımak ve rota oluşturmak için kullanılır. <strong>E-Route kesinlikle arka planda konum takibi yapmaz.</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-ink min-w-[140px] shrink-0">• Arama & Rota:</span>
                    <span>Aradığınız yer veya istasyon, rota başlangıç ve varış noktaları ile rota üzerindeki istasyon sorguları. Bunlar sonucu hesaplamak için ilgili hizmet sağlayıcıya iletilir, hesabınıza kaydedilmez; son aramalar yalnız cihazınızda tutulur.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-ink min-w-[140px] shrink-0">• Kullanıcı İçeriği:</span>
                    <span>İstasyonlara verdiğiniz puanlar, yazdığınız sürücü yorumları ve yorumlarda görünen adınız.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-ink min-w-[140px] shrink-0">• Topluluk Güvenliği:</span>
                    <span>Gönderdiğiniz şikâyetler, şikâyet gerekçeleri ve engellediğiniz kullanıcıların kimlikleri.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-ink min-w-[140px] shrink-0">• Destek İletişimi:</span>
                    <span>Destek için e-posta gönderirseniz e-posta adresiniz, mesajınız ve isteyerek eklediğiniz diğer bilgiler.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-ink min-w-[140px] shrink-0">• Teknik Veriler:</span>
                    <span>Hizmet sağlayıcılara yapılan isteklerde doğal olarak iletilen IP adresi, cihaz/uygulama bilgisi ve istek zamanı gibi sınırlı teknik bilgiler. Uygulamada reklam, analitik veya takip SDK&apos;sı yoktur. Haritayı çizen Google Maps SDK ise Google&apos;ın kendi hizmetini çalıştırmak ve iyileştirmek için harita etkileşimlerini (kaydırma, yakınlaştırma), kilitlenme ve tanılama verilerini ve cihaz/SDK tanımlayıcılarını Google&apos;a iletir; bu aktarım Google Gizlilik Politikası&apos;na tabidir.</span>
                  </li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-ink">
                  2. Verileri Neden Kullanıyoruz?
                </h2>
                <p>Verileri şu amaçlarla işleriz:</p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Hesap oluşturmak, giriş yaptırmak ve hesabınızı korumak,</li>
                  <li>Yakındaki şarj istasyonlarını ve haritayı göstermek,</li>
                  <li>Menzile ve bataryaya duyarlı rota hesaplamak ve rota üzerindeki uygun istasyonları önermek,</li>
                  <li>Araç tercihlerinizi ve uygulama içeriğinizi hesabınızla ilişkilendirmek,</li>
                  <li>Puan ve yorum özelliklerini sunmak,</li>
                  <li>Şikâyetleri incelemek, kötüye kullanımı önlemek ve kullanıcı engelleme özelliğini çalıştırmak,</li>
                  <li>Destek taleplerine yanıt vermek,</li>
                  <li>Uygulamanın güvenliğini, kararlılığını ve temel işlevlerini sağlamak.</li>
                </ul>
                <div className="p-3.5 rounded-xl bg-brand-soft/70 border border-brand/20 text-xs font-semibold text-brand-dark flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand shrink-0" />
                  <span>E-Route kişisel verilerinizi reklam hedefleme amacıyla kullanmaz, üçüncü taraflara satmaz ve kullanıcıları uygulamalar veya internet siteleri arasında izlemez.</span>
                </div>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-ink">
                  3. Kullandığımız Üçüncü Taraf Hizmetler
                </h2>
                <p>
                  E-Route&apos;un temel işlevleri için aşağıdaki güvenilir hizmetlerden yararlanılır:
                </p>
                <div className="space-y-2 text-xs sm:text-sm">
                  <div className="p-3 bg-[#F8FAFC] rounded-xl border border-black/5">
                    <strong>Google Firebase (Authentication ve Cloud Firestore):</strong> Hesap, profil, araç, puan, yorum ve topluluk güvenliği verilerinin kimlik doğrulaması ve güvenli saklanması.
                  </div>
                  <div className="p-3 bg-[#F8FAFC] rounded-xl border border-black/5">
                    <strong>Google Maps Platform:</strong> Mobil haritanın gösterilmesi ve navigasyon haritası. Google Haritalar özelliklerinin kullanımı{' '}
                    <a href="https://maps.google.com/help/terms_maps/" className="text-brand underline" target="_blank" rel="noopener noreferrer">Google Haritalar Ek Hizmet Şartları</a>{' '}ve{' '}
                    <a href="https://policies.google.com/privacy" className="text-brand underline" target="_blank" rel="noopener noreferrer">Google Gizlilik Politikası</a>&apos;na tabidir.
                  </div>
                  <div className="p-3 bg-[#F8FAFC] rounded-xl border border-black/5">
                    <strong>TomTom:</strong> Yer/istasyon araması, istasyon bilgileri, anlık müsaitlik bilgileri ve gerekli harita atıfları.
                  </div>
                  <div className="p-3 bg-[#F8FAFC] rounded-xl border border-black/5">
                    <strong>Open Charge Map:</strong> Bazı durumlarda şarj istasyonu verisi için yedek veri kaynağı.
                  </div>
                  <div className="p-3 bg-[#F8FAFC] rounded-xl border border-black/5">
                    <strong>OpenStreetMap & OSRM:</strong> Yol verisi ve açık kaynak rota hesaplama motoru.
                  </div>
                </div>
                <p>
                  Bu hizmetlerin sunucuları Türkiye dışında bulunabilir; veriler yalnız hizmetin sunulması için gerekli ölçüde aktarılır. Verilerinizi paylaştığımız her üçüncü tarafın, bu politikada belirtilen ve App Store ile Google Play kurallarının gerektirdiği korumayla <strong>aynı veya eşdeğer düzeyde koruma</strong> sağlamasını şart koşar; yalnız bu korumayı taahhüt eden sağlayıcılarla çalışırız.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-ink">
                  4. Verilerin Saklanması ve Silinmesi (Hesap Silme Prosedürü)
                </h2>
                <p>
                  Hesap ve hesapla ilişkili veriler, hesabınız aktif olduğu sürece veya uygulamanın işlevlerini sunmak için gerekli olduğu sürece saklanır.
                </p>
                <div className="p-4 rounded-xl bg-[#F1F4F6] border border-black/5 text-xs text-ink space-y-2">
                  <p className="font-bold text-ink text-sm">Uygulama İçi Hesap Silme:</p>
                  <p>
                    Hesabınızı dilediğiniz an uygulama içerisindeki <strong>Profil → Hesap Ayarları → Hesabı sil</strong> adımlarını izleyerek (güvenlik için şifrenizi girip onaylayarak) silebilirsiniz.
                  </p>
                  <p className="text-ink-soft">
                    Hesap silme işlemi; hesap kaydınızı, profilinizi, kayıtlı araçlarınızı, puanlarınızı, yorumlarınızı, engellerinizi ve gönderdiğiniz şikâyetleri kalıcı olarak siler.
                  </p>
                  <p className="text-ink-soft">
                    Misafir kullanımda oluşturulan geçici hesap ve ona bağlı engel/şikâyet kayıtları, uygulamada <strong>Profil → Misafir hesabını sil</strong> ile ya da misafir modundan çıkıp giriş ekranına dönüldüğünde silinir. Konum verisi saklanmaz. Uygulamaya erişemiyorsanız silme talebinizi eroute.dev@gmail.com adresine iletebilirsiniz. Adımlar, silinen ve saklanabilen veriler için{' '}
                    <Link href="/hesap-silme" className="text-brand underline">Hesap ve Veri Silme</Link> sayfasına bakın.
                  </p>
                </div>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-ink">
                  5. İzinler ve Kullanıcı Seçenekleri
                </h2>
                <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
                  <li>Konum iznini vermeyebilir veya verdiğiniz izni (rızanızı) işletim sistemi (iOS / Android) Ayarları&apos;ndan dilediğiniz an geri alabilirsiniz. Konuma bağlı yakın istasyon ve rota özellikleri bu durumda sınırlı çalışabilir; istasyonlar il seçerek yine görüntülenebilir.</li>
                  <li>Yorum yazmak ve dijital garaja araç profili kaydetmek tamamen isteğe bağlıdır.</li>
                  <li>Başka bir kullanıcıyı engelleyebilir ve uygunsuz içeriği şikâyet edebilirsiniz.</li>
                  <li>Verilerinize erişme, düzeltme veya silme talepleriniz için bizimle her zaman iletişime geçebilirsiniz.</li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-ink">
                  6. Güvenlik Standartları
                </h2>
                <p>
                  Verileri yetkisiz erişim, değişiklik, açıklama veya kayba karşı korumak için endüstri standardı şifreleme (TLS/HTTPS), güvenli token kimlik doğrulaması ve sahiplik kontrollü veri tabanı erişim kuralları gibi teknik ve idari tedbirler uygulanmaktadır.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-ink">
                  7. Yaş Sınırı
                </h2>
                <p>
                  E-Route 18 yaş ve üzeri kullanıcılar için tasarlanmıştır ve çocuklara yönelik değildir. 18 yaşından küçük kişilerden bilerek kişisel veri toplamayız; böyle bir verinin toplandığını fark edersek siliriz. Bu durumu eroute.dev@gmail.com adresine bildirebilirsiniz.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-ink">
                  8. Politikadaki Değişiklikler
                </h2>
                <p>
                  Bu politikayı uygulamadaki veya mevzuattaki değişikliklere göre güncelleyebiliriz. Güncel metin her zaman bu sayfadadır; sayfanın üstündeki tarih son değişikliği gösterir. Önemli değişiklikleri uygulama veya bu sayfa üzerinden duyururuz.
                </p>
              </section>

              <section className="space-y-3 border-t border-black/10 pt-6">
                <h2 className="text-lg sm:text-xl font-bold text-ink">
                  9. İletişim
                </h2>
                <p>
                  Gizlilik, veri silme veya destek talepleriniz için resmi geliştirici iletişim kanalımız:
                </p>
                <div className="flex items-center gap-3 p-4 rounded-xl bg-brand-soft text-brand-dark font-medium">
                  <Mail className="w-5 h-5 text-brand shrink-0" />
                  <span>eroute.dev@gmail.com</span>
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
