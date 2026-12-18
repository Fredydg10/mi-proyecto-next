'use client'

import { useState } from 'react'

export default function Favorito({ fotoId }: { fotoId: number }) {
  const [esFavorita, setEsFavorita] = useState(false)

  return (
    <button
      type="button"
      aria-pressed={esFavorita}
      onClick={() => setEsFavorita(!esFavorita)}
      style={{ marginTop: '8px', cursor: 'pointer' }}
    >
      {esFavorita ? '★ Guardada' : '☆ Guardar'} foto {fotoId}
    </button>
  )
}
