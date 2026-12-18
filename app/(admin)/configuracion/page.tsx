import { auth } from '@/auth'
import { Suspense } from 'react'
import { redirect } from 'next/navigation'

export default function Configuracion() {
  return (
    <Suspense fallback={<p role="status">Cargando configuración...</p>}>
      <ConfiguracionProtegida />
    </Suspense>
  )
}

async function ConfiguracionProtegida() {
  const session = await auth()

  if (!session?.user) {
    redirect('/login')
  }

  return (
    <section>
      <h1>⚙️ Configuración</h1>
      <p>Configuración de la cuenta de {session.user.name || 'GitHub'}.</p>
    </section>
  )
}
