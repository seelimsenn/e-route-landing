'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: 'E-Route uygulamasını kullanmak ücretli mi?',
      answer:
        'Hayır. E-Route mobil uygulaması sürücüler için tamamen ücretsizdir. Haritada istasyon aramak, rota oluşturmak, filtreleri kullanmak ve istasyon detaylarını incelemek için herhangi bir ücret ödemezsiniz.',
    },
    {
      question: 'Hangi harita ve rota altyapısı kullanılıyor?',
      answer:
        'Harita gösterimi için Google Maps Platform (react-native-maps), rota hesaplamaları ve sürüş sapma süreleri için ise bağımsız self-hosted OSRM (Open Source Routing Machine) altyapısı kullanılmaktadır. Rota hesaplamalarında OpenStreetMap yol verileri esas alınır.',
    },
    {
      question: 'Otoyol sapma süresi (Detour) nasıl hesaplanıyor?',
      answer:
        'Sıradan harita uygulamaları kuş uçuşu mesafeye bakar; bu da otoyol bariyerinin arkasındaki bir istasyonu "yakın" sanmanıza neden olabilir. E-Route, rotanıza dik 600m koridordaki istasyonlar için OSRM /table matrisiyle gerçek sürüş süresini hesaplar. Gidiş-dönüş sapması 10 dakikayı aşan istasyonları otomatik eler.',
    },
    {
      question: 'Uygulama üzerinden şarj başlatma veya ödeme yapılıyor mu?',
      answer:
        'Hayır. E-Route bir ödeme sistemi veya istasyon operatörü değildir; tarafsız bir şarj bulma ve rota asistanıdır. Operatörlerin (ZES, Trugo, Eşarj vb.) güncel kWh fiyatlarını ve TomTom canlı doluluk durumunu şeffaf bir şekilde listeler.',
    },
    {
      question: 'Sesli yol tarifi var mı?',
      answer:
        'E-Route NavScreen ekranı, direksiyon başındaki dikkat dağınıklığını önlemek için "sessiz canlı rehber" olarak tasarlanmıştır. Dönüş yönleri, cadde isimleri ve kalan metreler görsel manevra kartı (ManeuverBanner) ile aktarılır. Ayrıca tek dokunuşla harici Apple Haritalar veya Google Haritalar navigasyonuna geçiş yapabilirsiniz.',
    },
    {
      question: 'Kayıt olmadan misafir olarak kullanabilir miyim?',
      answer:
        'Evet. Uygulama girişinde "Misafir olarak devam et" seçeneğine tıklayarak hesap oluşturmadan doğrudan canlı haritayı açabilir ve yakınınızdaki istasyonları inceleyebilirsiniz. Garajınıza araç eklemek ve kişiselleştirilmiş rota çizmek için ise ücretsiz bir hesap oluşturmanız yeterlidir.',
    },
  ];

  return (
    <section id="sss" className="py-24 bg-[#F8FAFC] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="brand" size="md">
            Açık ve Şeffaf
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight">
            Sıkça Sorulan Sorular
          </h2>
          <p className="text-base text-ink-soft">
            E-Route mobil uygulamasının yetenekleri ve çalışma prensipleri hakkında merak ettikleriniz.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-black/5 shadow-resting overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="text-base sm:text-lg font-bold text-ink flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-brand shrink-0" />
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-ink-soft shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-brand' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-5 sm:px-6 pb-6 pt-1 text-sm sm:text-base text-ink-soft leading-relaxed border-t border-black/5">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
