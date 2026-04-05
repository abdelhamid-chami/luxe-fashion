import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const session = request.cookies.get('admin_session');
  const isLoginPage = request.nextUrl.pathname === '/admin/login';

  // Protect all /admin routes except the login page
  if (request.nextUrl.pathname.startsWith('/admin') && !isLoginPage) {
    if (!session || session.value !== 'authenticated') {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }

  // Redirect to /admin if trying to access login page while already authenticated
  if (isLoginPage && session?.value === 'authenticated') {
    return NextResponse.redirect(new URL('/admin', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/admin/:path*',
};
