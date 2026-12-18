import { Suspense } from 'react'

export default function Pagina({
  params,
}: {
  params: Promise<{ slug?: string[] }>
}) {
  return (
    <Suspense fallback={<p style={{ padding: '40px' }}>Cargando página...</p>}>
      <PaginaContent params={params} />
    </Suspense>
  )
}

async function PaginaContent({
  params,
}: {
  params: Promise<{ slug?: string[] }>
}) {
  const { slug } = await params

  return (
    <main style={{ padding: '40px' }}>
      <h1>📄 Página flexible</h1>
      <p>
        {slug ? (
          <>
            Estás en: <code>/{slug.join('/')}</code>
          </>
        ) : (
          <>Estás en la raíz de /pagina</>
        )}
      </p>
    </main>
  )
}
