import Link from 'next/link'
import Favorito from './Favorito'

export default function Galeria() {
  return (
    <main style={{ padding: '40px' }}>
      <h1>🖼️ Galería</h1>
      <p style={{ marginBottom: '24px' }}>
        Esta página y sus tarjetas se renderizan en el servidor. Cada botón de
        favorito es una pequeña isla interactiva que usa estado en el navegador.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        {[1, 2, 3, 4, 5, 6].map((id) => (
          <article key={id}>
            <Link href={`/galeria/foto/${id}`}>
              <img
                src={`https://picsum.photos/300/200?random=${id}`}
                alt={`Foto ${id}`}
                style={{ width: '100%', borderRadius: '8px', cursor: 'pointer' }}
              />
            </Link>
            <Favorito fotoId={id} />
          </article>
        ))}
      </div>
    </main>
  )
}