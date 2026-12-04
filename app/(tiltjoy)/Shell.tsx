import Link from 'next/link';
import { TJ_EMAIL, TJ_NAME, TJ_PUBLISHER } from '@/data/tiltjoy/config';

export function TjShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="tj-wrap">
      <header className="tj-nav">
        <Link href="/" className="tj-brand" title={`${TJ_NAME} home`}>
          <img src="/tiltjoy/logo-192.webp" alt={`${TJ_NAME} app icon`} title={TJ_NAME} width={40} height={40} />
          {TJ_NAME}
        </Link>
        <nav>
          <Link href="/support" title="Help and contact">Support</Link>
          <Link href="/privacy-policy" title="Privacy policy">Privacy</Link>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="tj-foot">
        <span>© 2026 {TJ_PUBLISHER}</span>
        <span>
          <a href={`mailto:${TJ_EMAIL}`} title={`Email ${TJ_EMAIL}`}>{TJ_EMAIL}</a> · <Link href="/privacy-policy" title="Privacy policy">Privacy policy</Link> · <Link href="/terms-of-service" title="Terms of service">Terms</Link>
        </span>
      </footer>
    </div>
  );
}
