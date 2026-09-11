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
    default: 'e-route | Enerjini Bul, Yoluna Devam Et',
    template: '%s | e-route',
  },
  description:
    'Türkiye genelinde tüm elektrikli araç şarj istasyonları tek haritada. Aracınıza özel menzil hesaplama ve akıllı rota planlama mobil uygulaması. Enerjini bul, yoluna devam et!',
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
      'Türkiye genelinde tüm şarj ağları tek haritada. Aracınıza özel menzil ve şarj hesaplayan akıllı rota planlayıcı.',
    url: siteUrl,
    siteName: 'e-route',
    locale: 'tr_TR',
    type: 'website',
    images: [
      {
        url: '/assets/logo-with-slogan.png',
        width: 1200,
        height: 1200,
        alt: 'e-route - Enerjini Bul, Yoluna Devam Et',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'e-route | Enerjini Bul, Yoluna Devam Et',
    description:
      'Tüm şarj istasyonları tek haritada. Akıllı rota ve menzil asistanı.',
    images: ['/assets/logo-with-slogan.png'],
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
