'use client'

import { useActionState } from 'react'
import { guardarMensaje } from './guardarMensaje'
import type { FormState } from '../_lib/form-state'
import { SubmitButton } from '../components/SubmitButton'

export default function AccionesPage() {
  const [estado, formAction] = useActionState<FormState, FormData>(
    guardarMensaje,
    {},
  )

  return (
    <main style={{ padding: '40px', maxWidth: '560px', margin: '0 auto' }}>
      <h1>📨 Formulario con Server Action</h1>
      <p style={{ color: '#a7aec4' }}>
        El formulario llama al servidor sin hacer un fetch manual a una API.
      </p>

      {estado.error && (
        <p role="alert" style={{ color: '#ff8b8b', fontWeight: 'bold' }}>
          ❌ {estado.error}
        </p>
      )}
      {estado.exito && (
        <p role="status" style={{ color: '#8ce0ae', fontWeight: 'bold' }}>
          ✅ {estado.exito} Esta demostración no guarda ni envía el mensaje.
        </p>
      )}

      <form
        action={formAction}
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '15px',
          marginTop: '24px',
        }}
      >
        <div>
          <label htmlFor="nombre">Nombre:</label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            required
            maxLength={100}
            style={{ width: '100%', padding: '10px', marginTop: '5px' }}
          />
        </div>

        <div>
          <label htmlFor="email">Email:</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={254}
            style={{ width: '100%', padding: '10px', marginTop: '5px' }}
          />
        </div>

        <div>
          <label htmlFor="mensaje">Mensaje:</label>
          <textarea
            id="mensaje"
            name="mensaje"
            required
            maxLength={2000}
            rows={4}
            style={{ width: '100%', padding: '10px', marginTop: '5px' }}
          />
        </div>

        <SubmitButton pendingLabel="Enviando...">Enviar</SubmitButton>
      </form>
    </main>
  )
}
