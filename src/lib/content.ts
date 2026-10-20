import { promises as fs } from 'node:fs';
import path from 'node:path';
import { z } from 'zod';

export const DEFAULT_STORES = {
  appStoreUrl: 'https://apps.apple.com/tr/app/e-route/id6810215748',
  androidStatus: 'test' as const,
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.eroutes.app',
  androidTestUrl: 'https://play.google.com/apps/testing/com.eroutes.app',
};

const storeUrl = z.string().url().max(300).refine((value) => value.startsWith('https://'), 'Yalnızca https bağlantıları');

const itemSchema = z.object({ title: z.string().min(1).max(160), body: z.string().min(1).max(700) });

export const siteContentSchema = z.object({
  hero: z.object({ intro: z.string().min(1).max(120), line1: z.string().min(1).max(80), line2: z.string().min(1).max(80), line3: z.string().min(1).max(80), description: z.string().min(1).max(500), primaryCta: z.string().min(1).max(80), secondaryCta: z.string().min(1).max(80), platforms: z.string().min(1).max(120) }),
  journey: z.object({ title: z.string().min(1).max(160), hint: z.string().min(1).max(80), captureNote: z.string().min(1).max(300) }),
  features: z.object({ line1: z.string().min(1).max(100), line2: z.string().min(1).max(100), description: z.string().min(1).max(400), items: z.array(itemSchema).length(3) }),
  faq: z.object({ line1: z.string().min(1).max(100), line2: z.string().min(1).max(100), intro: z.string().min(1).max(240), items: z.array(itemSchema).min(1).max(12) }),
  contact: z.object({ badge: z.string().min(1).max(80), title: z.string().min(1).max(120), description: z.string().min(1).max(400), accessTitle: z.string().min(1).max(120), accessText: z.string().min(1).max(240), feedbackTitle: z.string().min(1).max(120), feedbackText: z.string().min(1).max(240), email: z.string().email(), privacyTitle: z.string().min(1).max(120), privacyText: z.string().min(1).max(240) }),
  footer: z.object({ tagline: z.string().min(1).max(160), email: z.string().email() }),
  media: z.object({ logo: z.string().min(1), heroFront: z.string().min(1), heroBack: z.string().min(1), journeyMap: z.string().min(1), journeyStation: z.string().min(1), journeyRoute: z.string().min(1), featureFilters: z.string().min(1) }),
  // Sonradan eklendi: sunucuda kayıtlı eski site-content.json dosyalarında bu alan yok,
  // .default() sayesinde eski dosya bozulmadan okunur (aksi halde tüm admin düzenlemeleri
  // varsayılana dönerdi). Mağaza durumunu deploy gerekmeden panelden değiştirmek için.
  stores: z
    .object({
      appStoreUrl: storeUrl.default(DEFAULT_STORES.appStoreUrl),
      // 'test': Android kapalı testte (Play'de herkese açık değil) → siteler /android-test'e yönlenir.
      // 'live': Play'de yayında → Google Play düğmesi gösterilir, /indir Android'i Play'e gönderir.
      androidStatus: z.enum(['test', 'live']).default(DEFAULT_STORES.androidStatus),
      playStoreUrl: storeUrl.default(DEFAULT_STORES.playStoreUrl),
      androidTestUrl: storeUrl.default(DEFAULT_STORES.androidTestUrl),
    })
    .default(DEFAULT_STORES),
});

export type SiteContent = z.infer<typeof siteContentSchema>;

