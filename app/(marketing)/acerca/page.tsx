import { Suspense } from 'react'
import { io } from 'next/cache'

export default function Acerca() {
  return (
    <main style={{ padding: '40px' }}>
      <h1>Sobre mí</h1>
      <p>Esta página se renderizó en el servidor. 🔥</p>
      <Suspense fallback={<p>Consultando la hora...</p>}>
        <HoraActual />
      </Suspense>
    </main>
  )
}

async function HoraActual() {
  await io()
  const horaActual = new Date().toLocaleTimeString()

  return <p>Hora actual: <strong>{horaActual}</strong></p>
}