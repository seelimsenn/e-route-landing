'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Map, ListFilter, Route, Zap, CheckCircle2 } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

interface ScreenTab {
  id: string;
  title: string;
  badge: string;
  icon: React.ReactNode;
  heading: string;
  details: string;
  points: string[];
  imageSrc: string;
  imageAlt: string;
}

export const AppScreenshots: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('map');

  const tabs: ScreenTab[] = [
    {
      id: 'map',
      title: 'Harita',
      badge: 'Canlı Harita',
      icon: <Map className="w-4 h-4" />,
      heading: 'Tek Haritada Tüm İstasyonlar & Güç Filtreleri',
      details:
        'Konumunuzun çevresindeki tüm şarj noktalarını anında görüntüleyin. Arama kutusunun altındaki HPC (>150kW), DC ve AC hızlı filtre butonları ile sadece aracınıza uygun güçteki şarj noktalarını listeleyin.',
      points: [
        'HPC, DC ve AC şarj güçlerine göre anlık filtreleme',
        'Yakındaki istasyonların mesafe ve soket özetleri',
        'Konum bazlı kesintisiz harita deneyimi',
      ],
      imageSrc: '/assets/screen-map.png',
      imageAlt: 'e-route Harita ve İstasyon Filtreleme Ekranı',
    },
    {
      id: 'stations',
      title: 'İstasyonlar',
      badge: 'Liste Görünümü',
      icon: <ListFilter className="w-4 h-4" />,
      heading: 'Gelişmiş Arama ve İl / İlçe Filtreleme',
      details:
        'İstasyonları haritaya bağlı kalmadan liste halinde inceleyin. Mesafeye göre sıralayın, Türkiye’nin 81 il ve ilçesini seçerek dilediğiniz bölgedeki istasyonları listeleyin.',
      points: [
        'Trugo, Otopriz, ZES ve tüm ağlar tek listede',
        'Mesafeye göre artan ve azalan akıllı sıralama',
        'Soket sayıları, kW güçleri ve net adres bilgisi',
      ],
      imageSrc: '/assets/screen-stations.png',
      imageAlt: 'e-route İstasyonlar Listesi Ekranı',
    },
    {
      id: 'route',
      title: 'Akıllı Rota',
      badge: 'Rota Planlama',
      icon: <Route className="w-4 h-4" />,
      heading: 'Güzergah Boyunca Şarj Durakları & Harita Entegrasyonu',
      details:
        'Varış noktanızı belirleyin; e-route güzergahınız üzerindeki tüm istasyonları tarasın, seyahat sürenizi hesaplasın. Tek dokunuşla Apple Haritalar veya Google Haritalar’a aktararak yola çıkın.',
      points: [
        'Koridor boyunca 100’den fazla istasyon taraması',
        'Toplam seyahat süresi ve en hızlı güzergah önerisi',
        'Tek tıkla Apple Haritalar ve Google Haritalar ile sürüş',
      ],
      imageSrc: '/assets/screen-route.png',
      imageAlt: 'e-route Akıllı Rota Planlama Ekranı',
    },
    {
      id: 'detail',
      title: 'İstasyon Detayı',
      badge: 'Şeffaf Bilgi',
      icon: <Zap className="w-4 h-4" />,
      heading: 'Canlı Soket Durumu & Şeffaf kWh Fiyatları',
      details:
        'İstasyona varmadan önce güncel fiyat tarifesini, toplam ve boş soket sayısını, soket güçlerini (kW) ve açık adresini inceleyin. Sürpriz yaşamadan şarjınızı planlayın.',
      points: [
        'İşletmeci tarafından ilan edilen güncel kWh fiyat tarifesi',
        'Anlık müsait ve kullanımda olan soket sayısı',
        'Tek tıkla doğrudan seçili istasyona rota oluşturma',
      ],
      imageSrc: '/assets/screen-station-detail.png',
      imageAlt: 'e-route İstasyon Detayı ve Canlı Fiyat Ekranı',
    },
  ];

  const currentTab = tabs.find((t) => t.id === activeTab) || tabs[0];

  return (
    <section id="ekranlar" className="py-24 bg-[#F1F4F6] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <Badge variant="brand" size="md">
            Uygulama Arayüzü
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight">
            Gerçek Ekranlar, Kolay ve Sade Deneyim
          </h2>
          <p className="text-base text-ink-soft">
            Karmaşık menüler olmadan, ihtiyacınız olan şarj istasyonunu ve en verimli rotayı saniyeler içinde bulun.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeTab === tab.id
                  ? 'bg-ink text-white shadow-floating'
                  : 'bg-white text-ink-soft hover:text-ink hover:bg-white/80 border border-black/5'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.title}</span>
            </button>
          ))}
        </div>

        {/* Showcase Box */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="bg-white rounded-3xl p-6 sm:p-10 border border-black/5 shadow-floating"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Description */}
              <div className="lg:col-span-7 space-y-5 text-left">
                <Badge variant="brand" size="sm">
                  {currentTab.badge}
                </Badge>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-ink leading-tight">
                  {currentTab.heading}
                </h3>
                <p className="text-sm sm:text-base text-ink-soft leading-relaxed">
                  {currentTab.details}
                </p>
                <ul className="space-y-3 pt-2">
                  {currentTab.points.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-ink font-medium">
                      <div className="w-5 h-5 rounded-full bg-brand-soft text-brand-dark flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand" />
                      </div>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Real Screenshot Device Frame */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-[260px] sm:w-[290px]">
                  {/* Phone Chassis */}
                  <div className="relative rounded-[42px] p-2.5 bg-gradient-to-b from-[#1F2E3B] to-[#0A1620] shadow-2xl border-[3px] border-[#384C5C]/50">
                    {/* Top Island */}
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 w-20 h-3.5 bg-black rounded-full z-30 flex items-center justify-end px-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#102230] border border-white/20" />
                    </div>

                    {/* Screenshot Container */}
                    <div className="relative rounded-[34px] overflow-hidden bg-white shadow-inner">
                      <Image
                        src={currentTab.imageSrc}
                        alt={currentTab.imageAlt}
                        width={470}
                        height={1024}
                        className="w-full h-auto object-cover select-none"
                        priority
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
