import Image from 'next/image'
import { redirect } from 'next/navigation'
import { Suspense } from 'react'
import { auth, signOut } from '@/auth'

export default function DashboardHome() {
  return (
    <Suspense fallback={<p role="status">Cargando sesión...</p>}>
      <DashboardProtegido />
    </Suspense>
  )
}

async function DashboardProtegido() {
  const session = await auth()

  if (!session?.user) {
    redirect('/login')
  }

  const nombre = session.user.name || 'Usuario de GitHub'

  return (
    <section>
      <h1>Bienvenido, {nombre} 🎉</h1>
      {session.user.email && <p>Email: {session.user.email}</p>}
      {session.user.image && (
        <Image
          src={session.user.image}
          alt={`Avatar de ${nombre}`}
          width={80}
          height={80}
          priority
          style={{ borderRadius: '50%', marginTop: '16px' }}
        />
      )}

      <form
        action={async () => {
          'use server'
          await signOut({ redirectTo: '/' })
        }}
        style={{ marginTop: '24px' }}
      >
        <button
          type="submit"
          style={{
            padding: '10px 16px',
            border: 0,
            borderRadius: '7px',
            backgroundColor: '#dc2626',
            color: 'white',
            cursor: 'pointer',
          }}
        >
          Cerrar sesión
        </button>
      </form>
    </section>
  )
}