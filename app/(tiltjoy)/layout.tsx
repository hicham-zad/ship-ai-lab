import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Inter } from 'next/font/google';
import './tiltjoy.css';
import { TJ_BASE, TJ_NAME, TJ_PUBLISHER } from '@/data/tiltjoy/config';

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--tj-display', display: 'swap', weight: ['600', '800'] });
const body = Inter({ subsets: ['latin'], variable: '--tj-body', display: 'swap' });

// Root layout for tiltjoy.shipailab.com (proxy.ts rewrites the subdomain to /tiltjoy/*). Own fonts and colours, no shipailab chrome.
export const metadata: Metadata = {
  metadataBase: new URL(TJ_BASE),
  applicationName: TJ_NAME,
  creator: TJ_PUBLISHER,
  publisher: TJ_PUBLISHER,
  icons: {
    icon: [
      { url: '/tiltjoy/logo-64.webp', type: 'image/webp', sizes: '64x64' },
      { url: '/tiltjoy/logo-192.webp', type: 'image/webp', sizes: '192x192' },
    ],
    apple: { url: '/tiltjoy/logo-180.png', sizes: '180x180' },
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
};

export const viewport: Viewport = { themeColor: '#FFF4E6' };

export default function TiltjoyRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable} tj`}>{children}</body>
    </html>
  );
}
