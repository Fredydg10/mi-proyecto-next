import { NextResponse } from 'next/server'

export function GET() {
  return NextResponse.json({
    mensaje: '¡Hola desde la API! 🚀',
    fecha: new Date().toISOString(),
  })
}
