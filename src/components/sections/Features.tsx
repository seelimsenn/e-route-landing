'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Navigation2, Zap, SlidersHorizontal, BatteryCharging, Star, Shield, Car, CheckCircle2 } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

export const Features: React.FC = () => {
  const features = [
    {
      title: 'Aracınıza Özel Akıllı Rota ve Şarj Durakları',
      description:
        'Togg T10X, Tesla Model Y, Megane E-Tech veya kendi elektrikli aracınızı seçin. E-Route, batarya kapasitenizi, rota eğimini ve tüketimi hesaplayarak minimum durakla en hızlı varış planını oluşturur.',
      icon: <Navigation2 className="w-6 h-6 text-brand" />,
      tag: 'Öne Çıkan',
      colSpan: 'md:col-span-2',
      badge: 'Batarya Algoritmik',
      highlights: [
        'Kalkış ve varış batarya yüzdesi hedefleme',
        'Durakta önerilen şarj süresi (örn: 18 dk)',
        'Alternatif rota ve şarj istasyonu kıyaslaması',
      ],
      visual: (
        <div className="mt-4 p-4 rounded-xl bg-ink text-white space-y-2.5 border border-white/10 font-mono text-xs">
          <div className="flex items-center justify-between text-[11px] text-ink-muted border-b border-white/10 pb-2">
            <span>Rota: İstanbul → İzmir (479 km)</span>
            <span className="text-brand font-semibold">1 Mola Yeterli</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-brand" />
              <span className="font-sans font-medium text-xs">Trugo Susurluk Dinlenme (180 kW)</span>
            </div>
            <span className="text-brand font-bold">%18 → %78 (22 dk)</span>
          </div>
          <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
            <div className="bg-brand h-full rounded-full w-3/4" />
          </div>
        </div>
      ),
    },
    {
      title: 'Tüm Operatörler & Soket Tipleri',
      description:
        'ZES, Trugo, Eşarj, Voltrun ve bağımsız istasyonları tek bir haritada birleştirin. CCS2, Type 2, kW gücü ve soket sayısına göre anlık filtreleyin.',
      icon: <SlidersHorizontal className="w-6 h-6 text-dc" />,
      tag: 'Kapsamlı Filtre',
      colSpan: 'md:col-span-1',
      badge: 'Tüm Ağlar',
      highlights: [
        'DC Hızlı (>150kW) & AC ayrımı',
        'Soket uygunluğu (CCS2, Tip 2)',
        'Otoyol dinlenme tesisleri filtresi',
      ],
      visual: (
        <div className="mt-4 flex flex-wrap gap-1.5">
          <Badge variant="dc" size="sm">CCS2 (DC)</Badge>
          <Badge variant="ac" size="sm">Tip 2 (AC)</Badge>
          <Badge variant="neutral" size="sm">180 kW+</Badge>
          <Badge variant="brand" size="sm">ZES</Badge>
          <Badge variant="brand" size="sm">Trugo</Badge>
          <Badge variant="brand" size="sm">Eşarj</Badge>
          <Badge variant="brand" size="sm">Voltrun</Badge>
        </div>
      ),
    },
    {
      title: 'Canlı Müsaitlik & Fiyat Şeffaflığı',
      description:
        'Dolu istasyonlara gidip sıra beklemeyin. Anlık boş soket durumunu görün ve operatörlerin güncel kWh fiyatlarını yan yana karşılaştırın.',
      icon: <Zap className="w-6 h-6 text-brand" />,
      tag: 'Canlı Takip',
      colSpan: 'md:col-span-1',
      badge: 'Zaman Kazandırır',
      highlights: [
        'Anlık meşgul / boş soket sayısı',
        'kWh birim fiyat göstergesi',
        'Giriş ve çalışma saatleri',
      ],
      visual: null,
    },
    {
      title: 'Dijital Garaj & Araç Profili',
      description:
        'Aracınızın fabrika tüketim verilerini ve şarj eğrisini kaydedin. E-Route hesaplamalarını sizin aracınızın batarya sağlığına ve hız alışkanlıklarınıza göre kişiselleştirir.',
      icon: <Car className="w-6 h-6 text-brand" />,
      tag: 'Kişiselleştirilmiş',
      colSpan: 'md:col-span-1',
      badge: 'Tüm Modeller',
      highlights: [
        'Togg T10X, Tesla, Renault, BYD vb.',
        'Maksimum DC kabul gücü limiti',
        'Menzil tahminleme algoritması',
      ],
      visual: null,
    },
    {
      title: 'Doğrulanmış Sürücü Yorumları & Puanlama',
      description:
        'Sadece gerçek elektrikli araç kullanıcılarının paylaştığı istasyon puanları, arızalı soket bildirimleri, kahve ve restoran olanakları ile yola hazırlıklı çıkın.',
      icon: <Star className="w-6 h-6 text-amber-500" />,
      tag: 'Topluluk Gücü',
      colSpan: 'md:col-span-1',
      badge: 'Güvenilir',
      highlights: [
        'Çalışmayan soket uyarıları',
        'Yeme-içme ve WC puanları',
        'Gerçek sürücü fotoğrafları',
      ],
      visual: null,
    },
  ];

  return (
    <section id="ozellikler" className="py-24 bg-[#F8FAFC] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <Badge variant="brand" size="md">
            Benzersiz Yetenekler
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight">
            Elektrikli Araç Yolculuklarını Kolaylaştıran Özellikler
          </h2>
          <p className="text-base text-ink-soft">
            E-Route, sıradan bir harita uygulamasından fazlasıdır. Bataryanızın kapasitesine,
            hava şartlarına ve gerçek şarj hızlarına göre sizi hedefinize en verimli şekilde ulaştırır.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`bg-white rounded-2xl p-6 sm:p-8 shadow-resting hover:shadow-floating transition-all duration-300 border border-black/5 flex flex-col justify-between ${feature.colSpan}`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-soft/70 flex items-center justify-center">
                    {feature.icon}
                  </div>
                  <Badge variant="neutral" size="sm">
                    {feature.badge}
                  </Badge>
                </div>

                <h3 className="text-xl font-bold text-ink mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-ink-soft leading-relaxed mb-4">
                  {feature.description}
                </p>

                <ul className="space-y-2 mb-4">
                  {feature.highlights.map((item, hIdx) => (
                    <li key={hIdx} className="flex items-center gap-2 text-xs font-medium text-ink">
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {feature.visual && <div>{feature.visual}</div>}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
