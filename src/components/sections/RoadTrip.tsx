'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { IPhone } from '@/components/ui/IPhone';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowDown, Zap } from 'lucide-react';
import { StoreButtons } from '@/components/ui/StoreButtons';
import type { SiteContent } from '@/lib/content';

/*
 * Kaydırınca ilerleyen yolculuk: ilk ekranda araç İstanbul'daki istasyonda bekler; sayfa
 * kaydıkça manzara (uzak), ağaçlar (orta) ve yol (yakın) farklı hızlarda akar, araç iki
 * durakta durur ve her adımda uygulamanın gerçek ekranı yerine oturur. Duraklardaki güç ve
 * sapma değerleri örnektir; gerçek bilgi uygulamada görünür.
 */

type Media = SiteContent['media'];

const steps = [
  {
    title: 'Önce etrafına bak.',
    media: 'journeyMap',
    alt: 'Serdivan çevresindeki şarj istasyonlarının gerçek uygulama haritası',
    description:
      'Haritada şarj noktalarını gör. Bir istasyon ya da yer ara; AC, DC ve HPC seçenekleriyle aramanı daralt.',
    note: 'Harita ve istasyon arama',
  },
  {
    title: 'Durağını tanı.',
    media: 'journeyStation',
    alt: 'Gerçek bir şarj istasyonunun soket ve güç bilgilerinin yer aldığı E-Route ekranı',
    description:
      'Soket türünü, şarj gücünü ve istasyon ayrıntılarını incele. Yola çıkmadan önce seçeneklerini karşılaştır.',
    note: 'İstasyon ayrıntıları',
  },
  {
    title: 'Rotanı tamamla.',
    media: 'journeyRoute',
    alt: 'E-Route uygulamasında hesaplanmış yol tarifi ve rota üzerindeki istasyonlar',
    description:
      'Gideceğin yeri seç. Rota üzerindeki istasyonları incele, sapma süresine veya güce göre sırala ve seçtiğini durak olarak ekle.',
    note: 'Yol tarifi ve şarj durakları',
  },
] as const;

// Örnek yolculuk: İstanbul → Sapanca → Düzce → Ankara (yaklaşık otoyol mesafeleri).
const stops = [
  { name: 'İstanbul', km: 0 },
  { name: 'Sapanca', km: 150, power: '120 kW', detour: '+5 dk' },
  { name: 'Düzce', km: 230, power: '150 kW', detour: '+4 dk' },
  { name: 'Ankara', km: 450 },
];
const TOTAL_KM = 450;

// Kaydırma oranı (0–1) → yoldaki konum (0 = İstanbul, 3 = Ankara). Düz bölümler duraklardır.
const P = [0, 0.1, 0.3, 0.4, 0.6, 0.7, 0.92, 1];
const W = [0, 0, 1, 1, 2, 2, 3, 3];

// Her adımın tabelası bir durakta durur: 0 İstanbul, 1 Sapanca, 2 Düzce; 3 Ankara'ya varış.
// Görünmeyen katmandaki bağlantılar klavyeyle de seçilemesin (React 18 `inert`i tanımaz, nitelik olarak verilir).
const hiddenProps = (hidden: boolean) =>
  (hidden ? { 'aria-hidden': true, inert: '' } : {}) as { 'aria-hidden'?: boolean };

// Kaydırma oranından aracın gittiği yol (0–3 durak); `world` ile aynı eğri, ama bayat değer okumaz.
function worldAt(p: number) {
  for (let i = 1; i < P.length; i++) {
    if (p <= P[i]) return W[i - 1] + ((W[i] - W[i - 1]) * (p - P[i - 1])) / (P[i] - P[i - 1] || 1);
  }
  return W[W.length - 1];
}

function stageAt(p: number) {
  if (p < 0.06) return -1; // açılış
  if (p < 0.2) return 0;
  if (p < 0.5) return 1;
  if (p < 0.85) return 2;
  return 3;
}
const isMoving = (p: number) => (p > 0.1 && p < 0.3) || (p > 0.4 && p < 0.6) || (p > 0.7 && p < 0.92);
const isCharging = (p: number) => (p >= 0.3 && p <= 0.4) || (p >= 0.6 && p <= 0.7);

function HeroCopy({
  hero,
  stores,
}: {
  hero: SiteContent['hero'];
  stores: SiteContent['stores'];
}) {
  return (
    <>
      <h1 id="hero-title" className="trip-h1">
        {hero.line1}
        <br />
        {hero.line2} {hero.line3}
      </h1>
      <p className="trip-lead">{hero.description}</p>
      <div className="trip-actions">
        <StoreButtons stores={stores} tone="dark" />
      </div>
    </>
  );
}

