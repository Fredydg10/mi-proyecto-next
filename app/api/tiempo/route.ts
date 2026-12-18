import { NextResponse } from 'next/server'

let contador = 0

export async function GET() {
  contador += 1
  console.info(`API de tiempo llamada #${contador}`)

  return NextResponse.json({
    hora: new Date().toLocaleTimeString('es-MX'),
    llamada: contador,
  })
}
