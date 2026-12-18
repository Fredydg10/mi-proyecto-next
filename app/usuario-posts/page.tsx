type Usuario = {
  id: number
  name: string
}

type Post = {
  id: number
  title: string
  body: string
}

async function getUsuario(id: number): Promise<Usuario> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
    next: { revalidate: 60 },
  })
  if (!res.ok) throw new Error('No se pudo cargar el usuario')
  return res.json()
}

async function getPostsDeUsuario(userId: number): Promise<Post[]> {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts?userId=${userId}&_limit=5`,
    { next: { revalidate: 60 } },
  )
  if (!res.ok) throw new Error('No se pudieron cargar los posts del usuario')
  return res.json()
}

export default async function UsuarioPosts() {
  const usuario = await getUsuario(1)
  const posts = await getPostsDeUsuario(usuario.id)

  return (
    <main style={{ padding: '40px', maxWidth: '900px', margin: '0 auto' }}>
      <h1>📝 Posts de {usuario.name}</h1>
      <p style={{ color: '#a7aec4' }}>
        Datos cargados en secuencia: primero el usuario y después sus posts.
      </p>

      <div style={{ marginTop: '24px' }}>
        {posts.map((post) => (
          <article
            key={post.id}
            style={{
              border: '1px solid #343953',
              padding: '18px',
              marginBottom: '15px',
              borderRadius: '12px',
              backgroundColor: '#171a2b',
              color: '#edf0ff',
            }}
          >
            <h2 style={{ marginTop: 0 }}>{post.title}</h2>
            <p style={{ color: '#b7bfd6', marginBottom: 0 }}>{post.body}</p>
          </article>
        ))}
      </div>
    </main>
  )
}
