import { Plus } from 'lucide-react';

const questions = [
  [
    'Hesap açmadan keşfedebilir miyim?',
    'Evet. Misafir olarak devam ederek haritayı açabilir, istasyonları arayabilir ve ayrıntılarını inceleyebilirsin.',
  ],
  [
    'Her istasyonun canlı müsaitliğini görebilir miyim?',
    'Canlı müsaitlik yalnızca veri sağlayıcısının desteklediği istasyonlarda gösterilir. Her istasyon için bu bilgi bulunmayabilir; mevcut bilgi de zamanla değişebilir.',
  ],
  [
    'Şarjı E-Route üzerinden başlatabilir miyim?',
    'E-Route, istasyon keşfi ve rota planlama uygulamasıdır. Şarj başlatma ve ödeme işlemlerini ilgili şarj operatörünün hizmeti üzerinden yaparsın.',
  ],
  [
    'Rotadaki şarj durağını nasıl seçerim?',
    'Rota üzerindeki istasyonları rota sırasına, sapmaya veya güce göre sıralayabilir ve seçtiğin istasyonu durak olarak ekleyebilirsin. Sapma ve yolculuk süreleri tahminidir.',
  ],
  [
    'Hangi harita uygulamalarına geçebilirim?',
    'iOS’ta Apple Haritalar veya Google Haritalar ile istasyona yol tarifi açabilirsin. Android’de Google Haritalar ve cihazındaki diğer uyumlu harita uygulamaları için seçenekler bulunur.',
  ],
  [
    'Uygulamaya nasıl erişebilirim?',
    'Erişim seçenekleri ve uygulamanın güncel durumu hakkında bilgi almak için aşağıdaki iletişim formundan ekibe ulaşabilirsin.',
  ],
];

export function FAQ() {
  return (
    <section id="sss" className="faq-section page-width">
      <div className="faq-intro">
        <h2>
          Yola çıkmadan
          <br />
          aklındakiler.
        </h2>
        <p>
          Ne sunduğumuzu bil.
          <br />
          Sonra yoluna bak.
        </p>
      </div>
      <div className="faq-list">
        {questions.map(([question, answer]) => (
          <details key={question}>
            <summary>
              {question}
              <Plus size={20} aria-hidden="true" />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
