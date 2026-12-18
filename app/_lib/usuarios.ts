export type Usuario = {
  id: number
  nombre: string
  email: string
}

export type NuevoUsuario = Pick<Usuario, 'nombre' | 'email'>

const usuarios: Usuario[] = [
  { id: 1, nombre: 'Fredy', email: 'fredy@mail.com' },
  { id: 2, nombre: 'Carlos', email: 'carlos@mail.com' },
  { id: 3, nombre: 'Ana', email: 'ana@mail.com' },
]

let siguienteId = 4

export function listarUsuarios(): Usuario[] {
  return usuarios.map((usuario) => ({ ...usuario }))
}

export function buscarUsuario(id: number): Usuario | undefined {
  const usuario = usuarios.find((item) => item.id === id)
  return usuario ? { ...usuario } : undefined
}

export function crearUsuario(datos: NuevoUsuario): Usuario {
  const usuario = { id: siguienteId, ...datos }
  siguienteId += 1
  usuarios.push(usuario)
  return { ...usuario }
}

export function eliminarUsuario(id: number): Usuario | undefined {
  const index = usuarios.findIndex((usuario) => usuario.id === id)
  if (index === -1) return undefined

  const [usuario] = usuarios.splice(index, 1)
  return { ...usuario }
}

export function parsearIdUsuario(value: string): number | undefined {
  if (!/^[1-9]\d*$/.test(value)) return undefined

  const id = Number(value)
  return Number.isSafeInteger(id) ? id : undefined
}
