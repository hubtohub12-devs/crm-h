/**
 * Animated HTH Solutions mark for loading screens: the gold orbit draws
 * itself, the letters rise, and a gold dot keeps travelling the orbit.
 * SVG + CSS only (classes in globals.css), so it costs no JavaScript.
 */
const LETTERS =
  'M0 0h9v16h12V0h9v40h-9V24H9v16H0z' + 'M34 0h28v9H52.5v31h-9V9H34z' + 'M66 0h9v16h12V0h9v40h-9V24H75v16h-9z';
const ORBIT = 'M10 33 C 18 8, 104 2, 118 20 C 124 34, 40 58, 10 33 Z';

export function HthLoader({ label }: { label?: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        <div aria-hidden="true" className="hth-glow absolute -inset-6 rounded-full bg-[radial-gradient(closest-side,rgb(200_149_46/0.35),transparent)]" />
        <svg viewBox="0 0 128 56" className="relative h-24 w-auto text-[#1B1F2A]" aria-hidden="true">
          <defs>
            <linearGradient id="hth-loader-gold" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#E3B556" />
              <stop offset="0.55" stopColor="#C8952E" />
              <stop offset="1" stopColor="#A26F17" />
            </linearGradient>
          </defs>
          <path d={ORBIT} pathLength={1} fill="none" stroke="url(#hth-loader-gold)" strokeWidth="4.5" strokeLinecap="round" className="hth-draw" />
          <g className="hth-rise" style={{ animationDelay: '250ms' }}>
            <path d={LETTERS} transform="translate(17 8) skewX(-12)" fill="currentColor" />
          </g>
          {/* Dot travelling the orbit. */}
          <circle r="4.4" fill="#C8952E" stroke="white" strokeWidth="1.6">
            <animateMotion dur="2.2s" repeatCount="indefinite" path={ORBIT} rotate="auto" />
          </circle>
        </svg>
      </div>
      <div className="hth-rise mt-5 flex items-center gap-3 text-[#1B1F2A]" style={{ animationDelay: '450ms' }} aria-hidden="true">
        <span className="font-heading text-[17px] font-extrabold tracking-tight">HTH</span>
        <span className="h-4 w-px bg-[#1B1F2A]/25" />
        <span className="text-[11px] font-semibold tracking-[0.32em] text-[#1B1F2A]/60">SOLUTIONS</span>
      </div>
      {label && <p className="hth-rise mt-6 text-sm text-gray-500" style={{ animationDelay: '600ms' }}>{label}</p>}
    </div>
  );
}
