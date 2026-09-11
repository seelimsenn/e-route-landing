import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://e-route.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'E-Route | Elektrikli Araç Şarj İstasyonları ve Akıllı Rota Planlama',
    template: '%s | E-Route',
  },
  description:
    "Türkiye'nin 81 ilindeki tüm şarj istasyonlarını (ZES, Trugo, Eşarj, Voltrun, Sharz.net) anlık olarak haritada görün. Aracınızın bataryasına göre en verimli rotayı planlayın.",
  keywords: [
    'elektrikli araç',
    'şarj istasyonu',
    'şarj haritası',
    'rota planlama',
    'ev charging turkey',
    'togg t10x şarj',
    'tesla model y şarj',
    'dc hızlı şarj',
    'zes',
    'trugo',
    'eşarj',
    'e-route',
  ],
  authors: [{ name: 'E-Route Ekibi', url: siteUrl }],
  creator: 'E-Route',
  publisher: 'E-Route',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'E-Route | Elektrikli Araç Şarj İstasyonları ve Akıllı Rota Planlama',
    description:
      "Tüm şarj istasyonları tek haritada. Aracınıza özel menzil hesaplama ve canlı müsaitlik takibiyle yola güvenle çıkın.",
    url: siteUrl,
    siteName: 'E-Route',
    locale: 'tr_TR',
    type: 'website',
    images: [
      {
        url: '/assets/splash-icon.png',
        width: 1200,
        height: 1200,
        alt: 'E-Route Elektrikli Araç Şarj İstasyonları & Rota Planlayıcı',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'E-Route | Elektrikli Araç Şarj ve Akıllı Rota Planlama',
    description:
      "Türkiye genelinde tüm şarj istasyonları ve akıllı rota planlama mobil uygulaması.",
    images: ['/assets/splash-icon.png'],
  },
  icons: {
    icon: [
      { url: '/assets/favicon.png', sizes: '196x196', type: 'image/png' },
      { url: '/assets/icon.png', sizes: '1024x1024', type: 'image/png' },
    ],
    apple: [
      { url: '/assets/icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  themeColor: '#0D2233',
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
    <html lang="tr" className={inter.variable}>
      <body className="font-sans antialiased min-h-screen flex flex-col bg-paper text-ink selection:bg-brand-soft selection:text-brand-dark">
        {children}
      </body>
    </html>
  );
}
