'use server'

import type { FormState } from '../_lib/form-state'

function getField(formData: FormData, name: string): string {
  const value = formData.get(name)
  return typeof value === 'string' ? value.trim() : ''
}

export async function guardarMensaje(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const nombre = getField(formData, 'nombre')
  const email = getField(formData, 'email')
  const mensaje = getField(formData, 'mensaje')

  if (!nombre || !email || !mensaje) {
    return { error: 'Todos los campos son requeridos' }
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: 'El email no es válido' }
  }

  console.info('Mensaje recibido mediante Server Action en modo demostración')
  return { exito: `¡Gracias ${nombre}! Tu mensaje fue recibido.` }
}
