import Link from 'next/link'

export default function SidebarSlot() {
  return (
    <aside
      style={{
        width: '200px',
        backgroundColor: '#1a1a1a',
        color: 'white',
        padding: '20px',
        minHeight: '100vh',
      }}
    >
      <h3>📊 Dashboard</h3>
      <nav aria-label="Navegación del dashboard">
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li>
            <Link href="/dashboard" style={{ color: 'white' }}>
              Inicio
            </Link>
          </li>
          <li>
            <Link href="/perfil" style={{ color: 'white' }}>
              Perfil
            </Link>
          </li>
          <li>
            <Link href="/configuracion" style={{ color: 'white' }}>
              Configuración
            </Link>
          </li>
        </ul>
      </nav>
    </aside>
  )
}