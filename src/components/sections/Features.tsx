'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Navigation2, Zap, SlidersHorizontal, Car, Shield, Compass, CheckCircle2, Route } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

export const Features: React.FC = () => {
  const features = [
    {
      title: 'Otoyol Boyunca Akıllı Şarj Durakları',
      description:
        'Yolculuk sırasında haritada yakın görünen ama otoyol bariyerinin arkasında kaldığı için saatler kaybettiren istasyonlarla vakit kaybetmeyin. e-route, güzergahınız üzerindeki ve doğrudan otoyol tesislerinde bulunan en hızlı durakları seçer.',
      icon: <Route className="w-6 h-6 text-brand" />,
      tag: 'Akıllı Rota',
      colSpan: 'md:col-span-2',
      badge: 'Minimum Sapma',
      highlights: [
        'Güzergah üzerindeki dinlenme tesisleri ve hızlı şarj noktaları',
        'Rotadan gereksiz uzaklaşmayı önleyen koridor taraması',
        'Tahmini varış saati ve batarya seviyesi hesabı',
      ],
      visual: (
        <div className="mt-4 p-4 rounded-xl bg-ink text-white space-y-2.5 border border-white/10 font-sans text-xs">
          <div className="flex items-center justify-between text-[11px] text-ink-muted border-b border-white/10 pb-2">
            <span>Güzergah Üzeri Şarj Noktaları</span>
            <span className="text-brand font-semibold">Otoyol Tesisleri</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-brand" />
              <span className="font-medium text-xs">Trugo Susurluk Dinlenme (180 kW DC)</span>
            </div>
            <span className="text-brand font-bold">Otoyol Üzeri</span>
          </div>
          <div className="flex items-center justify-between opacity-75">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-dc" />
              <span className="font-medium text-xs">ZES Akhisar Oksijen Dinlenme (180 kW DC)</span>
            </div>
            <span className="text-dc font-bold">Otoyol Üzeri</span>
          </div>
        </div>
      ),
    },
    {
      title: '38+ Araçlık Garaj & Soket Uyumluluğu',
      description:
        'Togg T10X, Tesla Model Y/3, BYD Seal, Megane E-Tech, Hyundai Ioniq ve onlarca popüler model. Aracınızı seçin; batarya kapasitenize ve soket tipinize tam uyumlu istasyonları anında görün.',
      icon: <Car className="w-6 h-6 text-brand" />,
      tag: 'Kişiselleştirilmiş',
      colSpan: 'md:col-span-1',
      badge: '38+ EV Modeli',
      highlights: [
        'Türkiye pazarındaki tüm popüler elektrikli araçlar',
        'CCS2 ve Type 2 soket türlerine göre akıllı filtreleme',
        'Aracınızın şarj gücüne uygun istasyon önerileri',
      ],
      visual: null,
    },
    {
      title: 'Tüm Operatörler Tek Haritada',
      description:
        'Telefonunuzu onlarca farklı operatör uygulamasıyla doldurmayın. Trugo, ZES, Eşarj, Otopriz ve tüm ağları tek harita üzerinden keşfedin.',
      icon: <SlidersHorizontal className="w-6 h-6 text-dc" />,
      tag: 'Tek Uygulama',
      colSpan: 'md:col-span-1',
      badge: '81 İl',
      highlights: [
        '81 ilde kesintisiz istasyon taraması',
        'İl ve ilçe bazında hızlı arama',
        'HPC (>150kW), DC ve AC hızlı filtreleme',
      ],
      visual: null,
    },
    {
      title: 'Sürüşe Odaklı Canlı Ekran',
      description:
        'Dikkatinizi yoldan ayırmadan sonraki şarj durağınızı, kalan mesafenizi ve önünüzdeki istasyonları tek bakışta takip edin.',
      icon: <Compass className="w-6 h-6 text-brand" />,
      tag: 'Sürüş Kolaylığı',
      colSpan: 'md:col-span-1',
      badge: 'Canlı Takip',
      highlights: [
        'Kalan mesafe ve tahmini şarj durumu',
        'Önünüzdeki şarj istasyonlarını canlı izleme',
        'Dilediğiniz an tek tıkla ara durak ekleme',
      ],
      visual: null,
    },
    {
      title: 'Şeffaf Tarifeler & Harita Entegrasyonu',
      description:
        'İstasyonların anlık soket doluluklarını ve resmi kWh fiyatlarını sürpriz yaşamadan görün. Tek dokunuşla Apple veya Google Haritalar’a aktarın.',
      icon: <Zap className="w-6 h-6 text-amber-500" />,
      tag: 'Şeffaf Bilgi',
      colSpan: 'md:col-span-1',
      badge: 'Güncel Bilgi',
      highlights: [
        'Operatör bazlı şeffaf kWh fiyatları',
        'Müsait ve kullanımda olan soket sayısı',
        'Apple Haritalar & Google Haritalar ile tek tıkla sürüş',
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
            Elektrikli Araç Sürüşünü Kolaylaştıran Özellikler
          </h2>
          <p className="text-base text-ink-soft">
            e-route, uzun yolculuklarda ve şehir içinde şarj arama stresini ortadan kaldırmak için tasarlandı.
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
