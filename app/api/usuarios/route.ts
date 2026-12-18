import { NextRequest, NextResponse } from 'next/server'
import {
  buscarUsuario,
  crearUsuario,
  listarUsuarios,
  parsearIdUsuario,
} from '../../_lib/usuarios'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function GET(request: NextRequest) {
  const idParam = request.nextUrl.searchParams.get('id')
  if (idParam === null) {
    return NextResponse.json(listarUsuarios())
  }

  const id = parsearIdUsuario(idParam)
  if (id === undefined) {
    return NextResponse.json(
      { error: 'El id debe ser un entero positivo' },
      { status: 400 },
    )
  }

  const usuario = buscarUsuario(id)
  if (!usuario) {
    return NextResponse.json(
      { error: 'Usuario no encontrado' },
      { status: 404 },
    )
  }

  return NextResponse.json(usuario)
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
  if (!nombre || !email) {
    return NextResponse.json(
      { error: 'nombre y email son requeridos' },
      { status: 400 },
    )
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: 'El email no es válido' },
      { status: 400 },
    )
  }

  return NextResponse.json(crearUsuario({ nombre, email }), { status: 201 })
}
