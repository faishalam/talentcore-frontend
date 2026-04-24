import { NextRequest, NextResponse } from 'next/server';

function base64UrlDecode(str: string) {
  let s = str.replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  try {
    return globalThis.atob(s);
  } catch {
    return '';
  }
}

function decodeToken(token?: string) {
  if (!token) return null;
  try {
    const [, payloadBase64] = token.split('.');
    if (!payloadBase64) return null;
    const payloadStr = base64UrlDecode(payloadBase64);
    if (!payloadStr) return null;
    const payload = JSON.parse(payloadStr);
    if (!payload.exp || payload.exp * 1000 < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

const PUBLIC_PREFIXES = [
  '/home',
  '/news',
  '/roaster',
  '/foundation',
  '/contact',
  '/matches',
  '/career',
  '/games',
  '/offices',
  '/login',
];

function isPublicRoute(pathname: string): boolean {
  return PUBLIC_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(prefix + '/'));
}

export function proxy(request: NextRequest): NextResponse {
  const { pathname } = request.nextUrl;

  if (pathname === '/') {
    return NextResponse.redirect(new URL('/home', request.url));
  }

  const token = request.cookies.get('accessToken')?.value;
  const refreshToken = request.cookies.get('refreshToken')?.value;
  const payload = decodeToken(token);
  const isAuthenticated = Boolean(payload);

  if (pathname === '/login' && isAuthenticated) {
    return NextResponse.redirect(new URL('/admin/dashboard', request.url));
  }

  if (isPublicRoute(pathname)) {
    return NextResponse.next();
  }

  if (isAuthenticated) {
    return NextResponse.next();
  }

  if (refreshToken) {
    return NextResponse.next();
  }

  const response = NextResponse.redirect(new URL('/login', request.url));
  response.cookies.delete('accessToken');
  response.cookies.delete('refreshToken');
  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon\\.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff2?|ttf|eot)|api/).*)',
  ],
};
