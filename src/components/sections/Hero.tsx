'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, MapPin, PlugZap, Route, Zap } from 'lucide-react';
import { ProductPhone } from '@/components/ui/ProductPhone';
import { SoftIcon } from '@/components/ui/SoftIcon';
import { StoreButtons } from '@/components/ui/StoreButtons';
import type { SiteContent } from '@/lib/content';

export function Hero({
  content,
  media,
  stores,
}: {
  content: SiteContent['hero'];
  media: SiteContent['media'];
  stores: SiteContent['stores'];
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const backY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const frontY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  return (
    <section ref={ref} className="lp-hero" aria-labelledby="hero-title">
      <div className="lp-contours" aria-hidden="true">
        <svg viewBox="0 0 1400 900" preserveAspectRatio="xMidYMid slice">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((n) => (
            <path
              key={n}
              d={`M ${-120 + n * 70} 980 C ${260 + n * 60} 640, ${700 - n * 20} 720, ${1000 + n * 55} 380 S ${1300 + n * 40} 80, ${1500 + n * 30} -80`}
            />
          ))}
        </svg>
      </div>

      <div className="lp-wrap lp-hero-copy">
        <p className="lp-eyebrow">{content.intro}</p>
        <h1 id="hero-title">
          {content.line1}
          <br />
          {content.line2} {content.line3}
        </h1>
        <p className="lp-hero-desc">{content.description}</p>
        <div className="lp-hero-actions">
          <StoreButtons stores={stores} tone="dark" />
        </div>
        <a href="#deneyim" className="lp-btn lp-btn--line" style={{ marginTop: 14 }}>
          {content.primaryCta} <ArrowDown size={17} aria-hidden="true" />
        </a>
        <p className="lp-platforms">{content.platforms}</p>
        <div className="lp-pills">
          <span className="lp-pill">
            <SoftIcon icon={MapPin} /> Yakınındaki istasyonlar
          </span>
          <span className="lp-pill">
            <SoftIcon icon={PlugZap} tone="ink" /> Aracına uygun seçenekler
          </span>
          <span className="lp-pill">
            <SoftIcon icon={Route} /> Rota boyunca şarj durakları
          </span>
        </div>
      </div>

      <div className="lp-stage" aria-label="E-Route uygulamasından ekranlar">
        <motion.div className="lp-phone lp-phone--back" style={reduced ? undefined : { y: backY }}>
          <ProductPhone src={media.heroBack} alt="E-Route uygulamasında istasyon ayrıntıları" priority />
        </motion.div>
        <motion.div className="lp-phone lp-phone--front" style={reduced ? undefined : { y: frontY }}>
          <ProductPhone
            src={media.heroFront}
            alt="E-Route iOS uygulamasında Serdivan çevresindeki şarj istasyonları"
            priority
          />
        </motion.div>
        <span className="lp-float lp-float--a" aria-hidden="true">
          <SoftIcon icon={Zap} tone="orange" size="xl" />
        </span>
        <span className="lp-float lp-float--b" aria-hidden="true">
          <SoftIcon icon={MapPin} size="xl" />
        </span>
        <span className="lp-float lp-float--c" aria-hidden="true">
          <SoftIcon icon={Route} tone="ink" size="xl" />
        </span>
      </div>
    </section>
  );
}
