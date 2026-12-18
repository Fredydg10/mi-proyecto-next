import { NextResponse } from 'next/server'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export async function POST(request: Request) {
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
  const email = typeof body.email === 'string' ? body.email.trim() : ''
  const mensaje = typeof body.mensaje === 'string' ? body.mensaje.trim() : ''

  if (!nombre || !email || !mensaje) {
    return NextResponse.json(
      { error: 'Todos los campos son requeridos' },
      { status: 400 },
    )
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: 'El email no es válido' },
      { status: 400 },
    )
  }

  console.info('Mensaje de contacto recibido en modo demostración')

  return NextResponse.json({
    ok: true,
    mensaje: 'Mensaje recibido. Este formulario de demostración no lo guarda ni lo envía.',
  })
}
