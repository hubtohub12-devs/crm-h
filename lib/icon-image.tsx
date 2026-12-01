import { ImageResponse } from 'next/og';
import { brandForRequest } from '@/lib/server-branding';

// public/brand/hth-mark.svg without its rounded tile (the icon draws its own background).
const HTH_GLYPH = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\"><defs><linearGradient id=\"g\" x1=\"0\" x2=\"1\" y1=\"0\" y2=\"0\"><stop offset=\"0\" stop-color=\"#E3B556\"/><stop offset=\"0.55\" stop-color=\"#C8952E\"/><stop offset=\"1\" stop-color=\"#A26F17\"/></linearGradient></defs><g transform=\"translate(0 36)\"><path d=\"M10 33 C 18 8, 104 2, 118 20\" fill=\"none\" stroke=\"url(#g)\" stroke-width=\"4.5\" stroke-linecap=\"round\" opacity=\"0.55\"/><path d=\"M0 0h9v16h12V0h9v40h-9V24H9v16H0zM34 0h28v9H52.5v31h-9V9H34zM66 0h9v16h12V0h9v40h-9V24H75v16h-9z\" transform=\"translate(17 8) skewX(-12)\" fill=\"#ffffff\"/><path d=\"M118 20 C 124 34, 40 58, 10 33\" fill=\"none\" stroke=\"url(#g)\" stroke-width=\"4.5\" stroke-linecap=\"round\"/><circle cx=\"10\" cy=\"33\" r=\"4.2\" fill=\"#C8952E\" stroke=\"#ffffff\" stroke-width=\"1.6\"/><circle cx=\"118\" cy=\"20\" r=\"4.2\" fill=\"#C8952E\" stroke=\"#ffffff\" stroke-width=\"1.6\"/></g></svg>";
const HTH_SRC = `data:image/svg+xml;base64,${Buffer.from(HTH_GLYPH).toString('base64')}`;

/** App icon: brand color square with the logo initials. Badge: white glyph on transparent. */
export async function brandIcon(req: Request, size: number, variant: 'icon' | 'badge' = 'icon') {
  const b = await brandForRequest(req);
  const maskable = new URL(req.url).searchParams.has('maskable');
  if (variant === 'badge') {
    return new ImageResponse(
      (
        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', fontSize: size * 0.5, fontWeight: 800 }}>
          {b.logoText.slice(0, 1)}
        </div>
      ),
      { width: size, height: size },
    );
  }
  if (b.logoUrl?.startsWith('/brand/hth')) {
    return new ImageResponse(
      (
        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#1B1F2A', borderRadius: maskable ? 0 : size * 0.22 }}>
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img src={HTH_SRC} width={size * (maskable ? 0.78 : 1)} height={size * (maskable ? 0.78 : 1)} />
        </div>
      ),
      { width: size, height: size, headers: { 'cache-control': 'public, max-age=3600' } },
    );
  }
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: b.primary,
          color: b.onPrimary,
          fontSize: size * (maskable ? 0.32 : 0.42),
          fontWeight: 800,
          borderRadius: maskable ? 0 : size * 0.22,
          letterSpacing: -size * 0.01,
        }}
      >
        {b.logoText}
      </div>
    ),
    { width: size, height: size, headers: { 'cache-control': 'public, max-age=3600' } },
  );
}
