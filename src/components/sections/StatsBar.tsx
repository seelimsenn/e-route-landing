'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Map, Zap, Car, Clock } from 'lucide-react';

export const StatsBar: React.FC = () => {
  const stats = [
    {
      icon: <Map className="w-5 h-5 text-brand" />,
      value: '81 İl',
      label: 'Tüm Türkiye Kapsamı',
      detail: 'Şehir içi ve otoyol şarj noktaları',
    },
    {
      icon: <Car className="w-5 h-5 text-brand" />,
      value: '38+ Model',
      label: 'Geniş EV Kataloğu',
      detail: 'Togg, Tesla, BYD, Megane ve fazlası',
    },
    {
      icon: <Zap className="w-5 h-5 text-dc" />,
      value: 'HPC & DC',
      label: 'Tüm Şarj Operatörleri',
      detail: 'Trugo, ZES, Eşarj, Otopriz tek haritada',
    },
    {
      icon: <Clock className="w-5 h-5 text-brand" />,
      value: 'Akıllı Rota',
      label: 'Minimum Sapmalı Duraklar',
      detail: 'Yolunuzdan uzaklaşmadan en hızlı şarj',
    },
  ];

  return (
    <section className="py-12 bg-[#F8FAFC] border-y border-black/5 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-resting border border-black/8 hover:border-brand/40 hover:shadow-floating transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-brand-soft/70 border border-brand/15 flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-105">
                  {stat.icon}
                </div>
                <span className="text-3xl font-extrabold text-ink tracking-tight block">
                  {stat.value}
                </span>
                <h4 className="text-sm font-bold text-ink mt-1">
                  {stat.label}
                </h4>
              </div>
              <p className="text-xs text-ink-muted mt-2 pt-2 border-t border-black/5 leading-relaxed">
                {stat.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
