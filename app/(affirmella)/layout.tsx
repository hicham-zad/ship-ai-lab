import type { Metadata, Viewport } from 'next';
import { Outfit } from 'next/font/google';
import '../globals.css';
import '../guide-article.css';
import './affirmella.css';
import { AFF_BASE, AFF_NAME, AFF_PUBLISHER } from '@/data/affirmella/config';

const outfit = Outfit({ subsets: ['latin', 'latin-ext'], variable: '--font-aff', display: 'swap' });

// Root layout for affirmella.shipailab.com (proxy.ts rewrites the subdomain to /affirmella/*).
// Separate from app/[locale]/layout.tsx so the section has its own fonts, colours, icons and no shipailab chrome.
export const metadata: Metadata = {
  metadataBase: new URL(AFF_BASE),
  applicationName: AFF_NAME,
  creator: AFF_PUBLISHER,
  publisher: AFF_PUBLISHER,
  authors: [{ name: AFF_PUBLISHER, url: AFF_BASE }],
  icons: {
    icon: [
      { url: '/affirmella/logo-64.webp', type: 'image/webp', sizes: '64x64' },
      { url: '/affirmella/logo-192.webp', type: 'image/webp', sizes: '192x192' },
    ],
    apple: { url: '/affirmella/logo-180.png', sizes: '180x180' },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
};

export const viewport: Viewport = { themeColor: '#F8F3EF' };

export default function AffirmellaRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-KN7Z7K58');`,
          }}
        />
      </head>
      <body className={`${outfit.variable} aff-site`}>
        <noscript>
          <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-KN7Z7K58" height="0" width="0" style={{ display: 'none', visibility: 'hidden' }}></iframe>
        </noscript>
        {children}
      </body>
    </html>
  );
}
