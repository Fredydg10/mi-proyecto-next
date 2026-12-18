import { auth } from '@/auth'
import { redirect } from 'next/navigation'
import { Suspense } from 'react'

export default function Perfil() {
  return (
    <Suspense fallback={<p role="status">Cargando perfil...</p>}>
      <PerfilProtegido />
    </Suspense>
  )
}

async function PerfilProtegido() {
  const session = await auth()

  if (!session?.user) {
    redirect('/login')
  }

  return (
    <section>
      <h1>Perfil</h1>
      <p>Nombre: {session.user.name || 'Usuario de GitHub'}</p>
      {session.user.email && <p>Correo: {session.user.email}</p>}
    </section>
  )
}
