import Link from 'next/link';
import type { Metadata, Viewport } from 'next';
import { Nunito_Sans } from 'next/font/google';
import '../globals.css';
import '../guide-article.css';
import './nurseprep.css';
import { NP_BASE, NP_EMAIL, NP_NAME, NP_PUBLISHER } from '@/data/nurseprep/config';

const font = Nunito_Sans({ subsets: ['latin', 'latin-ext'], variable: '--font-np', display: 'swap' });

// Root layout for nurseprep.shipailab.com (proxy.ts rewrites the subdomain to /nurseprep/*). No shipailab chrome, no trackers.
export const metadata: Metadata = {
  metadataBase: new URL(NP_BASE),
  applicationName: NP_NAME,
  creator: NP_PUBLISHER,
  publisher: NP_PUBLISHER,
  authors: [{ name: NP_PUBLISHER, url: NP_BASE }],
  icons: {
    icon: [{ url: '/nurseprep/logo-64.webp', type: 'image/webp', sizes: '64x64' }, { url: '/nurseprep/logo-192.webp', type: 'image/webp', sizes: '192x192' }],
    apple: { url: '/nurseprep/logo-180.png', sizes: '180x180' },
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
};
export const viewport: Viewport = { themeColor: '#ECE3D5' };

export default function NursePrepRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${font.variable} np-site`}>
        <div className="np-wrap">
          <nav className="np-nav" aria-label="Main">
            <Link className="np-brand" href="/" title={`${NP_NAME} home`}><img src="/nurseprep/logo-64.webp" width={36} height={36} alt="SNLE Prep logo" title="SNLE Prep" />{NP_NAME}</Link>
            <Link href="/snle-exam" title="SNLE exam">SNLE exam</Link>
            <Link href="/support" title="Support">Support</Link>
          </nav>
          {children}
          <footer className="np-foot">
            <span>© 2026 {NP_PUBLISHER}. {NP_NAME} is an independent study app, not affiliated with SCFHS or Prometric.</span>
            <Link href="/snle-exam" title="SNLE exam guide">SNLE exam guide</Link>
            <Link href="/saudi-prometric-exam-for-nurses" title="Saudi Prometric exam for nurses">Saudi Prometric exam for nurses</Link>
            <Link href="/ar/snle-exam" lang="ar" hrefLang="ar" title="اختبار الهيئة للتمريض بالعربية">العربية</Link>
            <Link href="/privacy-policy" title="Privacy">Privacy</Link>
            <Link href="/terms-of-service" title="Terms">Terms</Link>
            <Link href="/disclaimer" title="Disclaimer">Disclaimer</Link>
            <Link href="/support" title="Support">Support</Link>
            <a href={`mailto:${NP_EMAIL}`} title={`Email ${NP_EMAIL}`}>{NP_EMAIL}</a>
          </footer>
        </div>
      </body>
    </html>
  );
}
