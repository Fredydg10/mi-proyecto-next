type Usuario = { id: number }
type Post = { id: number }
type Comentario = { id: number }

async function getUsuarios(): Promise<Usuario[]> {
  const res = await fetch('https://jsonplaceholder.typicode.com/users', {
    next: { revalidate: 60 },
  })
  if (!res.ok) throw new Error('No se pudieron cargar los usuarios')
  return res.json()
}

async function getPosts(): Promise<Post[]> {
  const res = await fetch(
    'https://jsonplaceholder.typicode.com/posts?_limit=5',
    { next: { revalidate: 60 } },
  )
  if (!res.ok) throw new Error('No se pudieron cargar los posts')
  return res.json()
}

async function getComentarios(): Promise<Comentario[]> {
  const res = await fetch(
    'https://jsonplaceholder.typicode.com/comments?_limit=5',
    { next: { revalidate: 60 } },
  )
  if (!res.ok) throw new Error('No se pudieron cargar los comentarios')
  return res.json()
}

const cardStyle = {
  border: '1px solid #6554d9',
  padding: '22px',
  borderRadius: '12px',
  backgroundColor: '#171a2b',
  color: '#f4f2ff',
}

export default async function DashboardDatos() {
  const [usuarios, posts, comentarios] = await Promise.all([
    getUsuarios(),
    getPosts(),
    getComentarios(),
  ])

  return (
    <main style={{ padding: '40px', maxWidth: '1100px', margin: '0 auto' }}>
      <h1>📊 Dashboard de datos (Parallel)</h1>
      <p style={{ color: '#a7aec4' }}>
        Las tres fuentes se solicitan al mismo tiempo con Promise.all.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '20px',
          marginTop: '24px',
        }}
      >
        <section style={cardStyle}>
          <h2>👥 Usuarios</h2>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: 0 }}>
            {usuarios.length}
          </p>
        </section>

        <section style={cardStyle}>
          <h2>📝 Posts</h2>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: 0 }}>
            {posts.length}
          </p>
        </section>

        <section style={cardStyle}>
          <h2>💬 Comentarios</h2>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: 0 }}>
            {comentarios.length}
          </p>
        </section>
      </div>
    </main>
  )
}
