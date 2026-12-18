import { auth } from './auth'
import { NextResponse } from 'next/server'

const rutasProtegidas = ['/dashboard', '/configuracion', '/perfil']

export default auth((request) => {
  const pathname = request.nextUrl.pathname

  let response: NextResponse

  if (pathname === '/viejo') {
    response = NextResponse.redirect(new URL('/acerca', request.url))
  } else {
    const esRutaProtegida = rutasProtegidas.some(
      (ruta) => pathname === ruta || pathname.startsWith(`${ruta}/`),
    )
    const tieneSesion = Boolean(request.auth?.user)

    if (esRutaProtegida && !tieneSesion) {
      response = NextResponse.redirect(new URL('/login', request.url))
    } else {
      response = NextResponse.next()
    }
  }

  response.headers.set('X-Custom-Header', 'Mi App Next.js')
  response.headers.set('X-Frame-Options', 'DENY')
  response.headers.set('X-Content-Type-Options', 'nosniff')
  response.headers.set('X-Request-Time', new Date().toISOString())

  return response
})

// ⭐ Configura en qué rutas se ejecuta
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}