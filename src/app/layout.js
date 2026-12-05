import './globals.css';
import { SITE_CONFIG } from '../lib/site-config';

export const viewport = {
  themeColor: SITE_CONFIG.themeColor || '#d4af37', // Gold accent fallback
};

export const metadata = {
  metadataBase: new URL(SITE_CONFIG.url || 'https://stats.chillvibez.net'),
  title: {
    default: SITE_CONFIG.metaTitle,
    template: `%s | ${SITE_CONFIG.name || 'Chill Vibez Stats'}`,
  },
  description: SITE_CONFIG.metaDescription,
  keywords: SITE_CONFIG.keywords || [
    'Battlefield 2 Stats',
    'BF2 Leaderboard',
    'Chill Vibez Stats',
    'BF2Hub Stats',
    'BF2 Live Servers',
  ],
  openGraph: {
    title: SITE_CONFIG.metaTitle,
    description: SITE_CONFIG.metaDescription,
    url: SITE_CONFIG.url || 'https://stats.chillvibez.net',
    siteName: SITE_CONFIG.name || 'Chill Vibez Stats',
    images: [
      {
        url: SITE_CONFIG.ogImage || '/og-stats.png',
        width: 1200,
        height: 630,
        alt: SITE_CONFIG.metaTitle,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_CONFIG.metaTitle,
    description: SITE_CONFIG.metaDescription,
    images: [SITE_CONFIG.ogImage || '/og-stats.png'],
  },
  icons: {
    icon: [
      { url: '/icon.png?v=4', type: 'image/png', sizes: '64x64' },
      { url: '/icon.svg?v=4', type: 'image/svg+xml' },
    ],
    shortcut: '/icon.png?v=4',
    apple: '/icon.png?v=4',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-100 antialiased">{children}</body>
    </html>
  );
}
