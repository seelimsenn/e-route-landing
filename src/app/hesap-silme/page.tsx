import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Trash2, Mail } from 'lucide-react';
import { Navbar } from '@/components/sections/Navbar';
import { Footer } from '@/components/sections/Footer';

export const metadata: Metadata = {
  title: 'Hesap ve Veri Silme',
  description: 'E-Route hesabını ve hesaba bağlı verileri silme adımları; silinen ve saklanabilen veriler.',
  alternates: {
    canonical: '/hesap-silme',
  },
};

export default function AccountDeletionPage() {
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
                <Trash2 className="w-3.5 h-3.5" />
                <span>E-Route Mobil Uygulama</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-ink tracking-tight">
                E-Route — Hesap ve Veri Silme
              </h1>
              <p className="text-xs text-ink-muted mt-2">Son güncelleme: 20 Ekim 2026</p>
            </div>

            <div className="space-y-8 text-sm sm:text-base text-ink-soft leading-relaxed">
              <p className="text-ink font-medium leading-relaxed bg-[#F8FAFC] p-4 rounded-xl border border-black/5">
                E-Route (geliştiriciler: Melik Mirza Çelik ve Selim Şen) hesabını ve hesabına bağlı verileri dilediğin
                an silebilirsin. Bu sayfa iki silme yolunu ve silinen ile saklanabilen verileri anlatır.
              </p>

              <section className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-ink">1. Uygulama içinden sil (önerilen)</h2>
                <ol className="list-decimal pl-5 space-y-1.5">
                  <li>E-Route&apos;u aç, ana ekranda arama çubuğunun yanındaki profil simgesine dokun.</li>
                  <li>
                    <strong>Hesap Ayarları</strong>&apos;nı seç.
                  </li>
                  <li>
                    <strong>Hesabı sil</strong> bölümünde şifreni gir ve <strong>Hesabı sil</strong>&apos;e dokun.
                  </li>
                  <li>
                    Açılan uyarıda <strong>Hesabı sil</strong>&apos;i onayla.
                  </li>
                </ol>
                <p>Silme anında tamamlanır, kalıcıdır ve geri alınamaz.</p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-ink">2. Uygulamaya erişemiyorsan e-posta ile sil</h2>
                <p>
                  Hesabına kayıtlı e-posta adresinden <strong>eroute.dev@gmail.com</strong> adresine &ldquo;Hesap silme
                  talebi&rdquo; konulu bir e-posta gönder. Kimliğini doğrulamak için kayıtlı e-posta adresinden yazman
                  gerekir. Talebini en geç 30 gün içinde sonuçlandırır ve sana haber veririz.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-ink">Silinen veriler</h2>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Hesap kaydın (e-posta adresin ve Firebase Authentication kaydı)</li>
                  <li>Profilin (görünen adın)</li>
                  <li>Kayıtlı araçların</li>
                  <li>İstasyonlara verdiğin tüm puanlar ve yorumlar</li>
                  <li>Engellediğin kullanıcıların listesi</li>
                  <li>Senin gönderdiğin şikâyet kayıtları</li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-ink">Saklanabilen veriler</h2>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    Başka kullanıcıların senin yorumların hakkında gönderdiği şikâyet kayıtları, moderasyon kaydı olarak
                    kalabilir. Bu kayıtlar yalnızca teknik kimlik numaraları, şikâyet nedeni ve tarih içerir; adın,
                    e-postan ya da yorum metnin bulunmaz.
                  </li>
                  <li>Konum bilgin zaten saklanmaz; yalnızca rota ve yakın istasyon hesabı için kullanılır.</li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-ink">Misafir olarak kullanıyorsan</h2>
                <p>
                  Misafir kullanımda hesap açılmaz. Misafir modunda oluşan geçici anonim hesap ve ona bağlı engel ve
                  şikâyet kayıtları, uygulamada <strong>Profil → Misafir hesabını sil</strong> ile ya da misafir
                  modundan çıkıp <strong>Giriş yap veya hesap oluştur</strong>&apos;a geçtiğinde silinir.
                </p>
              </section>

              <section className="space-y-3 border-t border-black/10 pt-6">
                <h2 className="text-lg sm:text-xl font-bold text-ink">İletişim</h2>
                <p>
                  Ayrıntılar için{' '}
                  <Link href="/gizlilik-sozlesmesi" className="text-brand underline">
                    Gizlilik Sözleşmesi
                  </Link>
                  &apos;ne bakabilir, sorularını bize iletebilirsin:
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
