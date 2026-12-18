import { Suspense } from 'react'

// Componente rápido
function Header() {
  return <h1>🎯 Página con Suspense manual</h1>
}

// Componente lento
async function DatosLentos() {
  await new Promise((resolve) => setTimeout(resolve, 3000))
  return (
    <div style={{ padding: '20px', border: '1px solid green' }}>
      <h2>Datos que tardaron 3 segundos en cargar</h2>
      <p>¡Pero el resto de la página ya estaba visible!</p>
    </div>
  )
}

// Fallback personalizado (reemplaza loading.tsx para este bloque)
function CargandoDatos() {
  return (
    <div style={{ padding: '20px', border: '1px dashed orange' }}>
      <p>⏳ Cargando datos específicos...</p>
    </div>
  )
}

export default function SuspensePage() {
  return (
    <div style={{ padding: '40px' }}>
      <Header />
      <p>Este texto aparece inmediatamente.</p>

      {/* ⭐ Aquí está la magia */}
      <Suspense fallback={<CargandoDatos />}>
        <DatosLentos />
      </Suspense>

      <p>Este texto también aparece inmediatamente.</p>
    </div>
  )
}