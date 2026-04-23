import { NextRequest, NextResponse } from 'next/server';

export function proxy(_request: NextRequest): NextResponse | void {
  // const { pathname } = request.nextUrl;
  // const refreshToken = request.cookies.get('refreshToken')?.value;
  // const isAuthenticated = !!refreshToken;

  // If accessing login page while authenticated, redirect to admin dashboard
  // if (pathname === '/login' && isAuthenticated) {
  //   return NextResponse.redirect(new URL('/admin/dashboard', request.url));
  // }

  // // If accessing admin routes without auth, redirect to login
  // if (pathname.startsWith('/admin') && !isAuthenticated) {
  //   const loginUrl = new URL('/login', request.url);
  //   loginUrl.searchParams.set('callbackUrl', pathname);
  //   return NextResponse.redirect(loginUrl);
  // }

  return NextResponse.next();
}

export const config = {
  // matcher: ['/admin/:path*', '/login'],
};
