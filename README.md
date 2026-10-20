# eroute.tr — E-Route landing

Next.js 14 (App Router, `output: 'standalone'`), Docker ile yayınlanır.

## Deploy (sunucuda)

```bash
git pull
docker compose up -d --build
```

Site içeriği (`/admin` panelinden düzenlenen metinler, görseller, mağaza bağlantıları) `eroute_landing_data`
volume'unda (`/data/site-content.json`, `/data/uploads`) durur; yeniden kurulumda kaybolmaz.

Deploy sonrası kontrol: `/`, `/hesap-silme`, `/android-test`, `/indir`, `/sitemap.xml`,
`/.well-known/assetlinks.json`, `/.well-known/apple-app-site-association` 200 (ya da `/indir` için 302) dönmeli.

## Deploy GEREKTİRMEYEN işler (admin paneli → `/admin`)

- **Metinler ve görseller:** ana sayfa her istekte içerik dosyasından okunur; "Tüm değişiklikleri kaydet" anında yayında.
- **Mağaza bağlantıları:** "Mağaza bağlantıları" bölümü.
  - Android Play'de herkese açılınca **Android durumu → Yayında** seçip kaydet. Ana sayfa, `/indir` ve
    `/android-test` kendiliğinden Google Play'e döner.
  - App Store / Google Play / kapalı test bağlantıları değişirse buradan güncellenir (yalnız `https://`).

## Kalıcı adresler

| Adres | Ne işe yarar |
|---|---|
| `/indir` | QR kod, sosyal medya, afiş için tek bağlantı. iPhone → App Store, Android → Play (yayındaysa) ya da `/android-test`, masaüstü → ana sayfadaki indirme bölümü |
| `/android-test` | Android kapalı test başvurusu (form `/api/contact`'a `android_test` türüyle gelir) ve katılım adımları |
| `/hesap-silme` | Google Play Veri güvenliği formundaki hesap silme adresi. **Kaldırılmamalı** |
| `/gizlilik-sozlesmesi`, `/kvkk`, `/kullanim-kosullari`, `/destek` | Uygulama ve mağaza kayıtlarında bağlantısı olan yasal sayfalar. Adresleri değişmemeli |
| `/istasyon/<id>` | İleride uygulamadan paylaşılacak istasyon bağlantılarının web yedeği (uygulama yüklü değilse görünür) |

## `.well-known`

- `assetlinks.json` — Android App Links. Parmak izi Play Console → Uygulama imzalama → "Digital Asset Links JSON"
  (Play imza anahtarı). İmza anahtarı değişirse güncellenmeli.
- `apple-app-site-association` (`src/app/.well-known/.../route.ts`) — iOS Universal Links, Team ID `2U56CW5JDG`,
  yalnız `/istasyon/*`. Uygulama tarafı (`associatedDomains: ['applinks:eroute.tr']`, Android `intentFilters`
  + `autoVerify`) eklenene kadar etkisizdir.
- `security.txt` — güvenlik bildirimi iletişimi; `Expires` tarihi (2027-10-20) geçmeden yenilenmeli.

## Geliştirme

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # node --test tests/*.cjs
npm run typecheck
npm run build
```

Ortam değişkenleri: `docker-compose.yml` (Turnstile, Resend, admin oturum anahtarı).
