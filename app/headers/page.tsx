import { headers } from 'next/headers'
import { Suspense } from 'react'

export default function HeadersPage() {
  return (
    <main style={{ padding: '40px', maxWidth: '900px', margin: '0 auto' }}>
      <h1>📡 Headers de la petición</h1>
      <p style={{ color: '#a7aec4' }}>
        Estos valores vienen de la petición que llegó al servidor.
      </p>

      <Suspense fallback={<p role="status">Leyendo headers...</p>}>
        <HeadersDeLaPeticion />
      </Suspense>
    </main>
  )
}

async function HeadersDeLaPeticion() {
  const headersList = await headers()

  const userAgent = headersList.get('user-agent') || 'Desconocido'
  const idioma = headersList.get('accept-language') || 'Desconocido'
  const host = headersList.get('host') || 'Desconocido'

  const rows = [
    { label: 'User-Agent', value: userAgent },
    { label: 'Idioma', value: idioma },
    { label: 'Host', value: host },
  ]

  return (
    <dl
      style={{
        display: 'grid',
        gap: '16px',
        marginTop: '24px',
        padding: '22px',
        border: '1px solid #343953',
        borderRadius: '14px',
        backgroundColor: '#171a2b',
      }}
    >
      {rows.map((row) => (
        <div key={row.label}>
          <dt style={{ fontWeight: 'bold' }}>{row.label}</dt>
          <dd
            style={{
              overflowWrap: 'anywhere',
              margin: '6px 0 0',
              color: '#b7bfd6',
            }}
          >
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}
