import Link from 'next/link'

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <nav
        style={{
          backgroundColor: '#0070f3',
          padding: '15px 30px',
          display: 'flex',
          gap: '20px',
          flexWrap: 'wrap',
        }}
      >
        <Link href="/" style={{ color: 'white', textDecoration: 'none' }}>
          🏠 Inicio
        </Link>
        <Link href="/acerca" style={{ color: 'white', textDecoration: 'none' }}>
          Acerca
        </Link>
        <Link href="/contacto" style={{ color: 'white', textDecoration: 'none' }}>
          Contacto
        </Link>
        <Link
          href="/blog/hola-mundo"
          style={{ color: 'white', textDecoration: 'none' }}
        >
          Blog
        </Link>
        <Link href="/galeria" style={{ color: 'white', textDecoration: 'none' }}>
          Galería
        </Link>
      </nav>
      {children}
    </>
  )
}
