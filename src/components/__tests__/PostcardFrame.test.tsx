import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { PostcardFrame } from '../PostcardFrame'

describe('PostcardFrame', () => {
  it('muestra el espacio reservado y el pie de postal manuscrito', () => {
    render(<PostcardFrame />)

    expect(
      screen.getByText(/espacio reservado para nuestra postal/i),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/capítulo 1: el bus hacia la ecuatoriana/i),
    ).toBeInTheDocument()
  })

  it('renderiza la foto con recorte cuadrado cuando recibe imageUrl', () => {
    render(<PostcardFrame imageUrl="/postal.jpg" alt="La primera vez" />)

    const image = screen.getByRole('img', { name: /la primera vez/i })
    expect(image).toHaveAttribute('src', '/postal.jpg')
    expect(image).toHaveClass('object-cover')
    expect(image.parentElement).toHaveClass('aspect-square')
    expect(
      screen.queryByText(/espacio reservado para nuestra postal/i),
    ).not.toBeInTheDocument()
  })
})
