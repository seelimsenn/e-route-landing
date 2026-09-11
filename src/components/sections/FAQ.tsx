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
      question: 'e-route uygulamasını kullanmak ücretli mi?',
      answer:
        'Hayır. e-route mobil uygulaması sürücüler için tamamen ücretsizdir. Haritada istasyon aramak, rota oluşturmak, filtreleri kullanmak ve istasyon detaylarını incelemek için herhangi bir ücret ödemezsiniz.',
    },
    {
      question: 'Hangi harita ve navigasyon sistemleriyle uyumlu?',
      answer:
        'e-route üzerinde belirlediğiniz herhangi bir istasyonu veya oluşturduğunuz rotayı tek dokunuşla Apple Haritalar veya Google Haritalar uygulamalarına aktarabilir ve sesli navigasyonla sürebilirsiniz.',
    },
    {
      question: 'Otoyol üzerindeki istasyonlar nasıl seçiliyor?',
      answer:
        'Kuş uçuşu yakın görünen ancak otoyol bariyerinin arkasında kalan veya ters yönde olduğu için saatler kaybettiren istasyonlar otomatik olarak elenir. Sadece yolculuğunuzu aksatmayacak, doğrudan erişilebilir tesisler önerilir.',
    },
    {
      question: 'Uygulama üzerinden şarj başlatma veya ödeme yapılıyor mu?',
      answer:
        'Hayır. e-route bir ödeme sağlayıcısı veya şarj operatörü değildir; tarafsız bir şarj bulma ve rota asistanıdır. Operatörlerin (Trugo, ZES, Eşarj, Otopriz vb.) güncel kWh fiyatlarını ve müsaitlik durumlarını şeffafça listeler.',
    },
    {
      question: 'Sürüş esnasında nasıl yardımcı oluyor?',
      answer:
        'Sürüş ekranında önünüzdeki şarj istasyonları, kalan mesafeniz ve dönüş bilgileri net bir şekilde gösterilir. Dilediğiniz an tek bir dokunuşla rotanıza yeni bir şarj durağı ekleyebilirsiniz.',
    },
    {
      question: 'Kayıt olmadan misafir olarak kullanabilir miyim?',
      answer:
        'Evet. Uygulama girişinde "Misafir olarak devam et" seçeneğiyle hesap oluşturmadan doğrudan canlı haritayı açabilir ve yakınınızdaki istasyonları inceleyebilirsiniz. Garajınıza aracınızı eklemek ve kişiselleştirilmiş rota oluşturmak için ücretsiz bir hesap oluşturmanız yeterlidir.',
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
            e-route mobil uygulamasının yetenekleri ve çalışma prensipleri hakkında merak ettikleriniz.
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
