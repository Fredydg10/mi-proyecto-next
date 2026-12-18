import Link from 'next/link'
import { Suspense } from 'react'

export default async function UsuarioDetalle({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  return (
    <Suspense fallback={<p>Cargando usuario...</p>}>
      <UsuarioDetalleContenido params={params} />
    </Suspense>
  )
}

async function UsuarioDetalleContenido({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  const res = await fetch(
    `https://jsonplaceholder.typicode.com/users/${id}`,
    { next: { revalidate: 60 } }
  )

  if (!res.ok) {
    return <h1>Usuario no encontrado</h1>
  }

  const usuario = await res.json()

  return (
    <main style={{ padding: '40px', maxWidth: '600px' }}>
      <h1>👤 {usuario.name}</h1>
      <div style={{ backgroundColor: '#f5f5f5', padding: '20px', borderRadius: '8px' }}>
        <p><strong>Email:</strong> {usuario.email}</p>
        <p><strong>Teléfono:</strong> {usuario.phone}</p>
        <p><strong>Website:</strong> {usuario.website}</p>
        <p><strong>Empresa:</strong> {usuario.company.name}</p>
        <p><strong>Ciudad:</strong> {usuario.address.city}</p>
      </div>
      <Link href="/usuarios" style={{ display: 'inline-block', marginTop: '20px' }}>
        ← Volver a la lista
      </Link>
    </main>
  )
}