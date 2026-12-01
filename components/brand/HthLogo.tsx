/**
 * HTH Solutions brand marks, drawn as vector shapes (no font dependency), so
 * they stay sharp at any size: the bold italic "HTH" letters with the gold
 * orbit from the company logo.
 */
import { useId } from 'react';
import { cn } from '@/lib/utils';

export const HTH_GOLD = '#C8952E';
export const HTH_CHARCOAL = '#1B1F2A';

/** The three letters as one path (96 × 40 box), slanted like the logo. */
const LETTERS =
  'M0 0h9v16h12V0h9v40h-9V24H9v16H0z' + // H
  'M34 0h28v9H52.5v31h-9V9H34z' + // T
  'M66 0h9v16h12V0h9v40h-9V24H75v16h-9z'; // H

function Orbit({ gid, behind }: { gid: string; behind?: boolean }) {
  // Back half sits behind the letters, front half crosses over them.
  return behind ? (
    <path d="M10 33 C 18 8, 104 2, 118 20" fill="none" stroke={`url(#${gid})`} strokeWidth="4.5" strokeLinecap="round" opacity="0.55" />
  ) : (
    <>
      <path d="M118 20 C 124 34, 40 58, 10 33" fill="none" stroke={`url(#${gid})`} strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="10" cy="33" r="4.2" fill={HTH_GOLD} stroke="white" strokeWidth="1.6" />
      <circle cx="118" cy="20" r="4.2" fill={HTH_GOLD} stroke="white" strokeWidth="1.6" />
    </>
  );
}

function Gradient({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#E3B556" />
        <stop offset="0.55" stopColor={HTH_GOLD} />
        <stop offset="1" stopColor="#A26F17" />
      </linearGradient>
    </defs>
  );
}

/** Letters + orbit. Letters use currentColor, so the glyph works on dark and light. */
export function HthGlyph({ className }: { className?: string }) {
  const gid = `hth-gold-${useId().replace(/:/g, '')}`;
  return (
    <svg viewBox="0 0 128 56" className={className} aria-hidden="true">
      <Gradient id={gid} />
      <Orbit gid={gid} behind />
      <path d={LETTERS} transform="translate(17 8) skewX(-12)" fill="currentColor" />
      <Orbit gid={gid} />
    </svg>
  );
}

/** App icon tile (sidebar, favicon, loading screen). */
export function HthMark({ className }: { className?: string }) {
  return (
    <span className={cn('grid shrink-0 place-items-center rounded-xl bg-[#1B1F2A] text-white ring-1 ring-white/10', className)}>
      <HthGlyph className="w-[78%]" />
    </span>
  );
}

/** Full logo: glyph | HTH SOLUTIONS. `tone` picks letters for dark or light backgrounds. */
export function HthWordmark({ tone = 'dark', className }: { tone?: 'dark' | 'light'; className?: string }) {
  const ink = tone === 'dark' ? 'text-[#1B1F2A]' : 'text-white';
  return (
    <span className={cn('inline-flex items-center gap-3', ink, className)} aria-label="HTH Solutions" role="img">
      <HthGlyph className="h-9 w-auto" />
      <span aria-hidden="true" className={cn('h-8 w-px', tone === 'dark' ? 'bg-[#1B1F2A]/25' : 'bg-white/30')} />
      <span aria-hidden="true" className="flex flex-col leading-none">
        <span className="font-heading text-[19px] font-extrabold tracking-tight">HTH</span>
        <span className={cn('mt-1 text-[9.5px] font-semibold tracking-[0.32em]', tone === 'dark' ? 'text-[#1B1F2A]/60' : 'text-white/70')}>SOLUTIONS</span>
      </span>
    </span>
  );
}

/** True when the workspace uses the HTH house brand (no partner logo). */
export function isHthBrand(logoUrl: string | null | undefined) {
  return Boolean(logoUrl?.startsWith('/brand/hth'));
}
