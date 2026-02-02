import { NextRequest, NextResponse } from "next/server"

const PUBLIC_ROUTES = ["/login", "/resetpassword", "/forgotpassword"]

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl
  const sessionCookie = req.cookies.get("sessionId")
  const isAuthenticated = !!sessionCookie
  // Redirect unauthenticated users
  if (!isAuthenticated && !PUBLIC_ROUTES.includes(pathname)) {
    return NextResponse.redirect(new URL("/login", req.url))
  }
  // Redirect logged-in users away from login/signup
  if (isAuthenticated && PUBLIC_ROUTES.includes(pathname)) {
    return NextResponse.redirect(new URL("/", req.url))
  }
  return NextResponse.next()
}

// Only apply to pages (not API, static files, images, etc.)
export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}
