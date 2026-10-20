const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');

const root = path.join(__dirname, '..');

function load(file, env = {}) {
  const source = fs.readFileSync(path.join(root, file), 'utf8');
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const context = { exports: {}, require, process: { env, cwd: () => root }, console, URL };
  vm.runInNewContext(outputText, context);
  return context.exports;
}

test('eski site-content.json (stores alanı yok) bozulmadan okunur, admin düzenlemeleri korunur', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'eroute-content-'));
  const file = path.join(dir, 'site-content.json');
  const fresh = load('src/lib/content.ts', { CONTENT_STORE_PATH: path.join(dir, 'yok.json') });
  const defaults = await fresh.getSiteContent();
  const legacy = JSON.parse(JSON.stringify(defaults));
  delete legacy.stores;
  legacy.hero.intro = 'Admin panelinde değiştirilmiş metin';
  fs.writeFileSync(file, JSON.stringify(legacy));

  const { getSiteContent, DEFAULT_STORES } = load('src/lib/content.ts', { CONTENT_STORE_PATH: file });
  const content = await getSiteContent();
  assert.equal(content.hero.intro, 'Admin panelinde değiştirilmiş metin');
  assert.deepEqual({ ...content.stores }, { ...DEFAULT_STORES });
});

test('mağaza bağlantıları yalnızca https kabul eder', () => {
  const { siteContentSchema, DEFAULT_STORES } = load('src/lib/content.ts', { CONTENT_STORE_PATH: '/yok' });
  const bad = siteContentSchema.shape.stores.safeParse({ ...DEFAULT_STORES, appStoreUrl: 'javascript:alert(1)' });
  assert.equal(bad.success, false);
  const http = siteContentSchema.shape.stores.safeParse({ ...DEFAULT_STORES, playStoreUrl: 'http://example.com' });
  assert.equal(http.success, false);
});

test('/indir telefona göre doğru hedefi seçer', () => {
  const { resolveDownloadTarget } = load('src/lib/stores.ts');
  const stores = {
    appStoreUrl: 'https://apps.apple.com/tr/app/e-route/id6810215748',
    androidStatus: 'test',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.eroutes.app',
    androidTestUrl: 'https://play.google.com/apps/testing/com.eroutes.app',
  };
  const iphone = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15';
  const android = 'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 Chrome/130 Mobile';
  const mac = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 15_0) AppleWebKit/605.1.15 Safari/605.1.15';
  assert.equal(resolveDownloadTarget(iphone, stores), stores.appStoreUrl);
  assert.equal(resolveDownloadTarget(android, stores), '/android-test');
  assert.equal(resolveDownloadTarget(android, { ...stores, androidStatus: 'live' }), stores.playStoreUrl);
  assert.equal(resolveDownloadTarget(mac, stores), '/#indir');
  assert.equal(resolveDownloadTarget(null, stores), '/#indir');
});

test('iletişim e-postası form girdisini HTML olarak gömmez', () => {
  const { buildContactEmail } = load('src/lib/email.ts', {});
  const { subject, html } = buildContactEmail({
    fullName: 'Kötü <script>alert(1)</script>\r\nBcc: x@y.z',
    email: 'a@b.co',
    message: '<a href="https://sahte.example">Şifreni yenile</a>',
    interestType: 'android_test',
    deviceModel: '<img src=x onerror=alert(1)>',
  });
  assert.ok(!html.includes('<script>'));
  assert.ok(!html.includes('<a href="https://sahte.example">'));
  assert.ok(!html.includes('<img src=x'));
  assert.ok(html.includes('&lt;script&gt;'));
  assert.ok(html.includes('Android kapalı test'));
  assert.ok(!/[\r\n]/.test(subject));
});

test('her herkese açık sayfa site haritasında', () => {
  const sitemap = load('src/app/sitemap.ts', { NEXT_PUBLIC_SITE_URL: 'https://eroute.tr' }).default();
  const urls = new Set(sitemap.map((entry) => entry.url));
  const appDir = path.join(root, 'src/app');
  const gizli = new Set(['admin', 'api', 'indir', 'istasyon', '.well-known']);
  for (const name of fs.readdirSync(appDir)) {
    if (gizli.has(name) || !fs.existsSync(path.join(appDir, name, 'page.tsx'))) continue;
    assert.ok(urls.has(`https://eroute.tr/${name}`), `${name} sitemap'te yok`);
  }
});
