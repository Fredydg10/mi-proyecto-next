import { render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'

vi.mock('next/link', () => ({
  default: ({
    href,
    children,
  }: {
    href: string
    children: React.ReactNode
  }) => <a href={href}>{children}</a>,
}))

import SidebarSlot from '../app/(admin)/dashboard/@sidebar/page'

it('apunta los enlaces del dashboard a rutas existentes', () => {
  render(<SidebarSlot />)

  expect(screen.getByRole('link', { name: 'Inicio' })).toHaveAttribute(
    'href',
    '/dashboard',
  )
  expect(screen.getByRole('link', { name: 'Perfil' })).toHaveAttribute(
    'href',
    '/perfil',
  )
  expect(screen.getByRole('link', { name: 'Configuración' })).toHaveAttribute(
    'href',
    '/configuracion',
  )
})
