'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Orange tile with a stroked R (same drawing as public/brand/ramix-mark.svg). */
export function LogoMark({ size = 42 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="mi-logo__mark">
      <rect width="64" height="64" rx="12" fill="#f4811f" />
      <path d="M21 47V17h13a9 9 0 0 1 0 18H21M34 35l10 12" fill="none" stroke="#15181d" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Ramix IPTV logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="Ramix IPTV — home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">Ramix</span>
        <span className="mi-logo__sub">IPTV</span>
      </span>
    </Link>
  );
}
