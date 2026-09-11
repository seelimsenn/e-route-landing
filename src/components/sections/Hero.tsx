'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Zap, Navigation, ShieldCheck, BatteryCharging, ArrowRight, Sparkles, MapPin, Gauge, Layers } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-gradient-to-b from-[#F1F5F8] via-[#F8FAFC] to-white">
      {/* Ambient background glows with exact E-Route colors: ink, brand, dc */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[-100px] left-1/4 w-[500px] h-[500px] bg-brand/12 rounded-full blur-[120px] mix-blend-multiply" />
        <div className="absolute top-[80px] right-1/4 w-[450px] h-[450px] bg-dc/8 rounded-full blur-[100px] mix-blend-multiply" />
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Hero Left Content */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-soft border border-brand/25 text-brand-dark text-xs font-semibold shadow-resting"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand fill-brand" />
              <span>Elektrikli Araçlar İçin Şarj İstasyonu Bulma ve Rota Planlama</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-ink leading-[1.15]"
            >
              Menzil Kaygısı Olmadan{' '}
              <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-brand to-[#1A7753]">
                Akıllı Rota
              </span>{' '}
              ve Doğru Şarj İstasyonu
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-ink-soft max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              Türkiye&apos;nin 81 ilindeki tüm şarj ağlarını (ZES, Trugo, Eşarj, Voltrun) tek bir haritada
              keşfedin. <strong>OSRM akıllı koridor algoritması</strong> sayesinde otoyoldan en fazla 10 dakika
              sapan, aracınızın soketine ve bataryasına uygun en ideal istasyonları bulun.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <a href="#iletisim" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="primary"
                  leftIcon={<Zap className="w-5 h-5 fill-white" />}
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                  className="w-full sm:w-auto font-semibold shadow-glow px-7"
                >
                  Erken Erişime Katıl
                </Button>
              </a>

              <a href="#simulator" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="glass"
                  leftIcon={<Navigation className="w-5 h-5 text-brand" />}
                  className="w-full sm:w-auto font-medium"
                >
                  Canlı Simülasyonu İncele
                </Button>
              </a>
            </motion.div>

            {/* Truthful Trust Points directly from the codebase */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="pt-6 border-t border-black/5 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 text-xs text-ink-soft"
            >
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-brand-soft flex items-center justify-center text-brand font-bold">
                  ✓
                </div>
                <span>81 İl Firestore DB-First Veritabanı</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-brand-soft flex items-center justify-center text-brand font-bold">
                  ✓
                </div>
                <span>38 Araçlık Türkiye EV Kataloğu</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-brand-soft flex items-center justify-center text-brand font-bold">
                  ✓
                </div>
                <span>OSRM Gerçek Sapma Matrisi (Detour &lt; 10 dk)</span>
              </div>
            </motion.div>
          </div>

          {/* Hero Right Content (Accurate E-Route App Phone Mockup) */}
          <div className="lg:col-span-5 flex justify-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative w-[310px] sm:w-[350px]"
            >
              {/* Phone Outer Chassis */}
              <div className="relative rounded-[48px] p-3.5 bg-gradient-to-b from-[#1F2E3B] to-[#0A1620] shadow-2xl border-[4px] border-[#384C5C]/50">
                {/* Dynamic Island / Pill */}
                <div className="absolute top-6 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full z-30 flex items-center justify-end px-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#102230] border border-white/20" />
                </div>

                {/* Phone Screen Canvas */}
                <div className="relative rounded-[38px] overflow-hidden bg-[#0D2233] h-[640px] flex flex-col justify-between text-white select-none border border-white/10">
                  {/* Google Map Vector Background (reflecting acikHaritaStili) */}
                  <div className="absolute inset-0 bg-[#0E202E]">
                    <svg className="w-full h-full opacity-60" viewBox="0 0 350 640" fill="none">
                      <path d="M-20 180 Q 90 220 140 310 T 260 480 T 380 540" stroke="#1D3E54" strokeWidth="24" strokeLinecap="round" />
                      <path d="M-20 180 Q 90 220 140 310 T 260 480 T 380 540" stroke="#254F6A" strokeWidth="18" strokeLinecap="round" />
                      {/* Active Route Polyline: splitRouteAtProgress */}
                      {/* Traveled portion (routeTraveled): gray */}
                      <path d="M80 160 C 95 200 120 230 140 270" stroke="rgba(141, 160, 173, 0.55)" strokeWidth="6" strokeLinecap="round" />
                      {/* Remaining portion: Brand Green #2E9E73 */}
                      <path d="M140 270 C 170 320 220 410 280 530" stroke="#2E9E73" strokeWidth="6" strokeLinecap="round" strokeDasharray="6 2" />
                      {/* Secondary roads */}
                      <path d="M20 400 L 320 280" stroke="#1A3447" strokeWidth="6" />
                    </svg>

                    {/* DC Orange & AC Teal Pins (reflecting StationPin.tsx) */}
                    <div className="absolute top-[230px] left-[125px] transform -translate-x-1/2 -translate-y-1/2">
                      <div className="relative group cursor-pointer">
                        <div className="w-9 h-9 rounded-2xl bg-dc flex items-center justify-center shadow-lg border-2 border-white animate-bounce">
                          <Zap className="w-4 h-4 text-white fill-white" />
                        </div>
                        <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap bg-ink/95 text-[9px] font-bold px-2 py-0.5 rounded-full border border-white/20 shadow-md">
                          Trugo DC 180kW • 2 dk sapma
                        </div>
                      </div>
                    </div>

                    <div className="absolute top-[370px] left-[215px] transform -translate-x-1/2 -translate-y-1/2">
                      <div className="w-8 h-8 rounded-2xl bg-dc flex items-center justify-center shadow-lg border-2 border-white">
                        <Zap className="w-3.5 h-3.5 text-white fill-white" />
                      </div>
                    </div>

                    <div className="absolute top-[480px] left-[265px] transform -translate-x-1/2 -translate-y-1/2">
                      <div className="w-7 h-7 rounded-xl bg-ac flex items-center justify-center shadow-md border-2 border-white/80">
                        <Zap className="w-3 h-3 text-white" />
                      </div>
                    </div>
                  </div>

                  {/* Top: NavScreen Style Visual ManeuverBanner */}
                  <div className="relative z-10 p-4 pt-10 space-y-2.5">
                    <div className="glass-surface-dark rounded-2xl p-3 shadow-lg border border-white/15 flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-brand text-white flex items-center justify-center shadow-md">
                          <Navigation className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-[10px] text-brand-soft uppercase font-bold tracking-wider">350 m sonra sağa</p>
                          <p className="text-xs font-semibold text-white truncate max-w-[140px]">O-5 Oksijen Şarj Alanı</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-bold text-white">42 km kaldı</span>
                        <p className="text-[10px] text-brand font-semibold">Batarya: %42</p>
                      </div>
                    </div>
                  </div>

                  {/* Bottom: Liquid Glass Station Detour & Match Card */}
                  <div className="relative z-10 p-4 space-y-3">
                    <div className="glass-surface-dark rounded-2xl p-4 shadow-lifted border border-white/15 backdrop-blur-xl">
                      <div className="flex items-start justify-between mb-2.5">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <Badge variant="dc" size="sm">180 kW DC</Badge>
                            <Badge variant="brand" size="sm">Aracına Uygun</Badge>
                          </div>
                          <h4 className="text-sm font-bold text-white mt-1">Trugo Susurluk Dinlenme</h4>
                          <p className="text-[11px] text-ink-muted">O-5 Otoyolu Km 132 • Balıkesir</p>
                        </div>
                        <div className="text-right">
                          <span className="text-xs font-bold text-brand bg-brand-soft/20 px-2 py-0.5 rounded-full border border-brand/30">
                            +2 dk sapma
                          </span>
                          <p className="text-[10px] text-dc font-semibold mt-1">₺8.90 / kWh</p>
                        </div>
                      </div>

                      {/* Garage Match & TomTom Live Status */}
                      <div className="bg-white/5 rounded-xl p-2.5 border border-white/10 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1.5">
                          <BatteryCharging className="w-3.5 h-3.5 text-brand" />
                          <span className="text-white text-[11px] font-medium">Togg T10X V2</span>
                        </div>
                        <div className="flex items-center gap-2 text-[11px]">
                          <span className="text-brand font-semibold">3/4 Müsait</span>
                          <span className="text-ink-muted">• 18 dk mola</span>
                        </div>
                      </div>

                      <div className="mt-2.5 pt-2 border-t border-white/10 flex items-center justify-between text-[11px]">
                        <span className="text-ink-muted flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-brand" /> 140 m yol kenarı
                        </span>
                        <span className="text-brand font-semibold cursor-pointer">
                          Durağa Ekle
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Highlight Chips */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-3 -left-6 bg-white text-ink p-3 rounded-2xl shadow-floating border border-black/5 hidden sm:flex items-center gap-2.5 z-20"
              >
                <div className="w-8 h-8 rounded-xl bg-brand-soft flex items-center justify-center text-brand-dark">
                  <Layers className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] text-ink-muted font-medium">DB-First Mimari</p>
                  <p className="text-xs font-bold text-ink">81 İl Ön Belleği</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-4 -right-6 bg-white text-ink p-3 rounded-2xl shadow-floating border border-black/5 hidden sm:flex items-center gap-2.5 z-20"
              >
                <div className="w-8 h-8 rounded-xl bg-dc-soft flex items-center justify-center text-dc">
                  <Gauge className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] text-ink-muted font-medium">OSRM Matrisi</p>
                  <p className="text-xs font-bold text-ink">Maks. 10 Dk Sapma</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
