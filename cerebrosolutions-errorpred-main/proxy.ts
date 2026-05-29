import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { ROUTE_ACCESS } from '@/lib/permissions'
import type { Role } from '@/lib/permissions'

const PUBLIC_PATHS = ['/login', '/signup', '/forgot-password']

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Pages publiques
  if (PUBLIC_PATHS.some(p => pathname.startsWith(p))) {
    return NextResponse.next()
  }

  const token    = request.cookies.get('sf_token')?.value
  const userJson = request.cookies.get('sf_user')?.value

  // Pas connecté → login
  if (!token || !userJson) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  try {
    const user    = JSON.parse(userJson)
    const role    = user.role as Role
    const allowed = ROUTE_ACCESS[role] ?? []

    const hasAccess = allowed.some(path =>
      pathname === path || pathname.startsWith(path + '/')
    )

    if (!hasAccess) {
      return NextResponse.redirect(new URL('/dashboard', request.url))
    }

  } catch {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}