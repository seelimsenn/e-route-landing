# E-Route — ürün odaklı landing page

## Tasarım

- Mürekkep `#0D2233`, derin deniz `#092832`, sis `#F2F6F5`, beyaz `#FFFFFF`, uygulama yeşili `#2E9E73`, DC turuncusu `#E4570D`.
- Manrope: büyük, sıkı aralıklı başlıklar ve okunaklı gövde. Uygulamanın sakin harita dilini web'e taşıyan yuvarlak konturlar.
- Açılış: solda mevcut marka sloganı, sağda gerçek uygulama ekranları. Altta üç işlev; rastgele kullanıcı/istasyon sayaçları yok.
- Ana deneyim: kaydırmaya bağlı sabit ürün sahnesinde keşfet → istasyonu incele → rota oluştur sırası. Ekranlar aynı telefon içinde çapraz geçer; dekoratif yol çizgisi kaydırmayla ilerler.
- Ardından araç uyumu, veri sınırlarını açıklayan SSS, mevcut korumalı iletişim formu ve yasal bağlantılar.
- Mobilde okunabilir ekran boyutu ve kısa metin. Azaltılmış hareket tercihinde sabitleme/ölçekleme olmadan tüm adımları göster.

## Brief kontrolü

Genel bir SaaS kart ızgarası yerine istasyon bulma akışını öne çıkar. Sahte canlı demo ve rakipler hakkında genellemeler kullanma. Dekoratif yol çizgisi coğrafi veri olarak sunulmaz. Müsaitlik tüm istasyonlarda mevcutmuş gibi anlatılmaz. Mağaza bağlantısı doğrulanmadığından indirme düğmesi yerine iletişim ve ürün inceleme bağlantıları sunulur.

## Araştırma

- Apple AirPods ürün sunumu: https://www.apple.com/airpods-pro/ — ürünün kendisini büyük ölçekte gösteren, kısa metinli bölüm kurgusu.
- GSAP ScrollTrigger: https://gsap.com/docs/v3/Plugins/ScrollTrigger/ — pin/scrub yaklaşımı.
- Motion useScroll: https://motion.dev/docs/react-use-scroll — aynı yaklaşımı mevcut Framer Motion bağımlılığıyla uygulama; ek animasyon bağımlılığı gerekmiyor.
- frontend-design skill: https://github.com/anthropics/skills/tree/main/skills/frontend-design — kişisel Codex skill dizinine kuruldu, proje bağımlılığı değil.

## İçerik kaynakları

Mobil uygulama: `../e-routes`, dal `selim/android-son-kontrol`.

- `src/screens/home/panels/HomePanel.tsx`: istasyon/yer arama, yakın istasyonlar, misafir erişimi.
- `src/store/stationFilters.ts`: şarj türü, güç ve soket uyumu filtreleri.
- `src/screens/home/panels/RouteStationsPanel.tsx`: rota sırası, sapma, güç sıralaması ve durak ekleme.
- `src/screens/VehicleFormScreen.tsx`: araç kataloğu ve düzenlenebilir teknik bilgiler.
- `src/hooks/useStationAvailability.ts`: yalnız availabilityId olan istasyonlarda müsaitlik; veri gelmeyebilir.
- `src/services/externalMaps.ts`: iOS'ta Apple/Google, Android'de Google/diğer harita seçenekleri.
- `docs/mirza-devir-notu-2026-10-07.md`: Android yayın doğrulaması henüz tamamlanmadı. Yayında olduğuna dair iddia yok.

Eski landing'deki sabit istasyon/model sayıları, sıfır sapma/zaman kaybı garantileri, OSRM yol eğimi ve batarya eğrisi kullandığını iddia eden temsili hesap makinesi yeni ana sayfadan çıkarılır.
