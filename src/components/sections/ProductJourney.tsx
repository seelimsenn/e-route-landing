'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowDown, MapPin, PlugZap, Route } from 'lucide-react';
import type { SiteContent } from '@/lib/content';

const steps = [
  {
    title: 'Önce etrafına bak.',
    label: 'Keşfet',
    icon: MapPin,
    screen: 'map',
    alt: 'Serdivan çevresindeki şarj istasyonlarının gerçek uygulama haritası',
    description:
      'Haritada şarj noktalarını gör. Bir istasyon ya da yer ara; AC, DC ve HPC seçenekleriyle aramanı daralt.',
    note: 'Harita ve istasyon arama',
  },
  {
    title: 'Durağını tanı.',
    label: 'İncele',
    icon: PlugZap,
    screen: 'station',
    alt: 'Gerçek bir şarj istasyonunun soket ve güç bilgilerinin yer aldığı E-Route ekranı',
    description:
      'Soket türünü, şarj gücünü ve istasyon ayrıntılarını incele. Yola çıkmadan önce seçeneklerini karşılaştır.',
    note: 'İstasyon ayrıntıları',
  },
  {
    title: 'Rotanı tamamla.',
    label: 'Yola çık',
    icon: Route,
    screen: 'route',
    alt: 'E-Route uygulamasında hesaplanmış yol tarifi ve rota üzerindeki istasyonlar',
    description:
      'Gideceğin yeri seç. Rota üzerindeki istasyonları incele, sapma süresine veya güce göre sırala ve seçtiğini durak olarak ekle.',
    note: 'Yol tarifi ve şarj durakları',
  },
];

export function ProductJourney({ content, media }: { content: SiteContent['journey']; media: SiteContent['media'] }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });
  const second = useTransform(scrollYProgress, [0.22, 0.35], [0, 1]);
  const third = useTransform(scrollYProgress, [0.58, 0.71], [0, 1]);
  const rotation = useTransform(scrollYProgress, [0, 0.45, 1], [5, 0, -4]);
  useMotionValueEvent(scrollYProgress, 'change', (p) =>
    setActive(p < 0.29 ? 0 : p < 0.65 ? 1 : 2)
  );

  const goTo = (index: number) => {
    if (!ref.current) return;
    const range = ref.current.offsetHeight - window.innerHeight;
    const start = ref.current.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: start + range * [0.07, 0.46, 0.89][index],
      behavior: reduced ? 'instant' : 'smooth',
    });
  };

  return (
    <section
      id="deneyim"
      ref={ref}
      className={`journey ${reduced ? 'journey-reduced' : ''}`}
      aria-labelledby="journey-title"
    >
      <div className="journey-sticky">
        <div className="journey-heading page-width">
          <h2 id="journey-title">{content.title}</h2>
          <span>
            <ArrowDown size={15} aria-hidden="true" /> {content.hint}
          </span>
        </div>
        <div className="journey-layout page-width">
          <div className="journey-copy">
            <div className="journey-controls" aria-label="Yolculuk adımları">
              {steps.map((step, index) => (
                <button
                  key={step.label}
                  aria-current={active === index ? 'step' : undefined}
                  onClick={() => goTo(index)}
                >
                  <span>0{index + 1}</span>
                  {step.label}
                </button>
              ))}
            </div>
            <div className="journey-text-stack">
              {steps.map((step, index) => (
                <article
                  key={step.label}
                  className={`journey-text ${active === index ? 'is-active' : ''}`}
                  aria-hidden={!reduced && active !== index}
                >
                  <step.icon
                    size={30}
                    strokeWidth={1.5}
                    className="journey-icon"
                    aria-hidden="true"
                  />
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  <span className="journey-note">{step.note}</span>
                  {reduced && (
                    <Image
                      src={media[{ map: 'journeyMap', station: 'journeyStation', route: 'journeyRoute' }[step.screen] as keyof SiteContent['media']]}
                      alt={step.alt}
                      width={1080}
                      height={2424}
                      sizes="280px"
                      className="reduced-screen"
                    />
                  )}
                </article>
              ))}
            </div>
            <p className="capture-note">
              {content.captureNote}
            </p>
          </div>
          <div className="journey-stage" aria-label="Uygulama ekranları">
            <svg
              className="journey-track"
              viewBox="0 0 700 800"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M80 -30 C-50 250 760 90 570 350 S-10 550 370 830"
                stroke="#D9E6E1"
                strokeWidth="3"
              />
              <motion.path
                d="M80 -30 C-50 250 760 90 570 350 S-10 550 370 830"
                stroke="#2E9E73"
                strokeWidth="3"
                style={{ pathLength: scrollYProgress }}
              />
            </svg>
            <motion.div
              className="product-phone journey-phone"
              style={reduced ? undefined : { rotate: rotation }}
            >
              <div className="phone-screen journey-screens">
                {steps.map((step, index) => (
                  <motion.div
                    key={step.screen}
                    className="journey-screen"
                    style={{
                      opacity: index === 0 ? 1 : index === 1 ? second : third,
                    }}
                    aria-hidden={active !== index}
                  >
                    <Image
                      src={media[{ map: 'journeyMap', station: 'journeyStation', route: 'journeyRoute' }[step.screen] as keyof SiteContent['media']]}
                      alt={step.alt}
                      width={1080}
                      height={2424}
                      sizes="(max-width: 700px) 220px, 310px"
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <span className="stage-caption">E-Route / iOS</span>
          </div>
        </div>
      </div>
    </section>
  );
}
