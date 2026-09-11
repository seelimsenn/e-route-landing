'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, Shield, FileText, ArrowUp, Route } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Version string formatted per AGENTS.md rule: v[Major].[Minor].[Patch].[YYMMDDHHMMSS]
  const versionString = 'v1.0.0.260911104750';

  return (
    <footer className="bg-ink text-white pt-16 pb-12 border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Col 1: Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center border border-white/20">
                <Image
                  src="/assets/favicon.png"
                  alt="E-Route Logo"
                  width={28}
                  height={28}
                  className="object-contain"
                />
              </div>
              <span className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
                E-Route
                <span className="w-2 h-2 rounded-full bg-brand inline-block" />
              </span>
            </Link>

            <p className="text-ink-muted text-xs sm:text-sm leading-relaxed max-w-sm">
              Elektrikli araç kullanıcıları için şarj istasyonu bulma ve rota planlama mobil uygulaması.
            </p>

            <div className="flex items-center gap-2 text-xs text-ink-muted">
              <Mail className="w-4 h-4 text-brand" />
              <a href="mailto:eroute.dev@gmail.com" className="hover:text-white transition-colors">
                eroute.dev@gmail.com
              </a>
            </div>

            {/* Required Data Source Attributions */}
            <div className="pt-2 text-[11px] text-ink-muted/70 space-y-1">
              <p>© OpenStreetMap katkıcıları • OSRM Rota Motoru</p>
              <p>İstasyon verisi: TomTom, Google Places ve Açık Veri Kaynakları</p>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="md:col-span-3 space-y-3 text-left">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Hızlı Bağlantılar
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-ink-muted">
              <li>
                <a href="#ozellikler" className="hover:text-brand transition-colors">
                  Uygulama Yetenekleri
                </a>
              </li>
              <li>
                <a href="#simulator" className="hover:text-brand transition-colors">
                  Canlı Rota Simülasyonu
                </a>
              </li>
              <li>
                <a href="#arayuz" className="hover:text-brand transition-colors">
                  Ekran Arayüzleri
                </a>
              </li>
              <li>
                <a href="#sss" className="hover:text-brand transition-colors">
                  Sıkça Sorulan Sorular
                </a>
              </li>
              <li>
                <a href="#iletisim" className="hover:text-brand transition-colors">
                  Erken Erişim Başvurusu
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Legal & Privacy */}
          <div className="md:col-span-4 space-y-3 text-left">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Yasal & Güvenlik
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-ink-muted">
              <li>
                <Link
                  href="/kvkk"
                  className="hover:text-brand transition-colors flex items-center gap-1.5"
                >
                  <FileText className="w-3.5 h-3.5 text-brand" />
                  <span>KVKK Aydınlatma Metni</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/gizlilik-sozlesmesi"
                  className="hover:text-brand transition-colors flex items-center gap-1.5"
                >
                  <Shield className="w-3.5 h-3.5 text-brand" />
                  <span>Gizlilik Sözleşmesi & Politikası</span>
                </Link>
              </li>
              <li className="pt-2 text-[11px] text-ink-muted/80 leading-relaxed">
                6698 sayılı KVKK gereği konum verisi yalnızca uygulama ön planda çalışırken anlık olarak işlenir; arka planda konum izleme yapılmaz.
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar with Copyright & Required Version string */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <p>© {new Date().getFullYear()} E-Route. Tüm hakları saklıdır.</p>
            <span className="hidden sm:inline text-white/20">•</span>
            {/* Strict Version String per AGENTS.md rule */}
            <span className="font-mono text-[11px] bg-white/5 px-2.5 py-1 rounded-md border border-white/10 text-brand-soft">
              {versionString}
            </span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-xs text-ink-muted hover:text-white transition-colors"
            aria-label="Yukarı Çık"
          >
            <span>Başa Dön</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
