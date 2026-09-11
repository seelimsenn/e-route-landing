'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Map, Zap, Layers, Activity } from 'lucide-react';

export const StatsBar: React.FC = () => {
  const stats = [
    {
      icon: <Map className="w-5 h-5 text-brand" />,
      value: '81 İl',
      label: 'Eksiksiz Türkiye Kapsamı',
      detail: 'Tüm otoyollar ve şehir içi ağlar',
    },
    {
      icon: <Layers className="w-5 h-5 text-brand" />,
      value: '15.000+',
      label: 'Kayıtlı Şarj Soketi',
      detail: 'ZES, Trugo, Eşarj, Voltrun vb.',
    },
    {
      icon: <Zap className="w-5 h-5 text-dc" />,
      value: '300 kW',
      label: 'Ultra Hızlı DC Şarj',
      detail: 'Yüksek gerilim soket filtresi',
    },
    {
      icon: <Activity className="w-5 h-5 text-brand" />,
      value: 'Canlı Veri',
      label: 'Anlık Müsaitlik & Fiyat',
      detail: 'Dinamik rota optimizasyonu',
    },
  ];

  return (
    <section className="py-10 bg-white border-y border-black/5 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="flex flex-col items-center sm:items-start text-center sm:text-left space-y-1 p-3 rounded-xl hover:bg-[#F8FAFC] transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-brand-soft/70 flex items-center justify-center mb-1">
                {stat.icon}
              </div>
              <span className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
                {stat.value}
              </span>
              <p className="text-xs sm:text-sm font-semibold text-ink">
                {stat.label}
              </p>
              <p className="text-[11px] text-ink-muted hidden sm:block">
                {stat.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