const defaultContent: SiteContent = {
  hero: { intro: 'Elektrikli yolculuklar için E-Route', line1: 'Enerjini bul.', line2: 'Yoluna', line3: 'devam et.', description: 'Yakınındaki şarj noktasından yol üstündeki bir sonraki durağa. İstasyonları keşfet, seçeneklerini karşılaştır, rotanı oluştur.', primaryCta: 'Yolculuğu keşfet', secondaryCta: 'Bize ulaş', platforms: 'iOS ve Android için geliştirildi' },
  journey: { title: 'Bir yolculuk. Her adımda yanında.', hint: 'Kaydır, keşfet', captureNote: 'Gerçek uygulama ekranları. İstasyon bilgileri zamana ve konuma göre değişebilir.' },
  features: { line1: 'Her araç farklı.', line2: 'Senin tercihin belirleyici.', description: 'Şarj noktalarını kendi ihtiyacına göre daralt. Yolculuğuna uyan durağı kendin seç.', items: [ { title: 'Aracını tanıyan filtreler', body: 'Aracını katalogdan seç veya bilgilerini kendin gir. Soket uyumuna göre istasyonları filtrele.' }, { title: 'Aradığın güç, seçtiğin şarj', body: 'Şarj türünü ve minimum gücü belirle. İstasyon listesini tercihlerine göre daralt.' }, { title: 'Yol tarifi seninle', body: 'Uygulamada rotanı oluştur. İstersen istasyona yol tarifini telefonundaki harita uygulamasında aç.' } ] },
  faq: { line1: 'Yola çıkmadan', line2: 'aklındakiler.', intro: 'Ne sunduğumuzu bil. Sonra yoluna bak.', items: [ { title: 'Hesap açmadan keşfedebilir miyim?', body: 'Evet. Misafir olarak devam ederek haritayı açabilir, istasyonları arayabilir ve ayrıntılarını inceleyebilirsin.' }, { title: 'Her istasyonun canlı müsaitliğini görebilir miyim?', body: 'Canlı müsaitlik yalnızca veri sağlayıcısının desteklediği istasyonlarda gösterilir. Her istasyon için bu bilgi bulunmayabilir; mevcut bilgi de zamanla değişebilir.' }, { title: 'Şarjı E-Route üzerinden başlatabilir miyim?', body: 'E-Route, istasyon keşfi ve rota planlama uygulamasıdır. Şarj başlatma ve ödeme işlemlerini ilgili şarj operatörünün hizmeti üzerinden yaparsın.' }, { title: 'Rotadaki şarj durağını nasıl seçerim?', body: 'Rota üzerindeki istasyonları rota sırasına, sapmaya veya güce göre sıralayabilir ve seçtiğin istasyonu durak olarak ekleyebilirsin. Sapma ve yolculuk süreleri tahminidir.' }, { title: 'Hangi harita uygulamalarına geçebilirim?', body: 'iOS’ta Apple Haritalar veya Google Haritalar ile istasyona yol tarifi açabilirsin. Android’de Google Haritalar ve cihazındaki diğer uyumlu harita uygulamaları için seçenekler bulunur.' }, { title: 'Uygulamayı nereden indirebilirim?', body: 'iPhone için App Store’dan ücretsiz indirebilirsin. Android sürümü Google Play’de kapalı testte; Android test sayfasından teste katılabilirsin. eroute.tr/indir bağlantısı seni telefonuna uygun mağazaya götürür.' }, { title: 'Hesabımı ve verilerimi nasıl silerim?', body: 'Uygulamada Profil → Hesap Ayarları → Hesabı sil adımıyla hesabını ve verilerini kalıcı olarak silebilirsin. Ayrıntılar ve e-postayla silme talebi için eroute.tr/hesap-silme sayfasına bak.' } ] },
  contact: { badge: 'Bir sonraki adım', title: 'Yolumuz burada kesişsin.', description: 'E-Route hakkında bilgi almak, erişim seçeneklerini öğrenmek veya bir fikrini paylaşmak için bize yaz.', accessTitle: 'Uygulamayı merak mı ettin?', accessText: 'Erişim talebini ekibe ilet.', feedbackTitle: 'Bir önerin mi var?', feedbackText: 'İstasyon veya rota bildirimleriniz için:', email: 'eroute.dev@gmail.com', privacyTitle: 'Tercihin sende', privacyText: 'Verilerinin nasıl işlendiğini gizlilik metninden inceleyebilirsin.' },
  footer: { tagline: 'Enerjini bul, yoluna devam et.', email: 'eroute.dev@gmail.com' },
  media: { logo: '/assets/icon.png', heroFront: '/assets/product/map.png', heroBack: '/assets/product/station.png', journeyMap: '/assets/product/map.png', journeyStation: '/assets/product/station.png', journeyRoute: '/assets/product/route.png', featureFilters: '/assets/product/filters.png' },
  stores: DEFAULT_STORES,
};

const contentPath = () => process.env.CONTENT_STORE_PATH || path.join(process.cwd(), 'data', 'site-content.json');

export async function getSiteContent(): Promise<SiteContent> {
  try { return siteContentSchema.parse(JSON.parse(await fs.readFile(contentPath(), 'utf8'))); }
  catch { return defaultContent; }
}

export async function saveSiteContent(value: unknown): Promise<SiteContent> {
  const content = siteContentSchema.parse(value);
  const file = contentPath();
  await fs.mkdir(path.dirname(file), { recursive: true });
  const staging = `${file}.tmp`;
  await fs.writeFile(staging, JSON.stringify(content, null, 2) + '\n', { mode: 0o600 });
  await fs.rename(staging, file);
  return content;
}
