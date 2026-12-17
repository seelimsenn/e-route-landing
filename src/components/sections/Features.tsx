import { ArrowUpRight } from 'lucide-react';
import { IPhone } from '@/components/ui/IPhone';
import type { SiteContent } from '@/lib/content';

// Gece panosu: solda özellikler düz satırlar, sağda büyük LED şarj türleri ve uygulamanın gerçek
// filtre ekranı iPhone kasası içinde.
export function Features({ content, media }: { content: SiteContent['features']; media: SiteContent['media'] }) {
  return (
    <section id="ozellikler" className="t-section t-features" aria-labelledby="features-title">
      <div className="t-wrap t-features-grid">
        <div>
          <div className="t-features-head">
            <h2 id="features-title" className="t-display t-h2">
              {content.line1}
              <br />
              {content.line2}
            </h2>
            <p className="t-lead">{content.description}</p>
          </div>
          <div className="t-rows">
            {content.items.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
          <a className="t-more" href="#sss">
            Ayrıntılara göz at <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
        <div className="t-board">
          <div className="t-types" aria-label="Şarj türleri: AC, DC, HPC">
            <span className="t-dots t-glow">AC</span>
            <span className="t-dots t-glow">DC</span>
            <span className="t-dots t-glow">HPC</span>
          </div>
          <IPhone
            src={media.featureFilters}
            alt="E-Route uygulamasındaki şarj türü, güç ve soket uyumu filtreleri"
            sizes="(max-width: 960px) 72vw, 300px"
          />
        </div>
      </div>
    </section>
  );
}