// Azaltılmış hareket tercih edilirse: sabit açılış sahnesi ve adımlar alt alta.
function StillJourney({
  hero,
  stores,
  journey,
  media,
}: {
  hero: SiteContent['hero'];
  stores: SiteContent['stores'];
  journey: SiteContent['journey'];
  media: Media;
}) {
  return (
    <>
      <section className="trip trip--still" aria-labelledby="hero-title">
        <div className="trip-stage">
          <div className="trip-sky" aria-hidden="true" />
          <div className="trip-land" aria-hidden="true">
            <Image src="/assets/journey/landscape-wide.png" alt="" width={5376} height={710} priority sizes="400vw" />
          </div>
          <div className="trip-trees" aria-hidden="true" />
          <div className="trip-road" aria-hidden="true">
            <i className="trip-lane" />
          </div>
          <div className="trip-near" aria-hidden="true">
            <Image className="trip-station" style={{ left: 'var(--car-c)' }} src="/assets/journey/station.png" alt="" width={686} height={362} priority />
          </div>
          <div className="trip-car-wrap" aria-hidden="true">
            <Image className="trip-car" src="/assets/journey/car.png" alt="" width={1063} height={394} priority />
          </div>
          <div className="trip-copy is-active">
            <HeroCopy hero={hero} stores={stores} />
          </div>
        </div>
      </section>
      <section id="deneyim" className="trip-list" aria-labelledby="journey-title">
        <div className="t-wrap">
          <h2 id="journey-title" className="t-h2">{journey.title}</h2>
          {steps.map((step) => (
            <article key={step.title}>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <span className="trip-note">{step.note}</span>
              </div>
              <IPhone src={media[step.media]} alt={step.alt} sizes="220px" />
            </article>
          ))}
          <p className="trip-capture">{journey.captureNote}</p>
        </div>
      </section>
    </>
  );
}

