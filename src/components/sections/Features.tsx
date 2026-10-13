import {
  CarFront,
  SlidersHorizontal,
  Navigation,
  ArrowUpRight,
} from 'lucide-react';
import { ProductPhone } from '@/components/ui/ProductPhone';
import type { SiteContent } from '@/lib/content';

const icons = [CarFront, SlidersHorizontal, Navigation];
export function Features({ content, media }: { content: SiteContent['features']; media: SiteContent['media'] }) {
  return (
    <section id="ozellikler" className="features-section">
      <div className="page-width">
        <div className="feature-heading">
          <h2>
            {content.line1}
            <br />
            {content.line2}
          </h2>
          <p>
            {content.description}
          </p>
        </div>
        <div className="feature-editorial">
          <div className="filter-visual">
            <div className="charge-types" aria-label="Şarj türleri">
              <span>AC</span>
              <span>DC</span>
              <span>HPC</span>
            </div>
            <ProductPhone
              src={media.featureFilters}
              alt="E-Route uygulamasındaki şarj türü, güç ve soket uyumu filtreleri"
            />
            <span className="filter-caption">İhtiyacına göre bir harita.</span>
          </div>
          <div className="feature-list">
            {content.items.map((item, index) => { const Icon = icons[index]; return <article key={item.title}><Icon aria-hidden="true" /><div><h3>{item.title}</h3><p>{item.body}</p></div></article>; })}
            <a className="text-link" href="#sss">
              Ayrıntılara göz at <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
