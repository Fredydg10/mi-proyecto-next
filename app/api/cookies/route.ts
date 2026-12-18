import { NextRequest, NextResponse } from 'next/server'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export async function POST(request: NextRequest) {
  let body: unknown

  try {
    body = await request.json()
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json({ error: 'JSON inválido' }, { status: 400 })
    }
    throw error
  }

  if (!isRecord(body)) {
    return NextResponse.json(
      { error: 'El cuerpo debe ser un objeto JSON' },
      { status: 400 },
    )
  }

  const nombre = typeof body.nombre === 'string' ? body.nombre.trim() : ''
  const valor = typeof body.valor === 'string' ? body.valor : ''

  if (!/^[A-Za-z0-9_-]{1,64}$/.test(nombre)) {
    return NextResponse.json(
      { error: 'El nombre debe usar solo letras, números, guiones o guiones bajos' },
      { status: 400 },
    )
  }

  if (nombre.toLowerCase() === 'auth-token') {
    return NextResponse.json(
      { error: 'Ese nombre está reservado para autenticación' },
      { status: 400 },
    )
  }

  if (
    !valor.trim() ||
    valor.length > 256 ||
    /[\u0000-\u001F\u007F]/.test(valor)
  ) {
    return NextResponse.json(
      { error: 'El valor debe tener entre 1 y 256 caracteres válidos' },
      { status: 400 },
    )
  }

  const response = NextResponse.json({
    mensaje: `Cookie "${nombre}" creada`,
    app: process.env.NEXT_PUBLIC_APP_NAME || 'Mi App',
  })

  response.cookies.set(nombre, valor, {
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
  })

  return response
}
