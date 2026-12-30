import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const APEX = 'railmetro.com';

function normalizeSlug(side: string): string {
  // strip a single trailing "-metro-station" if present (variant normalization only)
  return side.replace(/-metro-station$/, '');
}

function canonicalPath(pathname: string): string | null {
  // returns canonical pathname if input differs, else null
  let p = pathname;
  // lowercase
  const lower = p.toLowerCase();
  // trailing slash (keep root)
  let t = lower;
  if (t.length > 1 && t.endsWith('/')) t = t.slice(0, -1);
  // route normalization
  const m = t.match(/^\/([a-z0-9-]+)\/(.+)$/);
  if (m) {
    const metro = m[1];
    const rest = m[2];
    const idx = rest.indexOf('-to-');
    if (idx !== -1) {
      const from = rest.slice(0, idx);
      const to = rest.slice(idx + 4);
      const cFrom = normalizeSlug(from);
      const cTo = normalizeSlug(to);
      const canonical = `/${metro}/${cFrom}-to-${cTo}`;
      if (canonical !== t) {
        t = canonical;
      }
    }
  }
  if (t !== pathname) return t;
  // also handle case where only casing/slash changed
  if (lower !== pathname || (pathname.length > 1 && pathname.endsWith('/'))) return t;
  return null;
}

export function middleware(req: NextRequest) {
  const url = req.nextUrl;
  const host = (req.headers.get('host') || '').toLowerCase();
  const isLocal = host.includes('localhost');
  const proto = req.headers.get('x-forwarded-proto') || url.protocol.replace(':', '');

  let redirect = false;
  // host normalization
  if (!isLocal && (host !== APEX || host.startsWith('www.'))) redirect = true;
  // scheme normalization
  if (!isLocal && proto !== 'https') redirect = true;

  // same-station routes -> real 404
  const m2 = url.pathname.match(/^\/([a-z0-9-]+)\/(.+)$/);
  if (m2) {
    const rest = m2[2];
    const idx = rest.indexOf('-to-');
    if (idx !== -1) {
      const from = rest.slice(0, idx).replace(/-metro-station$/, '');
      const to = rest.slice(idx + 4).replace(/-metro-station$/, '');
      if (from && from === to) {
        return new NextResponse(null, { status: 404 });
      }
    }
  }

  const targetPath = canonicalPath(url.pathname);
  const pathChanged = targetPath !== null;

  if (redirect || pathChanged) {
    const dest = new URL(req.url);
    dest.protocol = isLocal ? (proto + ':') : 'https:';
    dest.host = isLocal ? host : APEX;
    dest.pathname = pathChanged ? (targetPath as string) : url.pathname.toLowerCase().replace(/\/$/, '') || '/';
    dest.search = url.search;
    return NextResponse.redirect(dest, 301);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next|api|.*\\..*).*)'],
};


