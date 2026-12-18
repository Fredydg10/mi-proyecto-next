const variablesSecretas = [
  { nombre: 'API_SECRET', configurada: Boolean(process.env.API_SECRET) },
  { nombre: 'DATABASE_URL', configurada: Boolean(process.env.DATABASE_URL) },
  {
    nombre: 'CLAVE_API_PAGOS',
    configurada: Boolean(process.env.CLAVE_API_PAGOS),
  },
]

export default function EntornoPage() {
  const appName = process.env.NEXT_PUBLIC_APP_NAME
  const apiUrl = process.env.NEXT_PUBLIC_API_URL

  return (
    <main style={{ padding: '40px', maxWidth: '900px', margin: '0 auto' }}>
      <h1>🔐 Variables de entorno</h1>
      <p style={{ color: '#a7aec4' }}>
        Los valores secretos nunca se muestran en esta página.
      </p>

      <section
        style={{
          marginTop: '24px',
          padding: '20px',
          border: '1px solid #343953',
          borderRadius: '12px',
          backgroundColor: '#171a2b',
        }}
      >
        <h2 style={{ marginTop: 0 }}>Solo servidor</h2>
        {variablesSecretas.map((variable) => (
          <p key={variable.nombre}>
            <strong>{variable.nombre}:</strong>{' '}
            {variable.configurada ? '✅ Configurada' : '⚪ No configurada'}
          </p>
        ))}
        <p style={{ color: '#a7aec4', fontSize: '0.9rem', marginBottom: 0 }}>
          Agrega tus credenciales reales a .env.local; no las pongas en el
          código ni las compartas.
        </p>
      </section>

      <section
        style={{
          marginTop: '18px',
          padding: '20px',
          border: '1px solid #286d49',
          borderRadius: '12px',
          backgroundColor: '#14251d',
        }}
      >
        <h2 style={{ marginTop: 0 }}>Públicas</h2>
        <p>
          <strong>App:</strong> {appName || 'No configurada'}
        </p>
        <p style={{ marginBottom: 0 }}>
          <strong>API:</strong> {apiUrl || 'No configurada'}
        </p>
      </section>
    </main>
  )
}
