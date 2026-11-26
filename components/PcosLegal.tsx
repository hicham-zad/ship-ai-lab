import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { pcosStyles } from '@/app/[locale]/pcos/pcos-styles';

export { BottomLinks, Section, Toc } from '@/components/NerraLegal';

export const PCOS_NAME = 'PCOS & Endo Tracker';
export const PCOS_EMAIL = 'contact@shipailab.com';
export const PCOS_UPDATED = 'October 6, 2026';

interface ShellProps {
  badge: string;
  title: string;
  subtitle: string;
  children: ReactNode;
  wide?: boolean;
}

/** Shared frame for the PCOS & Endo Tracker pages: nav, hero, body, footer. */
export function PcosShell({ badge, title, subtitle, children, wide }: ShellProps) {
  return (
    <>
      <style>{pcosStyles}</style>
      <div className="nr-page">
        <nav className="nr-nav">
          <Link href="/pcos" className="nr-brand">
            <Image src="/pcos-app-icon.png" alt={PCOS_NAME} width={32} height={32} style={{ borderRadius: 9 }} />
            <span className="nr-wordmark">PCOS &amp; Endo</span>
          </Link>
          <div className="nr-nav-links">
            <Link href="/pcos/support" className="nr-nav-link">Support</Link>
            <Link href="/pcos/privacy-policy" className="nr-nav-link">Privacy</Link>
            <Link href="/pcos/terms-of-service" className="nr-nav-link">Terms</Link>
            <Link href="/pcos" className="nr-nav-link nr-keep">← App</Link>
          </div>
        </nav>

        <div className="nr-hero">
          <div className="nr-badge">{badge}</div>
          <h1 className="nr-hero-title">{title}</h1>
          <p className="nr-hero-sub">{subtitle}</p>
        </div>

        <div className={wide ? 'nr-body nr-body-wide' : 'nr-body'}>{children}</div>

        <footer className="nr-footer">
          <p className="pcx-foot-tools">
            <Link href="/pcos/do-i-have-pcos-quiz">PCOS quiz</Link> · <Link href="/pcos/endometriosis-quiz">Endometriosis quiz</Link> ·{' '}
            <Link href="/pcos/ferriman-gallwey-score">Ferriman-Gallwey score</Link> · <Link href="/pcos/homa-ir-calculator">HOMA-IR</Link> ·{' '}
            <Link href="/pcos/free-androgen-index-calculator">Free androgen index</Link> · <Link href="/pcos/lh-fsh-ratio-calculator">LH:FSH ratio</Link> ·{' '}
            <Link href="/pcos/late-period-check">Late period</Link> · <Link href="/pcos/pcos-pregnancy-test">Pregnancy test timing</Link> ·{' '}
            <Link href="/pcos/period-blood-clots">Period clots (PBAC)</Link> · <Link href="/pcos/period-every-2-weeks">Cycle check</Link> ·{' '}
            <Link href="/pcos/pcos-hair-loss">PCOS hair loss</Link> · <Link href="/pcos/pcos-facial-hair">PCOS facial hair</Link> ·{' '}
            <Link href="/pcos/getting-pregnant-with-pcos">Getting pregnant with PCOS</Link> · <Link href="/pcos/best-diet-for-pcos">Best diet for PCOS</Link> ·{' '}
            <Link href="/pcos/polycystic-ovaries-meaning">Polycystic ovaries</Link> · <Link href="/pcos/pcos-vs-endometriosis">PCOS vs endometriosis</Link> ·{' '}
            <Link href="/pcos/adenomyosis-vs-fibroids">Adenomyosis vs fibroids</Link> · <Link href="/pcos/pcos-new-name-pmos">PCOS new name (PMOS)</Link> ·{' '}
            <Link href="/pcos/best-pcos-apps">Best PCOS apps</Link>
          </p>
          <p>
            © {new Date().getFullYear()} Hicham Zaidi · Ship AI Solutions LLC ·{' '}
            <Link href="/pcos/privacy-policy">Privacy</Link> · <Link href="/pcos/terms-of-service">Terms</Link> ·{' '}
            <Link href="/pcos/support">Support</Link>
          </p>
        </footer>
      </div>
    </>
  );
}

