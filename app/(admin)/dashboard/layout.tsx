export default function DashboardLayout({
  children,
  sidebar,
  analytics,
}: {
  children: React.ReactNode
  sidebar: React.ReactNode
  analytics: React.ReactNode
}) {
  return (
    <div style={{ display: 'flex' }}>
      {/* ⭐ Renderiza el slot sidebar */}
      {sidebar}
      
      <main
        style={{
          flex: 1,
          minHeight: '100vh',
          padding: '20px',
          backgroundColor: '#fff',
          color: '#171717',
        }}
      >
        {/* ⭐ Renderiza el slot analytics */}
        {analytics}
        
        {/* ⭐ Renderiza el contenido principal */}
        {children}
      </main>
    </div>
  )
}