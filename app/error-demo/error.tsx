'use client'

import { useEffect } from 'react'

export default function Error({
  error,
  retry,
}: {
  error: Error & { digest?: string }
  retry: () => void
}) {
  useEffect(() => {
    console.error('Error capturado en /error-demo', error.digest)
  }, [error])

  return (
    <main style={{ padding: '40px', textAlign: 'center' }}>
      <h1>😵 Algo salió mal</h1>
      <p style={{ color: '#a7aec4' }}>
        Ocurrió un error inesperado al cargar esta página.
      </p>
      {error.digest && (
        <p style={{ color: '#a7aec4', fontSize: '0.85rem' }}>
          Código de error: {error.digest}
        </p>
      )}
      <button
        type="button"
        onClick={() => retry()}
        style={{
          marginTop: '20px',
          padding: '10px 20px',
          backgroundColor: '#6554d9',
          color: 'white',
          border: 'none',
          borderRadius: '7px',
          cursor: 'pointer',
        }}
      >
        🔄 Intentar de nuevo
      </button>
    </main>
  )
}
