// Componente rápido
async function Header() {
  return (
    <header style={{ padding: '20px', backgroundColor: '#0070f3', color: 'white' }}>
      <h1>🚀 Mi Dashboard</h1>
    </header>
  )
}

// Componente lento (simula una consulta a BD)
async function Productos() {
  await new Promise((resolve) => setTimeout(resolve, 2000))

  return (
    <section style={{ padding: '20px' }}>
      <h2>📦 Productos</h2>
      <ul>
        <li>Producto 1 - $10</li>
        <li>Producto 2 - $20</li>
        <li>Producto 3 - $30</li>
      </ul>
    </section>
  )
}

// Componente muy lento (simula una API externa)
async function Recomendaciones() {
  await new Promise((resolve) => setTimeout(resolve, 4000))

  return (
    <section style={{ padding: '20px', backgroundColor: '#f5f5f5' }}>
      <h2>💡 Recomendaciones para ti</h2>
      <p>Basado en tu historial, te podría gustar...</p>
    </section>
  )
}

// Página principal
export default function StreamingPage() {
  return (
    <div>
      <Header />
      <Productos />
      <Recomendaciones />
    </div>
  )
}