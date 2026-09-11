'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Map, Zap, Route, Compass, Check, ChevronRight } from 'lucide-react';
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
      title: 'Harita (MapScreen)',
      subtitle: '81 il önbelleği, HPC/DC/AC filtreleri ve çekmece',
      badge: 'Ana Ekran',
      icon: <Map className="w-4 h-4" />,
      content: {
        heading: 'Sıfır Gecikmeli Harita ve Yüzen Kontroller',
        details:
          'Firestore önbelleği sayesinde harita kaydırırken bekleme yaşanmaz. Arama kutusunun altındaki HPC (>150kW), DC ve AC hapları ile haritadaki istasyonlar anında filtrelenir.',
        points: [
          'aboveSlot sözleşmesiyle çekmeceyle birlikte kayan harita kontrolleri',
          'snapHeight ile istasyon seçildiğinde kart boyutuna oturan BottomDrawer',
          'Tek dokunuşla Rota Oluştur veya Apple/Google Haritalar yönlendirmesi',
        ],
        screenUi: (
          <div className="bg-[#0D2233] text-white p-5 rounded-3xl h-[420px] flex flex-col justify-between border border-white/10 relative overflow-hidden">
            {/* Top Filter Chips */}
            <div className="glass-surface-dark p-2.5 rounded-2xl flex items-center justify-between z-10">
              <span className="text-xs text-ink-muted pl-2">İstasyon ara...</span>
              <div className="flex gap-1">
                <span className="text-[10px] bg-brand text-white font-bold px-2 py-0.5 rounded-full">HPC &gt;150kW</span>
                <span className="text-[10px] bg-dc text-white font-bold px-2 py-0.5 rounded-full">DC</span>
              </div>
            </div>
            {/* Map vector grid */}
            <div className="absolute inset-0 flex items-center justify-center opacity-25 pointer-events-none">
              <svg width="300" height="300" viewBox="0 0 100 100" fill="none" stroke="#2E9E73" strokeWidth="1">
                <circle cx="50" cy="50" r="40" strokeDasharray="3 3" />
                <circle cx="50" cy="50" r="25" />
                <circle cx="50" cy="50" r="10" />
              </svg>
            </div>
            {/* Bottom Drawer Preview */}
            <div className="glass-surface-dark p-4 rounded-2xl z-10 border border-white/15 space-y-2">
              <div className="flex items-center justify-between">
                <Badge variant="dc" size="sm">180 kW DC</Badge>
                <span className="text-xs text-brand font-bold">3/4 Müsait</span>
              </div>
              <p className="font-bold text-sm">Trugo Susurluk Dinlenme</p>
              <div className="flex justify-between text-xs text-ink-muted">
                <span>O-5 Otoyolu Km 132</span>
                <span className="text-white font-semibold">₺8.90 / kWh</span>
              </div>
            </div>
          </div>
        ),
      },
    },
    {
      id: 'stations',
      title: 'İstasyonlar (StationsScreen)',
      subtitle: '81 il/ilçe seçimi ve 6 yönlü sıralama',
      badge: 'Liste Ekranı',
      icon: <Zap className="w-4 h-4" />,
      content: {
        heading: 'Haritadan Bağımsız Filtreleme ve Sıralama',
        details:
          'ProvincePicker ile Türkiye’nin 81 il ve ilçesini seçin. Mesafeye, fiyata ve güce göre 6 yönlü sıralama yapın; EPDK özel istasyonlarını dilediğinizde gizleyin.',
        points: [
          'Mesafe (artan/azalan), Fiyat (artan/azalan), Güç (artan/azalan) sıralaması',
          '22, 50, 100, 150, 250 kW asgari güç eşikleri',
          'Türkçe büyük/küçük harf duyarsız akıllı arama',
        ],
        screenUi: (
          <div className="bg-[#F8FAFC] p-5 rounded-3xl h-[420px] flex flex-col justify-between border border-black/10 text-ink shadow-inner">
            <div className="space-y-3">
              <div className="flex justify-between items-center bg-white p-2.5 rounded-xl border border-black/5">
                <span className="text-xs font-bold text-ink">Bursa / Nilüfer</span>
                <span className="text-[10px] bg-brand-soft text-brand-dark px-2 py-0.5 rounded-full font-semibold">
                  18 İstasyon
                </span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-black/5 flex justify-between items-center text-xs">
                <div>
                  <p className="font-bold text-ink">ZES Görükle Dinlenme</p>
                  <p className="text-[11px] text-ink-muted">120 kW • CCS2 (DC)</p>
                </div>
                <div className="text-right">
                  <p className="text-dc font-bold">₺9.15 / kWh</p>
                  <p className="text-[10px] text-brand font-semibold">2/2 Boş</p>
                </div>
              </div>
              <div className="bg-white p-3 rounded-xl border border-black/5 flex justify-between items-center text-xs">
                <div>
                  <p className="font-bold text-ink">Trugo Otoyol Batı</p>
                  <p className="text-[11px] text-ink-muted">180 kW • CCS2 (DC)</p>
                </div>
                <div className="text-right">
                  <p className="text-dc font-bold">₺8.90 / kWh</p>
                  <p className="text-[10px] text-brand font-semibold">3/4 Boş</p>
                </div>
              </div>
            </div>
            <div className="p-3 bg-white rounded-xl border border-black/5 text-xs text-ink-soft">
              <span>Sıralama: <strong>Fiyata Göre (Düşükten Yükseğe)</strong></span>
            </div>
          </div>
        ),
      },
    },
    {
      id: 'route',
      title: 'Rota (RouteScreen)',
      subtitle: 'OSRM koridoru, sapma süresi ve ara durak',
      badge: 'Rota Motoru',
      icon: <Route className="w-4 h-4" />,
      content: {
        heading: 'Otoyol Sapma Süreleriyle Koridor Taraması',
        details:
          'Başlangıç noktanızı canlı konumunuzdan veya arayarak seçin. OSRM motoru rotanızı hesaplarken, koridordaki istasyonların gerçek sürüş sapma sürelerini (+2 dk, +5 dk) listeler.',
        points: [
          'Haritaya uzun basarak (onLongPress) hedef belirleme',
          'Aracınızın soket tipine göre "Aracına uygun" rozeti',
          '"Durağa ekle" ile koridordaki istasyonu ara durağa dönüştürme',
        ],
        screenUi: (
          <div className="bg-[#081926] text-white p-5 rounded-3xl h-[420px] flex flex-col justify-between border border-white/10 relative">
            <div className="bg-ink p-3 rounded-2xl border border-white/10 flex items-center justify-between text-xs">
              <div>
                <p className="text-[10px] text-ink-muted">Kalkış: Kadıköy • Varış: İzmir</p>
                <p className="font-bold text-white mt-0.5">479 km • 4 sa 20 dk</p>
              </div>
              <Badge variant="brand" size="sm">OSRM Rota</Badge>
            </div>
            <div className="glass-surface-dark p-3.5 rounded-2xl border border-white/10 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-white">Trugo Susurluk</span>
                <span className="text-brand font-bold">+2 dk sapma</span>
              </div>
              <div className="flex justify-between text-[11px] text-ink-muted">
                <span>180 kW DC • CCS2</span>
                <span className="text-white font-semibold">Km 132</span>
              </div>
              <button className="w-full py-1.5 rounded-lg bg-brand text-white text-[11px] font-bold">
                Durağa Ekle
              </button>
            </div>
          </div>
        ),
      },
    },
    {
      id: 'navigation',
      title: 'Sürüş (NavScreen)',
      subtitle: 'Sessiz canlı rehber, 3D açı ve manevra kartı',
      badge: 'NavScreen',
      icon: <Compass className="w-4 h-4" />,
      content: {
        heading: 'Dikkati Dağıtmayan Sessiz Araç Rehberi',
        details:
          'Telefonun uyku moduna geçmesini önleyen useKeepAwake entegrasyonu, 3D yön kamerası (pitch: 45) ve OSRM manevra kartı ile sürüş güvenliği ön plandadır.',
        points: [
          'Canlı dönüş yönlendirmesi (ManeuverBanner) ve kalan mesafe',
          '30 saniyede bir güncellenen önümüzdeki istasyonlar listesi',
          'Sürüş esnasında tek dokunuşla rotayı yeni istasyona güncelleme',
        ],
        screenUi: (
          <div className="bg-[#0D2233] text-white p-5 rounded-3xl h-[420px] flex flex-col justify-between border border-white/10 relative">
            <div className="bg-brand text-white p-3 rounded-2xl flex items-center gap-3 shadow-floating">
              <Compass className="w-6 h-6" />
              <div>
                <p className="text-[10px] text-white/80 font-bold uppercase tracking-wider">300 m sonra</p>
                <p className="text-xs font-bold">Otoyol Dinlenme Çıkışı (Sağdan)</p>
              </div>
            </div>
            <div className="glass-surface-dark p-3.5 rounded-2xl border border-white/10 flex items-center justify-between text-xs">
              <div>
                <p className="text-white font-bold">Önündeki İstasyon</p>
                <p className="text-[11px] text-ink-muted">14 km sonra • Trugo (180 kW)</p>
              </div>
              <span className="text-brand font-bold underline cursor-pointer text-xs">Durağa Ekle</span>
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
            Ekran Arayüzleri
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight">
            E-Route Ekranları ile Tanışın
          </h2>
          <p className="text-base text-ink-soft">
            Liquid Glass tasarım diliyle inşa edilen ekranlar, direksiyon başındaki ergonomi ve
            hızlı karar verme ihtiyaçları gözetilerek kodlandı.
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

              {/* UI Mockup */}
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
