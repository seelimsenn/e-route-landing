'use client';

import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowDown, ArrowUpRight, MapPin, Route, PlugZap } from 'lucide-react';
import { ProductPhone } from '@/components/ui/ProductPhone';
import { StoreButtons } from '@/components/ui/StoreButtons';
import type { SiteContent } from '@/lib/content';

export function Hero({ content, media, stores }: { content: SiteContent['hero']; media: SiteContent['media']; stores: SiteContent['stores'] }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-8, 0]);

  return (
    <section ref={ref} className="product-hero" aria-labelledby="hero-title">
      <div className="hero-contours" aria-hidden="true">
        <svg viewBox="0 0 1400 900" preserveAspectRatio="xMidYMid slice">
          {[0, 1, 2, 3, 4, 5, 6].map((n) => (
            <path
              key={n}
              d={`M ${610 + n * 55} -100 C ${1300 + n * 60} 130, ${520 + n * 45} 340, ${930 + n * 52} 560 S ${1070 + n * 70} 870, ${620 + n * 75} 1060`}
            />
          ))}
        </svg>
      </div>
      <div className="hero-grid page-width">
        <div className="hero-copy">
          <p className="hero-intro">
            <span /> {content.intro}
          </p>
          <h1 id="hero-title">
            {content.line1}
            <br />
            {content.line2}
            <br className="desktop-break" /> {content.line3}
          </h1>
          <p className="hero-description">
            {content.description}
          </p>
          <div className="hero-actions">
            <a href="#deneyim" className="pill-button light">
              {content.primaryCta} <ArrowDown size={18} aria-hidden="true" />
            </a>
            <a href="#iletisim" className="quiet-link">
              {content.secondaryCta} <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
          <div className="hero-stores">
            <StoreButtons stores={stores} tone="light" />
          </div>
          <p className="hero-platforms">{content.platforms}</p>
        </div>
        <div className="hero-product">
          <motion.div
            className="hero-phone-back"
            style={reduced ? undefined : { y }}
          >
            <ProductPhone
              src={media.heroBack}
              alt="E-Route uygulamasında istasyon ayrıntıları"
              priority
            />
          </motion.div>
          <motion.div
            className="hero-phone-front"
            style={reduced ? undefined : { rotate }}
          >
            <ProductPhone
              src={media.heroFront}
              alt="E-Route iOS uygulamasında Serdivan çevresindeki şarj istasyonları"
              priority
            />
          </motion.div>
          <span className="product-caption">
            Uygulamanın içinden, olduğu gibi.
          </span>
        </div>
      </div>
      <div className="hero-bottom page-width">
        <div>
          <MapPin size={18} aria-hidden="true" />
          <span>Yakınındaki istasyonlar</span>
        </div>
        <div>
          <PlugZap size={18} aria-hidden="true" />
          <span>Aracına uygun seçenekler</span>
        </div>
        <div>
          <Route size={18} aria-hidden="true" />
          <span>Rota boyunca şarj durakları</span>
        </div>
        <a href="#deneyim" aria-label="Uygulama deneyimine ilerle">
          <ArrowDown size={20} />
        </a>
      </div>
    </section>
  );
}
