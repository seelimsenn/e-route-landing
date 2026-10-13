import {
  CarFront,
  SlidersHorizontal,
  Navigation,
  ArrowUpRight,
} from 'lucide-react';
import { ProductPhone } from '@/components/ui/ProductPhone';

export function Features() {
  return (
    <section id="ozellikler" className="features-section">
      <div className="page-width">
        <div className="feature-heading">
          <h2>
            Her araç farklı.
            <br />
            Senin tercihin belirleyici.
          </h2>
          <p>
            Şarj noktalarını kendi ihtiyacına göre daralt. Yolculuğuna uyan
            durağı kendin seç.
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
              src="/assets/product/filters.png"
              alt="E-Route uygulamasındaki şarj türü, güç ve soket uyumu filtreleri"
            />
            <span className="filter-caption">İhtiyacına göre bir harita.</span>
          </div>
          <div className="feature-list">
            <article>
              <CarFront aria-hidden="true" />
              <div>
                <h3>Aracını tanıyan filtreler</h3>
                <p>
                  Aracını katalogdan seç veya bilgilerini kendin gir. Soket
                  uyumuna göre istasyonları filtrele.
                </p>
              </div>
            </article>
            <article>
              <SlidersHorizontal aria-hidden="true" />
              <div>
                <h3>Aradığın güç, seçtiğin şarj</h3>
                <p>
                  Şarj türünü ve minimum gücü belirle. İstasyon listesini
                  tercihlerine göre daralt.
                </p>
              </div>
            </article>
            <article>
              <Navigation aria-hidden="true" />
              <div>
                <h3>Yol tarifi seninle</h3>
                <p>
                  Uygulamada rotanı oluştur. İstersen istasyona yol tarifini
                  telefonundaki harita uygulamasında aç.
                </p>
              </div>
            </article>
            <a className="text-link" href="#sss">
              Ayrıntılara göz at <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
