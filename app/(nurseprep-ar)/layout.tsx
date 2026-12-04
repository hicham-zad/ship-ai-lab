import Link from 'next/link';
import type { Metadata, Viewport } from 'next';
import { Nunito_Sans } from 'next/font/google';
import '../globals.css';
import '../guide-article.css';
import '../(nurseprep)/nurseprep.css';
import './nurseprep-ar.css';
import { NP_AR_GUIDES, NP_BASE, NP_EMAIL, NP_NAME, NP_PUBLISHER } from '@/data/nurseprep/config';

const font = Nunito_Sans({ subsets: ['latin', 'latin-ext'], variable: '--font-np', display: 'swap' });

// Root layout for the Arabic guides on nurseprep.shipailab.com/ar/* (proxy.ts rewrites the subdomain to /nurseprep/*).
// Separate root layout so <html> carries lang="ar" dir="rtl". Arabic text uses the system Arabic font (no download).
export const metadata: Metadata = {
  metadataBase: new URL(NP_BASE),
  applicationName: NP_NAME,
  creator: NP_PUBLISHER,
  publisher: NP_PUBLISHER,
  icons: {
    icon: [{ url: '/nurseprep/logo-64.webp', type: 'image/webp', sizes: '64x64' }, { url: '/nurseprep/logo-192.webp', type: 'image/webp', sizes: '192x192' }],
    apple: { url: '/nurseprep/logo-180.png', sizes: '180x180' },
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
};
export const viewport: Viewport = { themeColor: '#ECE3D5' };

export default function NursePrepArabicLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${font.variable} np-site np-ar`}>
        <div className="np-wrap">
          <nav className="np-nav" aria-label="القائمة الرئيسية">
            <Link className="np-brand" href="/" title={`${NP_NAME} home`}>
              <img src="/nurseprep/logo-64.webp" width={36} height={36} alt="شعار SNLE Prep" title="SNLE Prep" />
              {NP_NAME}
            </Link>
            <Link href="/ar/snle-exam" title="اختبار الهيئة للتمريض">
              اختبار الهيئة
            </Link>
            <Link href="/ar/snle-sample-questions" title="نماذج أسئلة">
              نماذج أسئلة
            </Link>
            <Link href="/ar/saudi-prometric-exam-for-nurses" title="الحجز والنتائج">
              الحجز والنتائج
            </Link>
          </nav>
          {children}
          <footer className="np-foot">
            <span>
              © 2026 {NP_PUBLISHER}. {NP_NAME} تطبيق دراسي مستقل، غير تابع للهيئة السعودية للتخصصات الصحية ولا لبرومترك.
            </span>
            {NP_AR_GUIDES.map((g) => (
              <Link key={g.path} href={g.path} title={g.title}>
                {g.title}
              </Link>
            ))}
            <Link href="/" lang="en" hrefLang="en" title="SNLE Prep (English)">
              English
            </Link>
            <Link href="/privacy-policy" title="سياسة الخصوصية">
              الخصوصية
            </Link>
            <Link href="/support" title="الدعم">
              الدعم
            </Link>
            <a href={`mailto:${NP_EMAIL}`} title={`Email ${NP_EMAIL}`} dir="ltr">
              {NP_EMAIL}
            </a>
          </footer>
        </div>
      </body>
    </html>
  );
}
