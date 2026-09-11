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
        'Hayır. E-Route mobil uygulaması sürücüler için tamamen ücretsizdir. Haritada istasyon aramak, rota oluşturmak ve soket detaylarını incelemek için herhangi bir abonelik veya kullanım ücreti ödemezsiniz.',
    },
    {
      question: 'Hangi şarj istasyonu operatörleri destekleniyor?',
      answer:
        'Türkiye genelinde hizmet veren ZES, Trugo, Eşarj, Voltrun, Sharz.net, Beefull, Aksa Şarj ve bağımsız lisanslı operatörlerin tamamı sisteme entegredir. Veriler sürekli taranarak güncellenir.',
    },
    {
      question: 'Batarya ve menzil hesaplaması nasıl çalışıyor?',
      answer:
        'Garajınıza eklediğiniz elektrikli aracın batarya kapasitesi (kWh), motor gücü, hava sıcaklığı ve seçilen rotanın topoğrafik eğim verileri birleştirilir. Sistem hedefinize güvenli bir rezerv batarya ile (%15-%20) ulaşabilmeniz için en az sürede en yüksek güçte şarj alabileceğiniz DC durakları planlar.',
    },
    {
      question: 'Uygulama arka planda sürekli konum takibi yapar mı?',
      answer:
        'Kesinlikle hayır. Gizlilik politikamız ve KVKK gereği konum bilginiz yalnızca uygulama açıkken ve siz arama/rota yaparken anlık kullanılır. E-Route arka planda konumunuzu izlemez veya profilinizi üçüncü taraf reklam ağlarıyla paylaşmaz.',
    },
    {
      question: 'İstasyon fiyatları ve soket müsaitlikleri ne sıklıkla güncelleniyor?',
      answer:
        'İstasyonların soket durumları ve kWh birim fiyatları operatör veri akışları ve topluluk bildirimleriyle periyodik olarak canlı güncellenir. Bir istasyonda arıza veya bakım olduğunda harita üzerinde özel uyarı ikonu belirir.',
    },
    {
      question: 'Beta / TestFlight erken erişimine nasıl katılabilirim?',
      answer:
        'Sayfanın altındaki Erken Erişim formunu doldurarak e-posta adresinizi bırakabilirsiniz. Sırayla iOS TestFlight davetleri ve Android APK/Play Store erken erişim bağlantıları e-postanıza gönderilmektedir.',
    },
  ];

  return (
    <section id="sss" className="py-24 bg-[#F8FAFC] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="brand" size="md">
            Merak Edilenler
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight">
            Sıkça Sorulan Sorular
          </h2>
          <p className="text-base text-ink-soft">
            E-Route ve elektrikli araç şarj yönetimi hakkında aklınıza takılan tüm soruların yanıtları.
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
