'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Navigation2, Zap, SlidersHorizontal, Car, Shield, Compass, CheckCircle2, Route } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

export const Features: React.FC = () => {
  const features = [
    {
      title: 'OSRM Sapma Matrisi ile Akıllı Koridor İstasyonları (Spec 1)',
      description:
        'Otoyolda giderken tel örgünün veya bariyerin arkasında kalan bir istasyon haritada 200 metre görünse bile, oraya ulaşmak 40 dakika sürebilir. E-Route, OSRM /table matrisiyle gerçek gidiş-dönüş sürüş süresini ölçer ve sapması 10 dakikayı aşan istasyonları otomatik olarak eler.',
      icon: <Route className="w-6 h-6 text-brand" />,
      tag: 'Öne Çıkan',
      colSpan: 'md:col-span-2',
      badge: 'Gerçek Sapma Algoritması',
      highlights: [
        'Rotaya dik 600m koridordaki istasyonların taranması',
        '150m-600m arasındaki istasyonlara OSRM sürüş süresi hesabı',
        '10 dakikadan fazla saptıran istasyonların otomatik filtrelenmesi',
      ],
      visual: (
        <div className="mt-4 p-4 rounded-xl bg-ink text-white space-y-2.5 border border-white/10 font-mono text-xs">
          <div className="flex items-center justify-between text-[11px] text-ink-muted border-b border-white/10 pb-2">
            <span>Algoritma: OSRM Table Matrix</span>
            <span className="text-brand font-semibold">Detour &lt; 10 dk Filtresi</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-brand" />
              <span className="font-sans font-medium text-xs">Trugo Susurluk Dinlenme (180 kW DC)</span>
            </div>
            <span className="text-brand font-bold">+2 dk sapma</span>
          </div>
          <div className="flex items-center justify-between opacity-60">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <span className="font-sans font-medium text-xs">Köy Yolu Üzeri İstasyon (Bariyer Arkası)</span>
            </div>
            <span className="text-red-400 font-bold">+24 dk sapma (Elendi)</span>
          </div>
        </div>
      ),
    },
    {
      title: '38 Araçlık Dijital Garaj & Soket Uyumluluğu',
      description:
        'Togg T10X, Tesla Model Y/3, BYD Seal, Megane E-Tech, Hyundai Ioniq gibi Türkiye pazarındaki 38 modeli seçin. Aracınızın batarya (kWh) ve DC güç verisine göre istasyonlarda "Aracına uygun" rozeti görün, uyumsuz soketleri otomatik eleyin.',
      icon: <Car className="w-6 h-6 text-brand" />,
      tag: 'Kişiselleştirilmiş',
      colSpan: 'md:col-span-1',
      badge: '38 EV Modeli',
      highlights: [
        'Katalogdan otomatik dolum ve serbest düzenleme',
        'CCS2, Type 2 ve CHAdeMO (Nissan Leaf) uyumu',
        'Uyumsuz soketleri haritada soluklaştırma',
      ],
      visual: null,
    },
    {
      title: 'DB-First 81 İl Veritabanı (Sıfır Gecikme)',
      description:
        'Her harita kaydırmasında dış API kotası beklemezsiniz. Türkiye’nin 81 ilindeki istasyonlar Firestore önbelleğinde tutulur; harita kesintisiz ve anında yüklenir.',
      icon: <SlidersHorizontal className="w-6 h-6 text-dc" />,
      tag: 'Yüksek Performans',
      colSpan: 'md:col-span-1',
      badge: '81 İl Önbelleği',
      highlights: [
        'Harita kaydırırken sıfır ağ isteği',
        'İl ve ilçe bazlı hızlı filtreleme',
        'TomTom & Google Places ile zenginleştirilmiş veri',
      ],
      visual: null,
    },
    {
      title: 'Sessiz Canlı Sürüş Ekranı (Spec 2B)',
      description:
        'Dikkati dağıtmayan görsel manevra kartları, sürüş açısına dönen 3D harita ve ekranın kararmasını önleyen useKeepAwake entegrasyonu ile güvenli araç içi sürüş modu.',
      icon: <Compass className="w-6 h-6 text-brand" />,
      tag: 'Sürüş Asistanı',
      colSpan: 'md:col-span-1',
      badge: 'NavScreen',
      highlights: [
        'Dönüş manevra kartı ve mesafe göstergesi',
        'Önünüzdeki istasyonları 30 saniyede bir güncelleme',
        'Sürüş esnasında tek dokunuşla "Durağa ekle"',
      ],
      visual: null,
    },
    {
      title: 'Şeffaf Operatör Tarifeleri & Canlı Doluluk',
      description:
        'ZES, Trugo, Eşarj ve Voltrun operatörlerinin ilan ettiği güncel AC / DC / HPC kWh tarifelerini ve TomTom kaynaklı anlık soket doluluğunu sürpriz yaşamadan inceleyin.',
      icon: <Zap className="w-6 h-6 text-amber-500" />,
      tag: 'Şeffaf Bilgi',
      colSpan: 'md:col-span-1',
      badge: 'Canlı Veri',
      highlights: [
        'Operatör bazlı kW tarife şeffaflığı',
        'Müsait / Dolu anlık soket durumu',
        'Apple Haritalar ve Google Haritalar yönlendirmesi',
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
            Uygulama Yetenekleri
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight">
            Gerçek Veri ve Doğru Mühendislik ile Geliştirildi
          </h2>
          <p className="text-base text-ink-soft">
            E-Route, elektrikli araç sürüşünün gerçek zorluklarını çözmek için tasarlandı.
            Otoyol sapma sürelerinden garajınızdaki aracın soket uyumuna kadar her detay düşünülmüştür.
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
