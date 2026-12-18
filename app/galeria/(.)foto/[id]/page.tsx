export default async function FotoModal({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.8)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
      }}
    >
      <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', maxWidth: '80%' }}>
        <img
          src={`https://picsum.photos/800/600?random=${id}`}
          alt={`Foto ${id}`}
          style={{ maxWidth: '100%' }}
        />
        <p>Foto {id} en modal</p>
        <a href="/galeria" style={{ display: 'block', marginTop: '10px' }}>
          Cerrar modal
        </a>
      </div>
    </div>
  )
}