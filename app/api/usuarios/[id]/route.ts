import { NextResponse } from 'next/server'
import {
  buscarUsuario,
  eliminarUsuario,
  parsearIdUsuario,
} from '../../../_lib/usuarios'

type RouteContext = {
  params: Promise<{ id: string }>
}

function invalidIdResponse() {
  return NextResponse.json(
    { error: 'El id debe ser un entero positivo' },
    { status: 400 },
  )
}

export async function GET(_request: Request, { params }: RouteContext) {
  const { id: rawId } = await params
  const id = parsearIdUsuario(rawId)
  if (id === undefined) return invalidIdResponse()

  const usuario = buscarUsuario(id)
  if (!usuario) {
    return NextResponse.json(
      { error: 'Usuario no encontrado' },
      { status: 404 },
    )
  }

  return NextResponse.json(usuario)
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  const { id: rawId } = await params
  const id = parsearIdUsuario(rawId)
  if (id === undefined) return invalidIdResponse()

  const usuario = eliminarUsuario(id)
  if (!usuario) {
    return NextResponse.json(
      { error: 'Usuario no encontrado' },
      { status: 404 },
    )
  }

  return NextResponse.json({ mensaje: 'Eliminado', usuario })
}
