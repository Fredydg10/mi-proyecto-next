import { Suspense } from 'react'
import { connection } from 'next/server'
import BotonRefresh from '../components/BotonRefresh'

type Usuario = {
  id: number
  name: string
}

async function getUsuarios(): Promise<Usuario[]> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL
  if (!apiUrl) {
    throw new Error('Configura NEXT_PUBLIC_API_URL en .env.local')
  }

  console.info('Fetch a JSONPlaceholder para Data Cache')
  const res = await fetch(`${apiUrl}/users`, {
    next: { revalidate: 10 },
  })

  if (!res.ok) {
    throw new Error(`No se pudieron cargar usuarios: ${res.status}`)
  }

  return res.json()
}

export default function CachingDataPage() {
  return (
    <main style={{ padding: '40px', maxWidth: '900px', margin: '0 auto' }}>
      <h1>💾 Data Cache</h1>
      <p style={{ color: '#a7aec4' }}>
        El render ocurre por petición; la respuesta de usuarios se cachea por
        10 segundos.
      </p>

      <Suspense fallback={<p role="status">Cargando usuarios...</p>}>
        <DatosCacheados />
      </Suspense>

      <BotonRefresh />
    </main>
  )
}

async function DatosCacheados() {
  await connection()
  const usuarios = await getUsuarios()
  const hora = new Date().toLocaleTimeString('es-MX')

  return (
    <section
      style={{
        marginTop: '20px',
        padding: '22px',
        border: '1px solid #343953',
        borderRadius: '12px',
        backgroundColor: '#171a2b',
      }}
    >
      <p>
        Hora del render: <strong>{hora}</strong>
      </p>
      <p style={{ marginBottom: 0 }}>Usuarios: {usuarios.length}</p>
    </section>
  )
}
