import { Suspense } from 'react'
import { connection } from 'next/server'

export default function ErrorDemoPage() {
  return (
    <main style={{ padding: '40px' }}>
      <h1>Demostración de error de servidor</h1>
      <Suspense fallback={<p role="status">Preparando demostración...</p>}>
        <FalloDeServidor />
      </Suspense>
    </main>
  )
}

async function FalloDeServidor(): Promise<never> {
  await connection()
  throw new Error('Error de demostración en el servidor')
}
