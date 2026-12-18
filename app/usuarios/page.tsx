import { HoverPrefetchLink } from '../components/HoverPrefetchLink'
import styles from './usuarios.module.css'

type Usuario = {
  id: number
  name: string
  email: string
  company: { name: string }
  address: { city: string }
}

export default async function UsuariosPage() {
  // ⭐ Fetch directo en el servidor
  const res = await fetch('https://jsonplaceholder.typicode.com/users', {
    next: { revalidate: 60 }, // ⭐ Cachea por 60 segundos (ISR)
  })

  if (!res.ok) {
    return <h1>Error al cargar usuarios</h1>
  }

  const usuarios = (await res.json()) as Usuario[]

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>Directo desde JSONPlaceholder</p>
          <h1 className={styles.title}>👥 Lista de usuarios</h1>
          <p className={styles.subtitle}>
            Datos reales cargados en el servidor. Pasa el cursor por un perfil
            para precargar sus detalles.
          </p>
        </div>
        <div className={styles.count}>
          <strong>{usuarios.length}</strong>
          <span>perfiles</span>
        </div>
      </header>

      <div className={styles.grid}>
        {usuarios.map((usuario) => (
          <HoverPrefetchLink
            key={usuario.id}
            href={`/usuarios/${usuario.id}`}
            className={styles.card}
          >
            <div className={styles.cardTop}>
              <span className={styles.avatar} aria-hidden="true">
                {usuario.name
                  .split(' ')
                  .map((part) => part[0])
                  .slice(0, 2)
                  .join('')}
              </span>
              <span className={styles.userId}>
                PERFIL {String(usuario.id).padStart(2, '0')}
              </span>
            </div>

            <h2 className={styles.name}>{usuario.name}</h2>

            <div className={styles.details}>
              <div>
                <span className={styles.label}>Correo</span>
                <p className={styles.value}>✉️ {usuario.email}</p>
              </div>
              <div>
                <span className={styles.label}>Empresa</span>
                <p className={styles.value}>🏢 {usuario.company.name}</p>
              </div>
              <div>
                <span className={styles.label}>Ciudad</span>
                <p className={styles.value}>🌎 {usuario.address.city}</p>
              </div>
            </div>

            <div className={styles.cardFooter}>
              <span>Ver perfil</span>
              <span aria-hidden="true">↗</span>
            </div>
          </HoverPrefetchLink>
        ))}
      </div>
    </main>
  )
}