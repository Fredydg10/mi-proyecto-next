'use client'

import { useEffect } from 'react'

export default function GlobalError({
  error,
  retry,
}: {
  error: Error & { digest?: string }
  retry: () => void
}) {
  useEffect(() => {
    console.error('Error global de la aplicación', error.digest)
  }, [error])

  return (
    <html lang="es">
      <body
        style={{
          minHeight: '100vh',
          margin: 0,
          display: 'grid',
          placeItems: 'center',
          backgroundColor: '#0a0a0a',
          color: '#ededed',
          fontFamily: 'Arial, Helvetica, sans-serif',
        }}
      >
        <main style={{ padding: '40px', textAlign: 'center' }}>
          <h1>💥 Error crítico en la aplicación</h1>
          <p>Algo salió mal. Intenta cargar la aplicación de nuevo.</p>
          <button
            type="button"
            onClick={() => retry()}
            style={{
              padding: '10px 20px',
              backgroundColor: '#6554d9',
              color: 'white',
              border: 'none',
              borderRadius: '7px',
              cursor: 'pointer',
            }}
          >
            Reintentar
          </button>
        </main>
      </body>
    </html>
  )
}
