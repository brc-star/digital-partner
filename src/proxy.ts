import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  const sessionToken = request.cookies.get('authjs.session-token') 
    || request.cookies.get('__Secure-authjs.session-token')
  
  const { pathname } = request.nextUrl
  
  // Protect portal routes
  if (pathname.startsWith('/portal') && !sessionToken) {
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('callbackUrl', pathname)
    return NextResponse.redirect(loginUrl)
  }
  
  // Redirect authenticated users away from auth pages
  if ((pathname === '/login' || pathname === '/register') && sessionToken) {
    return NextResponse.redirect(new URL('/portal', request.url))
  }
  
  return NextResponse.next()
}

export const config = {
  matcher: [
    '/portal/:path*',
    '/login',
    '/register',
  ],
}
