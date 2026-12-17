import { CarFront, SlidersHorizontal, Navigation, ArrowUpRight } from 'lucide-react';
import { ProductPhone } from '@/components/ui/ProductPhone';
import { SoftIcon } from '@/components/ui/SoftIcon';
import type { SiteContent } from '@/lib/content';

const icons = [CarFront, SlidersHorizontal, Navigation];
const tones = ['green', 'ink', 'orange'] as const;

export function Features({ content, media }: { content: SiteContent['features']; media: SiteContent['media'] }) {
  return (
    <section id="ozellikler" className="lp-section lp-features" aria-labelledby="features-title">
      <div className="lp-wrap">
        <div className="lp-features-head">
          <h2 id="features-title" className="lp-h2">
            {content.line1}
            <br />
            {content.line2}
          </h2>
          <p className="lp-lead">{content.description}</p>
        </div>
        <div className="lp-features-body">
          <div className="lp-visual">
            <div className="lp-types" aria-label="Şarj türleri">
              <span>AC</span>
              <span>DC</span>
              <span>HPC</span>
            </div>
            <ProductPhone
              src={media.featureFilters}
              alt="E-Route uygulamasındaki şarj türü, güç ve soket uyumu filtreleri"
            />
            <span className="lp-caption">İhtiyacına göre bir harita.</span>
          </div>
          <div className="lp-rows">
            {content.items.map((item, index) => (
              <article key={item.title}>
                <SoftIcon icon={icons[index]} tone={tones[index]} />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </article>
            ))}
            <a className="lp-more" href="#sss">
              Ayrıntılara göz at <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
