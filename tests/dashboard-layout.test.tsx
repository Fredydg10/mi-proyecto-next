import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import DashboardLayout from '../app/(admin)/dashboard/layout'

it('muestra el contenido del dashboard con texto negro sobre fondo claro', () => {
  render(
    <DashboardLayout sidebar={<aside />} analytics={<section />}>
      <p>Contenido del dashboard</p>
    </DashboardLayout>,
  )

  const main = screen.getByRole('main')
  const styles = getComputedStyle(main)

  expect(styles.color).toBe('rgb(23, 23, 23)')
  expect(styles.backgroundColor).toBe('rgb(255, 255, 255)')
})
