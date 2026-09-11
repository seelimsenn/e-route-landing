'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Zap, Navigation, ShieldCheck, BatteryCharging, ArrowRight, Sparkles, MapPin, Gauge } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-gradient-to-b from-[#F1F5F8] via-[#F8FAFC] to-white">
      {/* Ambient background glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[-100px] left-1/4 w-[500px] h-[500px] bg-brand/12 rounded-full blur-[120px] mix-blend-multiply" />
        <div className="absolute top-[80px] right-1/4 w-[450px] h-[450px] bg-dc/8 rounded-full blur-[100px] mix-blend-multiply" />
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Hero Left Content (Text & CTAs) */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-soft border border-brand/25 text-brand-dark text-xs font-semibold shadow-resting"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand fill-brand" />
              <span>Türkiye&apos;nin Yeni Nesil EV Navigasyon Platformu</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-ink leading-[1.15]"
            >
              Elektrikli Aracınız İçin{' '}
              <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-brand to-[#1A7753]">
                Akıllı Rota
              </span>{' '}
              ve Şarj İstasyonu Rehberi
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-ink-soft max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              Türkiye&apos;nin 81 ilindeki tüm şarj istasyonlarını (ZES, Trugo, Eşarj, Voltrun, Sharz.net)
              tek haritada görün. Aracınızın batarya kapasitesine göre menzil kaygısı yaşamadan
              en verimli rotayı saniyeler içinde çizin.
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
                  Rotayı Simüle Et
                </Button>
              </a>
            </motion.div>

            {/* Store Badges & Trust points */}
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
                <span>iOS TestFlight & Android Beta</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-brand-soft flex items-center justify-center text-brand font-bold">
                  ✓
                </div>
                <span>Tüm Ağlar & Soket Tipleri (CCS2 / Tip 2)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-brand-soft flex items-center justify-center text-brand font-bold">
                  ✓
                </div>
                <span>%100 Ücretsiz Sürücü Topluluğu</span>
              </div>
            </motion.div>
          </div>

          {/* Hero Right Content (Interactive Phone Mockup) */}
          <div className="lg:col-span-5 flex justify-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative w-[310px] sm:w-[350px]"
            >
              {/* Phone Outer Chassis */}
              <div className="relative rounded-[48px] p-3.5 bg-gradient-to-b from-[#1F2E3B] to-[#0A1620] shadow-2xl border-[4px] border-[#384C5C]/50">
                {/* Dynamic Island / Speaker Pill */}
                <div className="absolute top-6 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full z-30 flex items-center justify-end px-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#102230] border border-white/20" />
                </div>

                {/* Phone Screen Canvas */}
                <div className="relative rounded-[38px] overflow-hidden bg-[#0D2233] h-[640px] flex flex-col justify-between text-white select-none border border-white/10">
                  {/* Simulated Map Background */}
                  <div className="absolute inset-0 bg-[#0E202E]">
                    {/* Road Network Vectors */}
                    <svg className="w-full h-full opacity-60" viewBox="0 0 350 640" fill="none">
                      <path d="M-20 180 Q 90 220 140 310 T 260 480 T 380 540" stroke="#1D3E54" strokeWidth="24" strokeLinecap="round" />
                      <path d="M-20 180 Q 90 220 140 310 T 260 480 T 380 540" stroke="#254F6A" strokeWidth="18" strokeLinecap="round" />
                      {/* Active Route Green Polyline */}
                      <path d="M80 160 C 110 240 180 270 190 350 S 260 460 280 530" stroke="#2E9E73" strokeWidth="6" strokeLinecap="round" strokeDasharray="6 2" />
                      {/* Secondary roads */}
                      <path d="M20 400 L 320 280" stroke="#1A3447" strokeWidth="8" />
                      <path d="M120 80 L 290 220" stroke="#1A3447" strokeWidth="6" />
                    </svg>

                    {/* Interactive Simulated Pins on Map */}
                    <div className="absolute top-[210px] left-[105px] transform -translate-x-1/2 -translate-y-1/2">
                      <div className="relative group cursor-pointer">
                        <div className="w-10 h-10 rounded-2xl bg-dc flex items-center justify-center shadow-lg border-2 border-white animate-bounce">
                          <Zap className="w-5 h-5 text-white fill-white" />
                        </div>
                        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap bg-ink/90 text-[10px] font-bold px-2 py-0.5 rounded-full border border-white/20 shadow-md">
                          Trugo DC 180kW
                        </div>
                      </div>
                    </div>

                    <div className="absolute top-[345px] left-[195px] transform -translate-x-1/2 -translate-y-1/2">
                      <div className="relative">
                        <div className="w-9 h-9 rounded-2xl bg-brand flex items-center justify-center shadow-lg border-2 border-white">
                          <Zap className="w-4 h-4 text-white fill-white" />
                        </div>
                        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap bg-ink/90 text-[10px] font-bold px-2 py-0.5 rounded-full border border-white/20 shadow-md">
                          ZES DC 120kW
                        </div>
                      </div>
                    </div>

                    <div className="absolute top-[460px] left-[255px] transform -translate-x-1/2 -translate-y-1/2">
                      <div className="w-7 h-7 rounded-xl bg-ac flex items-center justify-center shadow-md border-2 border-white/80">
                        <Zap className="w-3.5 h-3.5 text-white" />
                      </div>
                    </div>
                  </div>

                  {/* Top Status & Turn Maneuver Banner */}
                  <div className="relative z-10 p-4 pt-10 space-y-2.5">
                    <div className="glass-surface-dark rounded-2xl p-3 shadow-lg border border-white/15 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-brand text-white flex items-center justify-center shadow-md">
                          <Navigation className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-[11px] text-brand-soft uppercase font-bold tracking-wider">350 metre sonra</p>
                          <p className="text-xs font-semibold text-white truncate max-w-[150px]">O3 Otoyolu Şarj Alanı</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-bold text-white">12 dk</span>
                        <p className="text-[10px] text-ink-muted">14.8 km</p>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Liquid Glass Card — Selected Station & Battery */}
                  <div className="relative z-10 p-4 space-y-3">
                    <div className="glass-surface-dark rounded-2xl p-4 shadow-lifted border border-white/15 backdrop-blur-xl">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <Badge variant="dc" size="sm">DC HIZLI</Badge>
                            <span className="text-[11px] font-semibold text-brand">3/4 Boş</span>
                          </div>
                          <h4 className="text-sm font-bold text-white mt-1">Trugo Susurluk Dinlenme</h4>
                          <p className="text-[11px] text-ink-muted">O-5 Otoyolu Km 132 • Balıkesir</p>
                        </div>
                        <div className="text-right">
                          <span className="text-base font-extrabold text-white">180</span>
                          <span className="text-[10px] text-ink-muted ml-0.5">kW</span>
                          <p className="text-[10px] text-dc font-semibold">₺8.90/kWh</p>
                        </div>
                      </div>

                      {/* Vehicle Range & Battery Stat */}
                      <div className="bg-white/5 rounded-xl p-2.5 border border-white/10 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <BatteryCharging className="w-4 h-4 text-brand" />
                          <span className="text-white font-medium">Togg T10X Batarya</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-ink-muted">Varışta:</span>
                          <span className="font-bold text-brand">%24 (118 km)</span>
                        </div>
                      </div>

                      <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-[11px]">
                        <span className="text-ink-muted flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-brand" /> 18 dk mola önerisi
                        </span>
                        <span className="text-brand font-semibold underline cursor-pointer">
                          Navigasyonu Başlat
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Floating Badges around mockup */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -left-8 bg-white text-ink p-3 rounded-2xl shadow-floating border border-black/5 hidden sm:flex items-center gap-2.5 z-20"
              >
                <div className="w-8 h-8 rounded-xl bg-brand-soft flex items-center justify-center text-brand-dark">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="text-[11px] text-ink-muted font-medium">Canlı Veri</p>
                  <p className="text-xs font-bold text-ink">Anlık Boş Soket</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-6 -right-6 bg-white text-ink p-3 rounded-2xl shadow-floating border border-black/5 hidden sm:flex items-center gap-2.5 z-20"
              >
                <div className="w-8 h-8 rounded-xl bg-dc-soft flex items-center justify-center text-dc">
                  <Gauge className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="text-[11px] text-ink-muted font-medium">Süper Hızlı</p>
                  <p className="text-xs font-bold text-ink">300 kW DC İstasyonlar</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
