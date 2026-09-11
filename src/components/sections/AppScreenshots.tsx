'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Map, Zap, Route, Car, Check, ChevronRight } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

interface ScreenTab {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  icon: React.ReactNode;
  content: {
    heading: string;
    details: string;
    points: string[];
    screenUi: React.ReactNode;
  };
}

export const AppScreenshots: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('map');

  const tabs: ScreenTab[] = [
    {
      id: 'map',
      title: 'Canlı İstasyon Haritası',
      subtitle: '81 ilde tek dokunuşla en yakın soketler',
      badge: 'Ana Ekran',
      icon: <Map className="w-4 h-4" />,
      content: {
        heading: 'Yüksek Hızlı İstasyon Ağı Haritanızda',
        details:
          'ZES, Trugo, Eşarj ve diğer tüm ağlar harita üzerinde net pinlerle gösterilir. DC ve AC rozetleri sayesinde aracınıza uygun soketi göz açıp kapayıncaya kadar bulun.',
        points: [
          'Canlı mesafe ve kalan sürüş süresi',
          'Yakınlaştırmaya duyarlı kümeleme (clustering)',
          'Tek dokunuşla Apple Maps ve Google Maps navigasyonuna aktarım',
        ],
        screenUi: (
          <div className="bg-[#0D2233] text-white p-5 rounded-3xl h-[420px] flex flex-col justify-between border border-white/10 relative overflow-hidden">
            {/* Top Search bar */}
            <div className="glass-surface-dark p-3 rounded-xl flex items-center justify-between z-10">
              <span className="text-xs text-ink-muted">İstasyon veya ilçe ara...</span>
              <Badge variant="dc" size="sm">Filtreler (3)</Badge>
            </div>
            {/* Map vector abstraction */}
            <div className="absolute inset-0 flex items-center justify-center opacity-25 pointer-events-none">
              <svg width="300" height="300" viewBox="0 0 100 100" fill="none" stroke="#2E9E73" strokeWidth="1">
                <circle cx="50" cy="50" r="40" strokeDasharray="3 3" />
                <circle cx="50" cy="50" r="25" />
                <circle cx="50" cy="50" r="10" />
              </svg>
            </div>
            {/* Station Preview Card */}
            <div className="glass-surface-dark p-4 rounded-2xl z-10 border border-white/15 space-y-2">
              <div className="flex items-center justify-between">
                <Badge variant="dc" size="sm">180 kW DC</Badge>
                <span className="text-xs text-brand font-bold">2/2 Boş</span>
              </div>
              <p className="font-bold text-sm">Trugo Otoyol Dinlenme</p>
              <div className="flex justify-between text-xs text-ink-muted">
                <span>3.2 km uzaklıkta</span>
                <span className="text-white font-semibold">₺8.90 / kWh</span>
              </div>
            </div>
          </div>
        ),
      },
    },
    {
      id: 'station-detail',
      title: 'İstasyon Detay & Canlı Fiyat',
      subtitle: 'Soket durumları, fiyat ve olanaklar',
      badge: 'Detay',
      icon: <Zap className="w-4 h-4" />,
      content: {
        heading: 'Sürpriz Yok: Fiyatlar ve Soketler Net',
        details:
          'İstasyonun aktif çalışma saatleri, kW başına tarife, soket türleri (CCS2, Tip 2) ve tesisteki olanaklar (kafe, restoran, WC, dinlenme alanı) tek bir ekranda toplanır.',
        points: [
          'Gerçek zamanlı arıza ve bakım durumu',
          'Kullanıcı puanları ve sürücü tavsiyeleri',
          'Bağlantı tipi ve maksimum şarj hızı',
        ],
        screenUi: (
          <div className="bg-[#F8FAFC] p-5 rounded-3xl h-[420px] flex flex-col justify-between border border-black/10 text-ink shadow-inner">
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <Badge variant="dc" size="sm">YÜKSEK GERİLİM DC</Badge>
                  <h4 className="text-base font-extrabold text-ink mt-1">ZES Maslak Opet</h4>
                  <p className="text-xs text-ink-soft">Büyükdere Cad. No: 245 • Sarıyer</p>
                </div>
                <span className="text-sm font-extrabold text-brand bg-brand-soft px-2.5 py-1 rounded-full">★ 4.8</span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-black/5 flex justify-between items-center text-xs">
                <div>
                  <p className="text-ink-muted">CCS2 (DC Hızlı)</p>
                  <p className="font-bold text-ink">120 kW Maksimum</p>
                </div>
                <div className="text-right">
                  <p className="text-dc font-bold">₺9.15 / kWh</p>
                  <p className="text-brand font-semibold">1/2 Boş</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-3.5 rounded-xl border border-black/5 text-xs space-y-1.5">
              <p className="font-semibold text-ink">Tesis Olanakları</p>
              <div className="flex gap-2 text-ink-soft">
                <span className="bg-[#F1F4F6] px-2 py-0.5 rounded">☕ Kafe</span>
                <span className="bg-[#F1F4F6] px-2 py-0.5 rounded">🚻 WC</span>
                <span className="bg-[#F1F4F6] px-2 py-0.5 rounded">🛒 Market</span>
              </div>
            </div>
          </div>
        ),
      },
    },
    {
      id: 'route-screen',
      title: 'Manevra & Canlı Navigasyon',
      subtitle: 'Şarj bildirimli akıllı yol rehberi',
      badge: 'Navigasyon',
      icon: <Route className="w-4 h-4" />,
      content: {
        heading: 'Direksiyon Başında Güven Veren Takip',
        details:
          'Apple & Google Maps standartlarında sade, dikkati dağıtmayan arayüz. Yaklaşan şarj istasyonuna kaç kilometre kaldığını ve kalan bataryayı sürüş esnasında sürekli günceller.',
        points: [
          'Şarj durağına 5 km kala akıllı hatırlatma',
          'Otoyol çıkış ve dinlenme tesisi manevra yönlendirmesi',
          'Göz yormayan gece ve gündüz teması',
        ],
        screenUi: (
          <div className="bg-[#081926] text-white p-5 rounded-3xl h-[420px] flex flex-col justify-between border border-white/10 relative">
            <div className="bg-brand text-white p-3 rounded-2xl flex items-center gap-3 shadow-floating">
              <Route className="w-6 h-6" />
              <div>
                <p className="text-[10px] text-white/80 font-bold uppercase tracking-wider">Sonraki Dönüş</p>
                <p className="text-xs font-bold">Otoyol Dinlenme Çıkışı (Sağdan)</p>
              </div>
            </div>
            <div className="glass-surface-dark p-4 rounded-2xl border border-white/10 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-ink-muted">Hedef İstasyon</span>
                <span className="text-brand font-bold">14 km sonra</span>
              </div>
              <p className="text-sm font-bold">Eşarj Osmangazi Kuzey</p>
              <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                <div className="bg-brand h-full rounded-full w-2/3" />
              </div>
            </div>
          </div>
        ),
      },
    },
    {
      id: 'garage',
      title: 'Kişisel Garaj & Araç Profili',
      subtitle: 'Batarya, tüketim ve şarj geçmişi',
      badge: 'Garaj',
      icon: <Car className="w-4 h-4" />,
      content: {
        heading: 'Aracınızı Tanıyan Kişiselleştirilmiş Deneyim',
        details:
          'Aracınızın batarya kapasitesini ve soket türlerini sisteme tanımlayın. E-Route size uyumsuz soketleri otomatik olarak haritada eleyerek yalnızca aracınıza uygun istasyonları sunar.',
        points: [
          'Soket uyumsuzluğu filtresi (Hatalı durağa gitmeyi önler)',
          'Yaz/kış tüketim katsayısı uyarlaması',
          'Çoklu araç ekleme ve kolay geçiş',
        ],
        screenUi: (
          <div className="bg-white p-5 rounded-3xl h-[420px] flex flex-col justify-between border border-black/10 text-ink shadow-inner">
            <div className="space-y-3">
              <span className="text-xs text-ink-muted uppercase font-bold tracking-wider">Kayıtlı Araç</span>
              <div className="bg-[#F8FAFC] p-4 rounded-2xl border border-black/5">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="font-extrabold text-base text-ink">Togg T10X V2</h4>
                  <Badge variant="brand" size="sm">Varsayılan</Badge>
                </div>
                <p className="text-xs text-ink-soft">88.5 kWh Batarya • CCS2 Soket</p>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-[#F1F4F6] p-3 rounded-xl">
                  <p className="text-ink-muted">DC Max Güç</p>
                  <p className="font-bold text-ink mt-0.5">180 kW</p>
                </div>
                <div className="bg-[#F1F4F6] p-3 rounded-xl">
                  <p className="text-ink-muted">Ort. Tüketim</p>
                  <p className="font-bold text-ink mt-0.5">19.2 kWh/100km</p>
                </div>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-brand-soft text-brand-dark text-xs flex items-center gap-2">
              <Check className="w-4 h-4 text-brand shrink-0" />
              <span>Rota hesaplamaları bu aracın şarj eğrisine göre optimize edilir.</span>
            </div>
          </div>
        ),
      },
    },
  ];

  const currentTab = tabs.find((t) => t.id === activeTab) || tabs[0];

  return (
    <section id="arayuz" className="py-24 bg-[#F1F4F6] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <Badge variant="brand" size="md">
            Uygulama Deneyimi
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight">
            Sürücü Odaklı, Sade ve Akıcı Tasarım
          </h2>
          <p className="text-base text-ink-soft">
            Liquid Glass tasarım diliyle geliştirilen E-Route, direksiyon başında dikkat dağıtmadan
            en kritik şarj ve rota bilgilerini bir bakışta sunar.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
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
            transition={{ duration: 0.3 }}
            className="bg-white rounded-3xl p-6 sm:p-10 border border-black/5 shadow-floating"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Description */}
              <div className="lg:col-span-6 space-y-5 text-left">
                <Badge variant="brand" size="sm">
                  {currentTab.badge}
                </Badge>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-ink">
                  {currentTab.content.heading}
                </h3>
                <p className="text-sm sm:text-base text-ink-soft leading-relaxed">
                  {currentTab.content.details}
                </p>
                <ul className="space-y-3 pt-2">
                  {currentTab.content.points.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-ink font-medium">
                      <div className="w-5 h-5 rounded-full bg-brand-soft text-brand-dark flex items-center justify-center shrink-0 mt-0.5">
                        ✓
                      </div>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* UI Mockup Presentation */}
              <div className="lg:col-span-6 flex justify-center">
                <div className="w-full max-w-sm">
                  {currentTab.content.screenUi}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
