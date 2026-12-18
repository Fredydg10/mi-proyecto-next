import Contador from '../components/Contador'
import { formatearNombre } from '../_utils/formatear'

export default function Home() {
  return (
    <main style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1>¡Hola, soy {formatearNombre('fredy')}! 🚀</h1>
      <p>Este es mi primer proyecto con Next.js</p>
      <Contador />
    </main>
  )
}