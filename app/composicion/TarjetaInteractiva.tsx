'use client'
import { useState } from 'react'

// ⭐ Recibe children (que puede ser un Server Component)
export default function TarjetaInteractiva({
  children,
  titulo,
}: {
  children: React.ReactNode
  titulo: string
}) {
  const [expandido, setExpandido] = useState(false)

  return (
    <div style={{ border: '2px solid #0070f3', borderRadius: '10px', padding: '20px', margin: '10px' }}>
      <h2>{titulo}</h2>
      <button onClick={() => setExpandido(!expandido)}>
        {expandido ? 'Ocultar' : 'Mostrar'} detalles
      </button>
      {expandido && (
        <div style={{ marginTop: '15px' }}>
          {/* ⭐ Aquí se renderiza el Server Component pasado como children */}
          {children}
        </div>
      )}
    </div>
  )
}