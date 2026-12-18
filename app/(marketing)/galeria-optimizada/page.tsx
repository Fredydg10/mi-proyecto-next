import Image from 'next/image'

export default function Galeria() {
  return (
    <main style={{ padding: '40px' }}>
      <h1>Mi Galería optimizada 🖼️</h1>
      <p>Esta imagen está optimizada automáticamente por Next.js:</p>

      <Image
        src="/paisaje.jpg"
        alt="Un paisaje bonito"
        width={600}
        height={400}
        style={{ borderRadius: '10px', marginTop: '20px' }}
        priority
      />

      <p style={{ marginTop: '20px' }}>
        💡 Next.js convierte esta imagen a WebP, la carga con lazy loading y
        evita que la página salte al cargarse.
      </p>
    </main>
  )
}