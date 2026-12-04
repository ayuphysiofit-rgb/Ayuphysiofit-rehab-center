import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const LOCALE_HEADER = 'X-NEXT-INTL-LOCALE'
const locales = ['en', 'te'] as const
const defaultLocale = 'en' as const

export default function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl

  // Strip /en prefix — default locale uses no prefix (as-needed)
  if (pathname === `/${defaultLocale}` || pathname.startsWith(`/${defaultLocale}/`)) {
    const stripped = pathname.slice(defaultLocale.length + 1) || '/'
    return NextResponse.redirect(new URL(stripped + search, request.url))
  }

  // Detect non-default locale from path prefix
  const locale = locales.find(
    (l) => l !== defaultLocale && (pathname === `/${l}` || pathname.startsWith(`/${l}/`))
  ) ?? defaultLocale

  const headers = new Headers(request.headers)
  headers.set(LOCALE_HEADER, locale)

  if (locale === defaultLocale) {
    // Rewrite / or /path → /en or /en/path so App Router finds app/[locale]/
    const target = `/${defaultLocale}${pathname === '/' ? '' : pathname}${search}`
    return NextResponse.rewrite(new URL(target, request.url), { request: { headers } })
  }

  // Non-default locale already has prefix — just forward the locale header
  return NextResponse.next({ request: { headers } })
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
}
