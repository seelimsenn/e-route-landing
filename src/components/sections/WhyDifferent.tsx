'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Route,
  Compass,
  XCircle,
  CheckCircle2,
  Zap,
  MapPin,
  Clock,
  ShieldAlert,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

export const WhyDifferent: React.FC = () => {
  const comparisonPoints = [
    {
      feature: 'İstasyon Listeleme Kapsamı',
      classic: 'Yalnızca anlık konumunuzun etrafındaki (5-10 km) birkaç istasyonu gösterir; 300 km ilerideki durakları önceden göremezsiniz.',
      eroute: 'Başlangıçtan varışa kadar güzergah üzerindeki TÜM istasyonları (100+ durak) tek listede ve harita akışında önünüze serer.',
      highlight: true,
    },
    {
      feature: 'Otoyol Rotası ve Sapma Süresi',
      classic: 'Kuş uçuşu mesafeye bakar; bariyer arkasında kalan veya 30-40 dakika sapa köy yollarındaki istasyonlara yönlendirerek vakit kaybettirir.',
      eroute: 'Doğrudan otoyol dinlenme tesislerini ve ana arterleri önceler; rotanızdan uzaklaştırmadan minimum sapmayla şarj olmanızı sağlar.',
      highlight: true,
    },
    {
      feature: 'Şarj Ağları ve Operatörler',
      classic: 'Her operatör yalnızca kendi istasyonunu gösterir; sürücü telefonunda 5-6 farklı uygulama arasında kaybolur.',
      eroute: 'Trugo, ZES, Eşarj, Otopriz ve tüm operatörleri tek bir ekranda ve canlı fiyatlarıyla birleştirir.',
      highlight: false,
    },
    {
      feature: 'Elektrikli Araca Özel Hesaplama',
      classic: 'Benzinli araç mantığıyla çalışır; batarya kapasitenizi, şarj gücünüzü veya tüketiminizi hesaba katmaz.',
      eroute: '38+ araçlık katalogdan batarya ve tüketim verinizi alarak güvenli varış seviyenizi tam hesaplar.',
      highlight: false,
    },
  ];

  return (
    <section id="neden-eroute" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <Badge variant="brand" size="md">
            Neden e-route?
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink tracking-tight">
            Klasik Haritaların Yapamadığını Yapıyoruz
          </h2>
          <p className="text-base sm:text-lg text-ink-soft leading-relaxed">
            Standart navigasyon uygulamaları benzinli araç alışkanlıklarıyla tasarlanmıştır.
            e-route ise elektrikli araçla uzun yola çıktığınızda karşılaşacağınız gerçek zorlukları
            çözmek için geliştirildi.
          </p>
        </div>

        {/* Two Core Pillar Cards (User-Requested Differentiators) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Core Differentiator 1: Full Corridor Station Scanning */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl p-8 bg-gradient-to-b from-[#F8FAFC] to-white border border-brand/20 shadow-resting relative overflow-hidden flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-brand/10 rounded-full blur-3xl pointer-events-none" />
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl bg-brand-soft text-brand flex items-center justify-center shadow-sm">
                  <Route className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold text-brand uppercase tracking-wider bg-brand-soft/60 px-3 py-1 rounded-full">
                  Fark 1 • Tam Güzergah Kapsamı
                </span>
              </div>

              <h3 className="text-2xl font-bold text-ink mb-3 leading-snug">
                Sadece Yakınınızdakileri Değil, 500 km&apos;lik Koridorun Tamamını Görün
              </h3>

              <p className="text-sm text-ink-soft leading-relaxed mb-6">
                Diğer harita uygulamaları sadece anlık olarak bulunduğunuz yerin 5-10 km etrafındaki istasyonları listeler. Uzun yola çıkarken 300 km sonra nerede şarj olacağınızı bilemezsiniz.
              </p>

              <div className="bg-white rounded-2xl p-4 border border-black/5 shadow-inner space-y-3">
                <div className="flex items-start gap-2.5 text-xs text-ink-muted">
                  <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <span><strong>Diğer Uygulamalar:</strong> Sadece anlık konum çevresini gösterir; rota ilerisindeki istasyonları gizler.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-ink font-medium">
                  <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                  <span><strong>e-route:</strong> Rotayı çizdiğiniz an, varış noktasına kadar güzergahtaki <strong>100&apos;den fazla istasyonu</strong> tek haritada ve sıralı listede sunar.</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-black/5 flex items-center gap-2 text-xs font-semibold text-brand">
              <span>Tüm güzergah kontrolünüz altında</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </motion.div>

          {/* Core Differentiator 2: Minimum Detour, Highway Focused */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-3xl p-8 bg-gradient-to-b from-[#F8FAFC] to-white border border-dc/20 shadow-resting relative overflow-hidden flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-dc/10 rounded-full blur-3xl pointer-events-none" />
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl bg-dc-soft text-dc flex items-center justify-center shadow-sm">
                  <Clock className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold text-dc uppercase tracking-wider bg-dc-soft/60 px-3 py-1 rounded-full">
                  Fark 2 • Sıfır Zaman Kaybı
                </span>
              </div>

              <h3 className="text-2xl font-bold text-ink mb-3 leading-snug">
                Kuş Uçuşu Yanılsaması Yok: Otoyoldan Ayrılmayan Minimum Sapma
              </h3>

              <p className="text-sm text-ink-soft leading-relaxed mb-6">
                Sıradan haritalar kuş uçuşu mesafeye bakar. Haritada 500 metre görünen bir istasyon aslında otoyol bariyerinin arkasında kalabilir veya 40 dakikalık sapa bir köy yolunda olabilir.
              </p>

              <div className="bg-white rounded-2xl p-4 border border-black/5 shadow-inner space-y-3">
                <div className="flex items-start gap-2.5 text-xs text-ink-muted">
                  <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <span><strong>Diğer Uygulamalar:</strong> Bariyer arkasındaki ters istasyonlara sokarak saatler kaybettirir.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-ink font-medium">
                  <CheckCircle2 className="w-4 h-4 text-dc shrink-0 mt-0.5" />
                  <span><strong>e-route:</strong> Doğrudan otoyol dinlenme tesislerini önceler; rotadan uzaklaştırmadan <strong>minimum sapmayla</strong> şarj molası verir.</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-black/5 flex items-center gap-2 text-xs font-semibold text-dc">
              <span>Yolunuzdan ayrılmadan hızlı şarj</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </motion.div>
        </div>

        {/* Detailed Side-by-Side Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-[#0D2233] text-white rounded-3xl p-6 sm:p-10 shadow-2xl border border-white/10"
        >
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-brand">
              Detaylı Karşılaştırma
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Klasik Navigasyonlar vs. e-route
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Table Header */}
            <div className="hidden md:contents text-xs font-bold uppercase tracking-wider text-ink-muted pb-3 border-b border-white/10">
              <div className="col-span-4">Özellik</div>
              <div className="col-span-4 text-red-300">Klasik Navigasyon / Haritalar</div>
              <div className="col-span-4 text-brand">e-route Akıllı Şarj Asistanı</div>
            </div>

            {/* Table Rows */}
            {comparisonPoints.map((row, idx) => (
              <div
                key={idx}
                className="col-span-1 md:col-span-12 grid grid-cols-1 md:grid-cols-12 gap-4 py-4 border-b border-white/10 items-start text-xs sm:text-sm"
              >
                <div className="col-span-1 md:col-span-4 font-bold text-white flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-brand shrink-0" />
                  <span>{row.feature}</span>
                </div>

                <div className="col-span-1 md:col-span-4 bg-white/5 md:bg-transparent p-3 md:p-0 rounded-xl text-ink-muted flex items-start gap-2">
                  <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <span>{row.classic}</span>
                </div>

                <div className="col-span-1 md:col-span-4 bg-brand/10 md:bg-transparent p-3 md:p-0 rounded-xl text-white font-medium flex items-start gap-2 border border-brand/20 md:border-none">
                  <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                  <span>{row.eroute}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
