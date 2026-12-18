// app/static/page.tsx
import { cacheLife } from 'next/cache'

async function getHoraDeBuild() {
  'use cache'
  cacheLife('max')
  return new Date().toLocaleTimeString()
}

export default async function StaticPage() {
  const hora = await getHoraDeBuild()

  return (
    <main style={{ padding: '40px' }}>
      <h1>Página estática (SSG)</h1>
      <p>Hora en el build: <strong>{hora}</strong></p>
      <p>Recarga la página... la hora NO cambia. ⏸️</p>
    </main>
  )
}