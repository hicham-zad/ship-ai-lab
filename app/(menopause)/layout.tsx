import type { Metadata, Viewport } from 'next';
import { Fraunces, Inter } from 'next/font/google';
import './menopause.css';
import { MP_BASE, MP_NAME, MP_PUBLISHER } from '@/data/menopause/config';

const display = Fraunces({ subsets: ['latin'], variable: '--mp-display', display: 'swap' });
const body = Inter({ subsets: ['latin'], variable: '--mp-body', display: 'swap' });

// Root layout for menopause.shipailab.com (proxy.ts rewrites the subdomain to /menopause/*). Own fonts and colours, no shipailab chrome.
export const metadata: Metadata = {
  metadataBase: new URL(MP_BASE),
  applicationName: MP_NAME,
  creator: MP_PUBLISHER,
  publisher: MP_PUBLISHER,
  icons: {
    icon: [
      { url: '/menopause/logo-64.png', type: 'image/png', sizes: '64x64' },
      { url: '/menopause/logo-192.png', type: 'image/png', sizes: '192x192' },
    ],
    apple: { url: '/menopause/logo-180.png', sizes: '180x180' },
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
};

export const viewport: Viewport = { themeColor: '#F6F1EA' };

export default function MenopauseRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable} mp`}>{children}</body>
    </html>
  );
}
