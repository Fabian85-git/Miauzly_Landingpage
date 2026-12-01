import { NextResponse, type NextRequest } from "next/server"

const supportedLanguages = new Set(["de", "en"])

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const firstSegment = pathname.split("/")[1]

  if (supportedLanguages.has(firstSegment)) {
    const requestHeaders = new Headers(request.headers)
    requestHeaders.set("x-miauzly-pathname", pathname)
    return NextResponse.next({ request: { headers: requestHeaders } })
  }

  const localizedUrl = request.nextUrl.clone()
  localizedUrl.pathname = pathname === "/" ? "/de" : `/de${pathname}`
  return NextResponse.redirect(localizedUrl, 308)
}

export const config = {
  matcher: ["/((?!api/|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
}
