import type { Metadata, Viewport } from 'next';
import { Manrope, Overpass, Overpass_Mono } from 'next/font/google';
import './globals.css';
import './landing.css';
import { APP_STORE_ID } from '@/lib/stores';

const manrope = Manrope({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-manrope',
});

// Otoyol tabelası dili: Overpass, Highway Gothic tabela yazısından türeyen açık kaynak aile.
// Başlık ve gövde Overpass, LED rakamlar Overpass Mono.
const display = Overpass({ weight: ['400', '500', '600', '700', '800', '900'], subsets: ['latin', 'latin-ext'], display: 'swap', variable: '--font-display' });
const cond = Overpass_Mono({ weight: ['500', '600'], subsets: ['latin', 'latin-ext'], display: 'swap', variable: '--font-cond' });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://eroute.tr';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'e-route | Enerjini Bul, Yoluna Devam Et',
    template: '%s | e-route',
  },
  description:
    'E-Route ile şarj istasyonlarını keşfet, soket ve güç seçeneklerini incele, rota üzerindeki istasyonları durak olarak ekle. iOS ve Android için geliştirildi.',
  keywords: [
    'e-route',
    'elektrikli araç',
    'şarj istasyonu',
    'şarj haritası',
    'rota planlama',
    'ev charging turkey',
    'togg t10x şarj',
    'tesla model y şarj',
    'dc hızlı şarj',
    'hpc şarj',
    'zes',
    'trugo',
    'eşarj',
    'otopriz',
  ],
  authors: [{ name: 'e-route Ekibi', url: siteUrl }],
  creator: 'e-route',
  publisher: 'e-route',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'e-route | Enerjini Bul, Yoluna Devam Et',
    description:
      'Şarj istasyonlarını keşfet, seçeneklerini karşılaştır ve yolculuğunun şarj duraklarını planla.',
    url: siteUrl,
    siteName: 'e-route',
    locale: 'tr_TR',
    type: 'website',
    images: [
      {
        url: '/assets/og-image.png',
        width: 1024,
        height: 500,
        alt: 'E-Route — Enerjini bul, yoluna devam et.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'e-route | Enerjini Bul, Yoluna Devam Et',
    description:
      'Şarj istasyonlarını keşfet. Rotanı ve şarj duraklarını planla.',
    images: ['/assets/og-image.png'],
  },
  icons: {
    icon: [
      { url: '/assets/favicon.png', sizes: '196x196', type: 'image/png' },
      { url: '/assets/icon.png', sizes: '1024x1024', type: 'image/png' },
    ],
    apple: [{ url: '/assets/icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/manifest.json',
  // iOS Safari'de sayfanın üstünde "App Store'da aç" bandı (Smart App Banner).
  itunes: { appId: APP_STORE_ID },
};

export const viewport: Viewport = {
  themeColor: '#105B3A',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={`${manrope.variable} ${display.variable} ${cond.variable}`}>
      <body className="font-sans antialiased min-h-screen flex flex-col bg-paper text-ink selection:bg-brand-soft selection:text-brand-dark">
        {children}
      </body>
    </html>
  );
}
