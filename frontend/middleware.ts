import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // Basic middleware for route protection
  // Will be enhanced with authentication checks
  return NextResponse.next()
}

export const config = {
  matcher: [
    '/customer/:path*',
    '/admin/:path*',
    '/hotel-owner/:path*',
  ],
}

