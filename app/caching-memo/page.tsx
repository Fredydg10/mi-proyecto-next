import { Suspense } from 'react'
import { connection } from 'next/server'

type DatoTiempo = {
  hora: string
  llamada: number
}

async function obtenerHora(): Promise<DatoTiempo> {
  const appBaseUrl = process.env.APP_BASE_URL
  if (!appBaseUrl) {
    throw new Error('Configura APP_BASE_URL en .env.local')
  }

  console.info('Iniciando fetch a /api/tiempo')
  const url = new URL('/api/tiempo', appBaseUrl).toString()
  const res = await fetch(url, { cache: 'no-store' })

  if (!res.ok) {
    throw new Error(`No se pudo consultar /api/tiempo: ${res.status}`)
  }

  return res.json()
}

const cardStyle = {
  border: '1px solid #6554d9',
  padding: '20px',
  borderRadius: '12px',
  backgroundColor: '#171a2b',
  color: '#f4f2ff',
}

export default function CachingMemoPage() {
  return (
    <main style={{ padding: '40px', maxWidth: '1000px', margin: '0 auto' }}>
      <h1>🔄 Request Memoization</h1>
      <p style={{ color: '#a7aec4' }}>
        Se hacen tres fetch GET iguales durante el mismo render.
      </p>

      <Suspense fallback={<p role="status">Consultando la API...</p>}>
        <ResultadosMemoizados />
      </Suspense>
    </main>
  )
}

async function ResultadosMemoizados() {
  await connection()
  const datos = await Promise.all([
    obtenerHora(),
    obtenerHora(),
    obtenerHora(),
  ])

  return (
    <>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '18px',
          marginTop: '24px',
        }}
      >
        {datos.map((dato, index) => (
          <section key={index} style={cardStyle}>
            <h2>Fetch {index + 1}</h2>
            <p>Hora: {dato.hora}</p>
            <p style={{ marginBottom: 0 }}>Llamada API: #{dato.llamada}</p>
          </section>
        ))}
      </div>
      <p style={{ marginTop: '20px', color: '#a7aec4' }}>
        Si los tres números de llamada coinciden, los fetch iguales se
        reutilizaron durante este render. Revisa también la terminal del
        servidor.
      </p>
    </>
  )
}
