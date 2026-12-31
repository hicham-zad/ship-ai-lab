import Link from 'next/link';
import { MP_EMAIL, MP_NAME, MP_PUBLISHER } from '@/data/menopause/config';

export function MpShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="mp-nav-bar">
        <div className="mp-wrap">
          <header className="mp-nav">
            <Link href="/" className="mp-brand" title={`${MP_NAME} home`}>
              <img src="/menopause/logo-192.png" alt={`${MP_NAME} app icon`} title={MP_NAME} width={34} height={34} />
              {MP_NAME}
            </Link>
            <nav>
              <Link href="/#features" title="What the app does">Features</Link>
              <Link href="/#faq" title="Frequently asked questions">FAQ</Link>
              <Link href="/support" title="Help and contact">Support</Link>
              <Link href="/privacy-policy" title="Privacy policy">Privacy</Link>
            </nav>
          </header>
        </div>
      </div>
      <div className="mp-wrap">
        <main>{children}</main>
        <footer className="mp-foot">
          <span>© 2026 {MP_PUBLISHER}</span>
          <span>
            <a href={`mailto:${MP_EMAIL}`} title={`Email ${MP_EMAIL}`}>{MP_EMAIL}</a> · <Link href="/privacy-policy" title="Privacy policy">Privacy policy</Link> · <Link href="/terms-of-service" title="Terms of service">Terms</Link>
          </span>
        </footer>
      </div>
    </>
  );
}
