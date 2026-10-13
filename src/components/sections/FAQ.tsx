import { Plus } from 'lucide-react';
import type { SiteContent } from '@/lib/content';

export function FAQ({ content }: { content: SiteContent['faq'] }) {
  return (
    <section id="sss" className="faq-section page-width">
      <div className="faq-intro">
        <h2>
          {content.line1}
          <br />
          {content.line2}
        </h2>
        <p>
          {content.intro}
        </p>
      </div>
      <div className="faq-list">
        {content.items.map((item) => (
          <details key={item.title}>
            <summary>
              {item.title}
              <Plus size={20} aria-hidden="true" />
            </summary>
            <p>{item.body}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
