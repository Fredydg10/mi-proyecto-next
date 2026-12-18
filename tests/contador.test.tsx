import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Contador from '../app/components/Contador'

describe('Contador', () => {
  it('muestra el valor inicial y permite incrementarlo y reducirlo', () => {
    render(<Contador />)

    expect(screen.getByRole('heading', { name: 'Contador: 0' })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: '+1' }))
    expect(screen.getByRole('heading', { name: 'Contador: 1' })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: '-1' }))
    expect(screen.getByRole('heading', { name: 'Contador: 0' })).toBeInTheDocument()
  })
})
