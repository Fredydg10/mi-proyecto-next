import DatosServidor from './DatosServidor'
import TarjetaInteractiva from './TarjetaInteractiva'

export default function ComposicionPage() {
  return (
    <main style={{ padding: '40px' }}>
      <h1>🎨 Composición de componentes</h1>
      <p>Server Component + Client Component trabajando juntos</p>

      <TarjetaInteractiva titulo="Mi primera tarjeta">
        <DatosServidor />
      </TarjetaInteractiva>

      <TarjetaInteractiva titulo="Otra tarjeta con otros datos">
        <DatosServidor />
      </TarjetaInteractiva>
    </main>
  )
}