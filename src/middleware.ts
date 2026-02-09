import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export const middleware = (req: NextRequest) => {
  const token = req.cookies.get('user')?.value // Obtém o token dos cookies

  const isAuthRoute = req.nextUrl.pathname.startsWith('/login')
  const isProtectedRoute = req.nextUrl.pathname.startsWith('/dashboard')

  // Se o usuário tentar acessar a dashboard sem estar logado, redireciona para o login
  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL('/login', req.url))
  }

  // Se o usuário já estiver autenticado e tentar acessar /login, redireciona para a dashboard
  if (isAuthRoute && token) {
    return NextResponse.redirect(new URL('/dashboard', req.url))
  }

  return NextResponse.next() // Permite continuar a navegação normalmente
}

export const config = {
  matcher: ['/dashboard/:path*', '/login', '/']
}
