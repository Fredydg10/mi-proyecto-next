'use client'

import { useRouter } from 'next/navigation'

export default function BotonRefresh() {
  const router = useRouter()

  return (
    <button
      type="button"
      onClick={() => router.refresh()}
      style={{
        marginTop: '20px',
        padding: '10px 15px',
        border: 0,
        borderRadius: '7px',
        backgroundColor: '#6554d9',
        color: 'white',
        cursor: 'pointer',
      }}
    >
      🔄 Refrescar datos del servidor
    </button>
  )
}
