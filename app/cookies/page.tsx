import { cookies } from 'next/headers'
import { Suspense } from 'react'
import CrearCookie from './CrearCookie'

function isSensitiveCookie(name: string) {
  return /(auth|token|session|secret)/i.test(name)
}

export default function CookiesPage() {
  return (
    <main style={{ padding: '40px', maxWidth: '900px', margin: '0 auto' }}>
      <h1>🍪 Cookies del navegador</h1>
      <p style={{ color: '#a7aec4' }}>
        Esta página lee las cookies de la petición en el servidor.
      </p>

      <Suspense fallback={<p role="status">Cargando cookies...</p>}>
        <CookiesDelServidor />
      </Suspense>

      <CrearCookie />
    </main>
  )
}

async function CookiesDelServidor() {
  const cookieStore = await cookies()
  const todas = cookieStore.getAll()
  const tema = cookieStore.get('tema')?.value || 'claro'

  return (
    <section>
      <p>
        Tema actual: <strong>{tema}</strong>
      </p>

      <h2 style={{ marginTop: '28px' }}>
        Todas las cookies ({todas.length})
      </h2>

      {todas.length > 0 ? (
        <ul style={{ paddingLeft: '22px' }}>
          {todas.map((cookie) => (
            <li key={cookie.name} style={{ marginBottom: '8px' }}>
              <strong>{cookie.name}</strong> ={' '}
              {isSensitiveCookie(cookie.name) ? '••••••' : cookie.value}
            </li>
          ))}
        </ul>
      ) : (
        <p style={{ color: '#a7aec4' }}>
          No hay cookies aún. Usa el formulario de abajo para crear una.
        </p>
      )}
    </section>
  )
}
