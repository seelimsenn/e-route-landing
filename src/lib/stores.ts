// Mağaza bağlantılarının saf mantığı (Next/React'e bağlı değil, testlerden doğrudan yüklenir).
// Bağlantıların kendisi admin panelinden düzenlenir: content.ts → stores.

export type StoreLinks = {
  appStoreUrl: string;
  androidStatus: 'test' | 'live';
  playStoreUrl: string;
  androidTestUrl: string;
};

export const APP_STORE_ID = '6810215748';
export const ANDROID_PACKAGE = 'com.eroutes.app';
export const IOS_BUNDLE_ID = 'com.eroutes.app';
export const APPLE_TEAM_ID = '2U56CW5JDG';

export type Platform = 'ios' | 'android' | 'other';

export function detectPlatform(userAgent: string | null | undefined): Platform {
  const ua = (userAgent || '').toLowerCase();
  if (ua.includes('android')) return 'android';
  // iPadOS 13+ masaüstü Safari gibi görünür ("Macintosh"); dokunmatik ayrımı sunucuda yapılamaz,
  // bu yüzden yalnız açık iPhone/iPad/iPod imzaları iOS sayılır.
  if (/iphone|ipad|ipod/.test(ua)) return 'ios';
  return 'other';
}

/** /indir için hedef: iOS → App Store, Android → Play (yayındaysa) ya da test sayfası, diğer → ana sayfadaki indirme bölümü. */
export function resolveDownloadTarget(userAgent: string | null | undefined, stores: StoreLinks): string {
  const platform = detectPlatform(userAgent);
  if (platform === 'ios') return stores.appStoreUrl;
  if (platform === 'android') return stores.androidStatus === 'live' ? stores.playStoreUrl : '/android-test';
  return '/#indir';
}
