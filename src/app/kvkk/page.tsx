import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck, Mail, FileCheck } from 'lucide-react';
import { Navbar } from '@/components/sections/Navbar';
import { Footer } from '@/components/sections/Footer';

export const metadata: Metadata = {
  title: 'KVKK Aydınlatma Metni',
  description:
    'E-Route mobil uygulaması 6698 sayılı Kişisel Verilerin Korunması Kanunu uyarınca kişisel verilerin işlenmesine ilişkin aydınlatma metni.',
  alternates: {
    canonical: '/kvkk',
  },
};

export default function KvkkPage() {
  return (
    <>
      <Navbar />
      <main className="pt-28 pb-20 bg-[#F8FAFC]">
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
                <FileCheck className="w-3.5 h-3.5" />
                <span>6698 Sayılı Kanun Uyarınca</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-ink tracking-tight">
                Kişisel Verilerin Korunması ve İşlenmesi Aydınlatma Metni
              </h1>
              <p className="text-xs text-ink-muted mt-2">
                Son Güncelleme: 11 Eylül 2026 • Versiyon: 1.0.0
              </p>
            </div>

            {/* Content Sections */}
            <div className="space-y-8 text-sm sm:text-base text-ink-soft leading-relaxed">
              <section className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-ink">
                  1. Veri Sorumlusunun Kimliği
                </h2>
                <p>
                  6698 sayılı Kişisel Verilerin Korunması Kanunu (&ldquo;KVKK&rdquo;) uyarınca, <strong>E-Route</strong> geliştirici ekibi (&ldquo;Veri Sorumlusu&rdquo; veya &ldquo;Biz&rdquo;) olarak, mobil uygulamamız ve bağlantılı internet servislerimizi kullanan siz değerli kullanıcılarımızın kişisel verilerini Kanun&apos;a uygun olarak işlemekte, saklamakta ve korumaktayız.
                </p>
                <div className="bg-[#F1F4F6] p-4 rounded-xl text-xs space-y-1 text-ink">
                  <p><strong>Veri Sorumlusu İletişim:</strong> E-Route Geliştirici Ekibi</p>
                  <p><strong>E-posta:</strong> eroute.dev@gmail.com</p>
                </div>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-ink">
                  2. İşlenen Kişisel Veri Kategorileri
                </h2>
                <p>
                  E-Route mobil uygulamasını kullanımınız sırasında işlenebilecek kişisel veri kategorileri aşağıda belirtilmiştir:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <strong>Kimlik ve İletişim Bilgileri:</strong> Ad, soyad, e-posta adresi, Firebase kimlik belirteci (UID).
                  </li>
                  <li>
                    <strong>Araç ve Donanım Bilgileri:</strong> Sisteme isteğe bağlı olarak kaydettiğiniz elektrikli araç markası, modeli, batarya kapasitesi (kWh), maksimum DC şarj gücü ve soket tipi (CCS2, Tip 2).
                  </li>
                  <li>
                    <strong>Konum Verisi:</strong> Yalnızca uygulama açıkken ve açık izninizle alınan hassas GPS cihaz konumu. Konum verisi yakındaki şarj istasyonlarını listelemek, mesafe hesaplamak ve navigasyon sağlamak amacıyla anlık işlenir. <em>E-Route arka planda konum izlemesi yapmaz.</em>
                  </li>
                  <li>
                    <strong>Kullanım ve Tercih Verileri:</strong> Arama yapılan istasyonlar, planlanan rotalar, seçilen şarj filtreleri.
                  </li>
                  <li>
                    <strong>Kullanıcı İçerikleri:</strong> İstasyonlara verilen puanlar, yorumlar ve topluluk güvenliği için iletilen şikâyet kayıtları.
                  </li>
                  <li>
                    <strong>Teknik ve Cihaz Güvenliği Verileri:</strong> Uygulamanın güvenli çalışması, hata ayıklama ve bot koruması (Cloudflare Turnstile) amacıyla sınırlı IP adresi, cihaz modeli, işletim sistemi sürümü ve çökme kayıtları.
                  </li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-ink">
                  3. Kişisel Verilerin İşlenme Amaçları ve Hukuki Sebepleri
                </h2>
                <p>
                  Kişisel verileriniz, KVKK&apos;nın 5. ve 6. maddelerinde belirtilen şartlara uygun olarak aşağıdaki hukuki sebeplerle işlenir:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-[#F8FAFC] border border-black/5">
                    <h3 className="font-bold text-ink text-sm mb-1">Sözleşmenin İfası (KVKK m. 5/2-c)</h3>
                    <p className="text-xs text-ink-soft">
                      Kullanıcı hesabı oluşturma, giriş doğrulama, araca özel şarj rotası hesaplama ve harita hizmetlerinin sunulması.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#F8FAFC] border border-black/5">
                    <h3 className="font-bold text-ink text-sm mb-1">Meşru Menfaat (KVKK m. 5/2-f)</h3>
                    <p className="text-xs text-ink-soft">
                      Uygulama güvenliğinin sağlanması, hataların tespit edilmesi, sahte ve bot trafiğinin önlenmesi.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#F8FAFC] border border-black/5">
                    <h3 className="font-bold text-ink text-sm mb-1">Açık Rıza (KVKK m. 5/1)</h3>
                    <p className="text-xs text-ink-soft">
                      Hassas cihaz konumu üzerinden en yakın istasyonların harita üzerinde gerçek zamanlı gösterimi.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#F8FAFC] border border-black/5">
                    <h3 className="font-bold text-ink text-sm mb-1">Hukuki Yükümlülük (KVKK m. 5/2-ç)</h3>
                    <p className="text-xs text-ink-soft">
                      Yetkili adli ve idari mercilerin yasal bilgi ve belge taleplerinin karşılanması.
                    </p>
                  </div>
                </div>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-ink">
                  4. Kişisel Verilerin Aktarılması
                </h2>
                <p>
                  Kişisel verileriniz, temel hizmetlerin sağlanabilmesi için gerekli teknik altyapı sağlayıcılarına aktarılmaktadır:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li><strong>Google Firebase:</strong> Kimlik doğrulama, kullanıcı profili ve veri tabanı barındırma hizmetleri.</li>
                  <li><strong>Google Maps & TomTom:</strong> Harita görselleştirme, istasyon aramaları ve coğrafi kodlama.</li>
                  <li><strong>Cloudflare:</strong> Form ve bot saldırılarını engelleme (Turnstile).</li>
                </ul>
                <p className="text-xs italic">
                  *Kişisel verileriniz hiçbir surette pazarlama veya reklam profillemesi amacıyla üçüncü kişilere satılmaz veya devredilmez.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-ink">
                  5. Verilerin Saklanması ve Silinmesi (Hesap Silme)
                </h2>
                <p>
                  Hesap ve araç verileriniz, üyeliğiniz devam ettiği sürece güvenli bulut ortamında saklanır. Kullanıcılar diledikleri an uygulama içindeki <strong>Profil → Ayarlar → Hesabı Sil</strong> adımlarını takip ederek tüm kişisel verilerinin kalıcı olarak silinmesini talep edebilirler. Hesap silme işlemi gerçekleştikten sonra kullanıcıya ait profil, araçlar, puanlar ve arama kayıtları sistemden geri döndürülemez biçimde kaldırılır.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-ink">
                  6. İlgili Kişinin (Veri Sahibinin) Hakları
                </h2>
                <p>
                  KVKK&apos;nın 11. maddesi uyarınca veri sahipleri olarak aşağıdaki haklara sahipsiniz:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                  <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme,</li>
                  <li>Kişisel verileriniz işlenmişse buna ilişkin bilgi talep etme,</li>
                  <li>Kişisel verilerin işlenme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
                  <li>Yurt içinde veya yurt dışında kişisel verilerin aktarıldığı üçüncü kişileri bilme,</li>
                  <li>Kişisel verilerin eksik veya yanlış işlenmiş olması hâlinde bunların düzeltilmesini isteme,</li>
                  <li>KVKK 7. maddesi çerçevesinde kişisel verilerin silinmesini veya yok edilmesini isteme,</li>
                  <li>Verilerin düzeltilmesi veya silinmesi hâlinde bu işlemlerin aktarılan üçüncü kişilere bildirilmesini isteme,</li>
                  <li>İşlenen verilerin münhasıran otomatik sistemler vasıtasıyla analiz edilmesi suretiyle kişinin kendisi aleyhine bir sonucun ortaya çıkmasına itiraz etme,</li>
                  <li>Kişisel verilerin kanuna aykırı olarak işlenmesi sebebiyle zarara uğraması hâlinde zararın giderilmesini talep etme.</li>
                </ul>
              </section>

              <section className="space-y-3 border-t border-black/10 pt-6">
                <h2 className="text-lg sm:text-xl font-bold text-ink">
                  7. Başvuru ve İletişim
                </h2>
                <p>
                  Yukarıda sıralanan haklarınıza ilişkin taleplerinizi, kimliğinizi tevsik edici belgelerle birlikte kayıtlı e-posta adresiniz üzerinden aşağıdaki iletişim kanalına iletebilirsiniz:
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
