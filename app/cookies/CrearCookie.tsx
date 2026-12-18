'use client'

import { useState, type FormEvent } from 'react'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export default function CrearCookie() {
  const [nombre, setNombre] = useState('')
  const [valor, setValor] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  async function crearCookie(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setPending(true)
    setMensaje('')
    setError('')

    try {
      const res = await fetch('/api/cookies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, valor }),
      })
      const data: unknown = await res.json()

      if (!res.ok) {
        const apiError =
          isRecord(data) && typeof data.error === 'string'
            ? data.error
            : 'No se pudo crear la cookie'
        throw new Error(apiError)
      }

      if (!isRecord(data) || typeof data.mensaje !== 'string') {
        throw new Error('El servidor devolvió una respuesta inválida')
      }

      const appName = typeof data.app === 'string' ? ` en ${data.app}` : ''
      setMensaje(
        `${data.mensaje}${appName}. Recarga la página para verla.`,
      )
      setNombre('')
      setValor('')
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : 'No se pudo contactar al servidor. Inténtalo de nuevo.',
      )
    } finally {
      setPending(false)
    }
  }

  return (
    <section
      style={{
        marginTop: '28px',
        padding: '22px',
        border: '1px solid #343953',
        borderRadius: '14px',
        backgroundColor: '#171a2b',
      }}
    >
      <h2 style={{ marginTop: 0 }}>Crear cookie</h2>
      <form
        onSubmit={crearCookie}
        style={{ display: 'grid', gap: '14px', maxWidth: '520px' }}
      >
        <label style={{ display: 'grid', gap: '6px' }}>
          Nombre
          <input
            value={nombre}
            onChange={(event) => setNombre(event.target.value)}
            required
            maxLength={64}
            autoComplete="off"
            style={{ padding: '10px', borderRadius: '6px' }}
          />
        </label>

        <label style={{ display: 'grid', gap: '6px' }}>
          Valor
          <input
            value={valor}
            onChange={(event) => setValor(event.target.value)}
            required
            maxLength={256}
            autoComplete="off"
            style={{ padding: '10px', borderRadius: '6px' }}
          />
        </label>

        <button
          type="submit"
          disabled={pending}
          style={{
            justifySelf: 'start',
            padding: '9px 16px',
            border: 0,
            borderRadius: '7px',
            backgroundColor: pending ? '#555' : '#6554d9',
            color: 'white',
            cursor: pending ? 'wait' : 'pointer',
          }}
        >
          {pending ? 'Guardando...' : 'Guardar cookie'}
        </button>
      </form>

      {mensaje && (
        <p role="status" style={{ color: '#8ce0ae', marginBottom: 0 }}>
          {mensaje}
        </p>
      )}
      {error && (
        <p role="alert" style={{ color: '#ff8b8b', marginBottom: 0 }}>
          {error}
        </p>
      )}
    </section>
  )
}
