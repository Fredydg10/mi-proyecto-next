export default async function FotoPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  return (
    <main style={{ padding: '40px' }}>
      <h1>Foto {id}</h1>
      <img
        src={`https://picsum.photos/800/600?random=${id}`}
        alt={`Foto ${id}`}
        style={{ maxWidth: '100%' }}
      />
      <p>Esta es la página completa de la foto {id}.</p>
      <a href="/galeria">← Volver a la galería</a>
    </main>
  )
}