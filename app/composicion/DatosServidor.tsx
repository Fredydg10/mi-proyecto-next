// ⭐ NO tiene 'use client' → es Server Component
export default async function DatosServidor() {
  // Simula una consulta a base de datos
  await new Promise((r) => setTimeout(r, 1000))

  return (
    <div style={{ padding: '15px', backgroundColor: '#e8f5e9', borderRadius: '8px' }}>
      <h3>📊 Datos del servidor</h3>
      <p>Hora del servidor: {new Date().toLocaleTimeString()}</p>
      <p>Este componente se renderizó en el servidor. ✅</p>
    </div>
  )
}