export function RoadTrip({
  hero,
  stores,
  journey,
  media,
}: {
  hero: SiteContent['hero'];
  stores: SiteContent['stores'];
  journey: SiteContent['journey'];
  media: Media;
}) {
  const reduced = useReducedMotion();
  // Sunucu her zaman hareketli sahneyi üretir; sabit sürüme tarayıcıda açıldıktan sonra geçilir
  // (aksi halde sunucu ve tarayıcı HTML'i uyuşmaz).
  const [still, setStill] = useState(false);
  useEffect(() => setStill(Boolean(reduced)), [reduced]);
  const ref = useRef<HTMLElement>(null);
  const landRef = useRef<HTMLDivElement>(null);
  const [landShift, setLandShift] = useState(0);
  const [stage, setStage] = useState(-1);
  const [moving, setMoving] = useState(false);
  const [charging, setCharging] = useState(false);
  const [leg, setLeg] = useState(0); // son geçilen durak

  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const world = useTransform(p, P, W);

  // Katmanlar: uzak manzara yavaş, ağaçlar orta, yol ve istasyonlar aracın hızında akar.
  const landX = useTransform(world, [0, 3], [0, -landShift]);
  const treesX = useTransform(world, (w) => `${-w * 55}vw`);
  const nearX = useTransform(world, (w) => `${-w * 100}vw`);
  const dashPos = useTransform(world, (w) => `${-w * 100}vw 0`);
  const heroOpacity = useTransform(p, [0, 0.07], [1, 0]);
  const heroY = useTransform(p, [0, 0.07], [0, -48]);
  const routeFill = useTransform(world, [0, 1, 2, 3], [0, 150 / TOTAL_KM, 230 / TOTAL_KM, 1]);
  const km = useTransform(world, [0, 1, 2, 3], [0, 150, 230, 450]);
  const kmText = useTransform(km, (v) => `${Math.round(v)} km`);

  useMotionValueEvent(p, 'change', (v) => {
    setStage(stageAt(v));
    setMoving(isMoving(v));
    setCharging(isCharging(v));
    setLeg(Math.min(3, Math.floor(worldAt(v) + 0.001)));
  });

  useEffect(() => {
    const measure = () => {
      if (landRef.current)
        setLandShift(Math.max(0, (landRef.current.offsetHeight * 5376) / 710 - window.innerWidth));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  if (still) return <StillJourney hero={hero} stores={stores} journey={journey} media={media} />;

  const shown: { name: string; power?: string; detour?: string } = charging ? stops[leg] : stops[Math.min(3, leg + 1)];

  return (
    <section ref={ref} className="trip" aria-labelledby="hero-title">
      {/* "Deneyim" bağlantısı yolculuğun başladığı ana iner. */}
      <span id="deneyim" className="trip-anchor" aria-hidden="true" />
      <div className="trip-stage">
        <div className="trip-sky" aria-hidden="true" />
        <motion.div ref={landRef} className="trip-land" style={{ x: landX }} aria-hidden="true">
          <Image src="/assets/journey/landscape-wide.png" alt="" width={5376} height={710} priority sizes="400vw" />
        </motion.div>
        <motion.div className="trip-trees" style={{ x: treesX }} aria-hidden="true" />
        <div className="trip-road" aria-hidden="true">
          <motion.i className="trip-lane" style={{ backgroundPosition: dashPos }} />
        </div>

        <motion.div className="trip-near" style={{ x: nearX }}>
          {[0, 1, 2].map((i) => (
            <Image
              key={i}
              className="trip-station"
              style={{ left: `calc(${i * 100}vw + var(--car-c))` }}
              src="/assets/journey/station.png"
              alt=""
              aria-hidden="true"
              width={686}
              height={362}
              priority={i === 0}
            />
          ))}
          {/* Her durakta yol kenarı tabelası: uygulamanın gerçek ekranı, otoyol levhası çerçevesinde */}
          {steps.map((step, i) => (
            <figure
              key={step.media}
              className={`trip-board ${stage === i ? 'is-active' : ''}`}
              style={{ left: `calc(${i * 100}vw + var(--car-c) + var(--bb-dx))` }}
            >
              <IPhone src={media[step.media]} alt={step.alt} sizes="(max-width: 860px) 110px, 220px" />
              <figcaption>{step.note}</figcaption>
            </figure>
          ))}
          <div className="trip-sign" style={{ left: 'calc(300vw + var(--car-c) + var(--sign-dx))' }}>
            <span>Ankara</span>
          </div>
        </motion.div>

        <div className={`trip-car-wrap ${moving ? 'is-moving' : ''}`} aria-hidden="true">
          <Image className="trip-car" src="/assets/journey/car.png" alt="" width={1063} height={394} priority />
          <span className={`trip-charge ${charging ? 'is-on' : ''}`}>
            <Zap size={18} strokeWidth={2.5} />
          </span>
        </div>

        <motion.div className="trip-copy" style={{ opacity: heroOpacity, y: heroY }} {...hiddenProps(stage !== -1)}>
          <HeroCopy hero={hero} stores={stores} />
        </motion.div>

        <div className="trip-steps">
          <div className={`trip-arrive ${stage === 3 ? 'is-active' : ''}`} {...hiddenProps(stage !== 3)}>
            <h2 id="journey-title">{journey.title}</h2>
            <p>{journey.captureNote}</p>
            <StoreButtons stores={stores} tone="dark" />
          </div>
          {steps.map((step, i) => (
            <article key={step.title} className={`trip-step ${stage === i ? 'is-active' : ''}`} aria-hidden={stage !== i}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>

        <div className="trip-dash">
          <div className="trip-dash-inner t-wrap">
            <p className="trip-dash-km t-dots t-glow">
              <motion.span>{kmText}</motion.span>
            </p>
            <div className="trip-route" aria-hidden="true">
              <div className="trip-route-line">
                <motion.i style={{ scaleX: routeFill }} />
              </div>
              {stops.map((s) => (
                <span key={s.name} className="trip-route-stop" style={{ left: `${(s.km / TOTAL_KM) * 100}%` }}>
                  <b />
                  {s.name}
                </span>
              ))}
            </div>
            <p className="trip-dash-next" aria-live="polite">
              {stage === -1 ? (
                <>
                  <a className="trip-hint" href="#deneyim">
                    <ArrowDown size={15} aria-hidden="true" /> {hero.primaryCta}
                  </a>
                  <span>{journey.hint}</span>
                  <small className="trip-dash-intro">
                    {hero.intro}. {hero.platforms}.
                  </small>
                </>
              ) : stage === 3 ? (
                <>
                  <span>Ankara’ya vardın</span>
                  <a className="trip-hint" href="#indir">
                    Uygulamayı indir
                  </a>
                </>
              ) : (
                <>
                  <span>{charging ? 'Şarj durağı' : 'Sonraki durak'}</span>
                  <strong>{shown.name}</strong>
                  {shown.power && (
                    <em className="t-dots t-glow">
                      {shown.power} <span>{shown.detour}</span>
                    </em>
                  )}
                </>
              )}
              {stage !== -1 && <small>Örnek yolculuk</small>}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
