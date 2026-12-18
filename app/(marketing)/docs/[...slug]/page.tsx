import { Suspense } from 'react'

export default function Docs({
  params,
}: {
  params: Promise<{ slug: string[] }>
}) {
  return (
    <Suspense fallback={<p style={{ padding: '40px' }}>Cargando documentación...</p>}>
      <DocsContent params={params} />
    </Suspense>
  )
}

async function DocsContent({
  params,
}: {
  params: Promise<{ slug: string[] }>
}) {
  const { slug } = await params

  return (
    <main style={{ padding: '40px' }}>
      <h1>📖 Documentación</h1>
      <p>Ruta actual: <code>/{slug.join('/')}</code></p>
      <p>Profundidad: {slug.length} nivel(es)</p>
    </main>
  )
}
