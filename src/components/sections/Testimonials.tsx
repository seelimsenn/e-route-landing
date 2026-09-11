'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

export const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: 'Emre K.',
      title: 'Togg T10X Sürücüsü',
      location: 'İstanbul',
      avatar: 'EK',
      comment:
        'İstanbul - Bodrum yolunda hangi dinlenme tesisinde kaç kW DC şarj cihazı olduğunu ve boş soketi canlı görmek inanılmaz bir konfor sağladı. Menzil kaygım tamamen bitti.',
      rating: 5,
    },
    {
      name: 'Buse A.',
      title: 'Tesla Model Y Kullanıcısı',
      location: 'Ankara',
      avatar: 'BA',
      comment:
        'Telefonumda 6 farklı şarj şirketinin uygulaması vardı ve her seferinde ayrı ayrı bakıyordum. E-Route ile tek haritada tüm operatörleri ve güncel fiyatları görebiliyorum.',
      rating: 5,
    },
    {
      name: 'Murat Y.',
      title: 'Renault Megane E-Tech Sahibi',
      location: 'İzmir',
      avatar: 'MY',
      comment:
        'Batarya kapasitesine göre rota çizmesi ve durakta ne kadar süre şarj etmem gerektiğini söylemesi çok başarılı. Kesinlikle her elektrikli araç sahibinde bulunmalı.',
      rating: 5,
    },
  ];

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <Badge variant="brand" size="md">
            Sürücü Deneyimleri
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight">
            Elektrikli Araç Topluluğu Ne Diyor?
          </h2>
          <p className="text-base text-ink-soft">
            Türkiye&apos;nin dört bir yanında uzun yola çıkan EV sürücülerinin E-Route ile yol deneyimleri.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-[#F8FAFC] rounded-2xl p-6 sm:p-8 border border-black/5 shadow-resting hover:shadow-floating transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-amber-500 mb-4">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <Quote className="w-8 h-8 text-brand/20 mb-2" />
                <p className="text-sm text-ink leading-relaxed mb-6 font-medium">
                  &ldquo;{item.comment}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-black/5">
                <div className="w-10 h-10 rounded-full bg-brand text-white font-bold flex items-center justify-center text-sm shadow-sm">
                  {item.avatar}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-ink">{item.name}</h4>
                  <p className="text-xs text-ink-soft">
                    {item.title} • {item.location}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