/** Same nav and footer as PcosShell, without the hero, for pages that bring their own. */
export function PcosShellBare({ children }: { children: ReactNode }) {
  return (
    <div className="nr-page">
      <nav className="nr-nav">
        <Link href="/pcos" className="nr-brand">
          <Image src="/pcos-app-icon.png" alt={PCOS_NAME} width={32} height={32} style={{ borderRadius: 9 }} />
          <span className="nr-wordmark">PCOS &amp; Endo</span>
        </Link>
        <div className="nr-nav-links">
          <Link href="/pcos/support" className="nr-nav-link">Support</Link>
          <Link href="/pcos/privacy-policy" className="nr-nav-link">Privacy</Link>
          <Link href="/pcos/terms-of-service" className="nr-nav-link">Terms</Link>
          <Link href="/pcos" className="nr-nav-link nr-keep">← App</Link>
        </div>
      </nav>
      {children}
      <footer className="nr-footer">
        <p className="pcx-foot-tools">
          <Link href="/pcos/do-i-have-pcos-quiz">PCOS quiz</Link> · <Link href="/pcos/endometriosis-quiz">Endometriosis quiz</Link> ·{' '}
          <Link href="/pcos/ferriman-gallwey-score">Ferriman-Gallwey score</Link> · <Link href="/pcos/homa-ir-calculator">HOMA-IR</Link> ·{' '}
          <Link href="/pcos/free-androgen-index-calculator">Free androgen index</Link> · <Link href="/pcos/lh-fsh-ratio-calculator">LH:FSH ratio</Link> ·{' '}
          <Link href="/pcos/late-period-check">Late period</Link> · <Link href="/pcos/pcos-pregnancy-test">Pregnancy test timing</Link> ·{' '}
          <Link href="/pcos/period-blood-clots">Period clots (PBAC)</Link> · <Link href="/pcos/period-every-2-weeks">Cycle check</Link> ·{' '}
          <Link href="/pcos/pcos-hair-loss">PCOS hair loss</Link> · <Link href="/pcos/pcos-facial-hair">PCOS facial hair</Link> ·{' '}
          <Link href="/pcos/getting-pregnant-with-pcos">Getting pregnant with PCOS</Link> · <Link href="/pcos/best-diet-for-pcos">Best diet for PCOS</Link> ·{' '}
          <Link href="/pcos/polycystic-ovaries-meaning">Polycystic ovaries</Link> · <Link href="/pcos/pcos-vs-endometriosis">PCOS vs endometriosis</Link> ·{' '}
          <Link href="/pcos/adenomyosis-vs-fibroids">Adenomyosis vs fibroids</Link> · <Link href="/pcos/pcos-new-name-pmos">PCOS new name (PMOS)</Link> ·{' '}
          <Link href="/pcos/best-pcos-apps">Best PCOS apps</Link>
        </p>
        <p>
          © {new Date().getFullYear()} Hicham Zaidi · Ship AI Solutions LLC ·{' '}
          <Link href="/pcos/privacy-policy">Privacy</Link> · <Link href="/pcos/terms-of-service">Terms</Link> ·{' '}
          <Link href="/pcos/support">Support</Link>
        </p>
      </footer>
    </div>
  );
}

export function PcosContactCard() {
  return (
    <div className="nr-contact-card">
      <p><strong>Hicham Zaidi</strong> (Apple App Store) · <strong>Ship AI Solutions LLC</strong> (Google Play)</p>
      <p>Email: <a href={`mailto:${PCOS_EMAIL}`}>{PCOS_EMAIL}</a></p>
      <p>Website: <a href="https://shipailab.com/pcos">shipailab.com/pcos</a></p>
    </div>
  );
}
