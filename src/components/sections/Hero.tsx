'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Zap, Navigation, ArrowRight, ShieldCheck, MapPin, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';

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
          {/* Hero Left Content */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            {/* Official Slogan Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-soft border border-brand/25 text-brand-dark text-xs sm:text-sm font-bold tracking-wide shadow-resting"
            >
              <Zap className="w-3.5 h-3.5 text-brand fill-brand" />
              <span>ENERJİNİ BUL, YOLUNA DEVAM ET</span>
            </motion.div>

            {/* Single <h1> headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-ink leading-[1.15]"
            >
              Menzil Kaygısına Son:{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-[#1A7753]">
                Tüm Şarj İstasyonları
              </span>{' '}
              ve Akıllı Rota Cebinizde
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-ink-soft max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              Trugo, ZES, Eşarj, Otopriz ve Türkiye genelindeki tüm şarj ağlarını tek haritada
              keşfedin. Aracınızın bataryasına ve soketine tam uyumlu istasyonları görün,
              yolunuzdan sapmadan en ideal şarj duraklarıyla yola çıkın.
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

            {/* Benefit Highlights */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="pt-6 border-t border-black/5 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs text-ink-soft"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand shrink-0" />
                <span>81 İlde Tüm Operatörler</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand shrink-0" />
                <span>38+ Araç Modeli Kataloğu</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand shrink-0" />
                <span>Apple & Google Haritalar</span>
              </div>
            </motion.div>
          </div>

          {/* Hero Right Content (Real E-Route App Screenshot in Phone Frame) */}
          <div className="lg:col-span-5 flex justify-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative w-[300px] sm:w-[330px]"
            >
              {/* Phone Outer Chassis */}
              <div className="relative rounded-[46px] p-3 bg-gradient-to-b from-[#1F2E3B] to-[#0A1620] shadow-2xl border-[3px] border-[#384C5C]/50">
                {/* Dynamic Island / Speaker Pill */}
                <div className="absolute top-5 left-1/2 -translate-x-1/2 w-24 h-4 bg-black rounded-full z-30 flex items-center justify-end px-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#102230] border border-white/20" />
                </div>

                {/* Real App Screenshot Image */}
                <div className="relative rounded-[36px] overflow-hidden bg-white shadow-inner">
                  <Image
                    src="/assets/screen-route.png"
                    alt="e-route Akıllı Rota Planlama Ekranı"
                    width={470}
                    height={1024}
                    priority
                    className="w-full h-auto object-cover select-none"
                  />
                </div>
              </div>

              {/* Floating Highlight Chips */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-3 -left-5 bg-white text-ink p-3 rounded-2xl shadow-floating border border-black/5 hidden sm:flex items-center gap-2.5 z-20"
              >
                <div className="w-8 h-8 rounded-xl bg-brand-soft flex items-center justify-center text-brand-dark">
                  <Navigation className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] text-ink-muted font-medium">Güzergah Boyunca</p>
                  <p className="text-xs font-bold text-ink">134 İstasyon Taraması</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-3 -right-5 bg-white text-ink p-3 rounded-2xl shadow-floating border border-black/5 hidden sm:flex items-center gap-2.5 z-20"
              >
                <div className="w-8 h-8 rounded-xl bg-dc-soft flex items-center justify-center text-dc">
                  <Zap className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] text-ink-muted font-medium">Tek Dokunuşla</p>
                  <p className="text-xs font-bold text-ink">Apple & Google Haritalar</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
