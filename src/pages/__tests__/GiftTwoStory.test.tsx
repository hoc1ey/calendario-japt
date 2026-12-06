import { act, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../../App'
import { useBirthdayStore } from '../../store/useBirthdayStore'

vi.mock('../../utils/confetti', () => ({
  celebrate: vi.fn(),
  BIRTHDAY_CONFETTI_COLORS: ['#D49A9E', '#EED6D8', '#C86D7C', '#FAF5F6'],
}))

function renderGift() {
  return render(
    <MemoryRouter initialEntries={['/regalo/2']}>
      <App />
    </MemoryRouter>,
  )
}

describe('Regalo 2 — La primera vez que te vi', () => {
  beforeEach(() => {
    localStorage.clear()
    useBirthdayStore.getState().resetProgress()
  })

  it('renderiza el encabezado, la postal y la carta sin emojis', () => {
    act(() => useBirthdayStore.setState({ unlockedUpTo: 2 }))
    renderGift()

    expect(
      screen.getByText(/recuerdo #02 • origen de la amistad/i),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /la primera vez que te vi/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('img', { name: /nuestra postal del primer día/i }),
    ).toHaveAttribute('src', '/assets/gift_two.jpg')
    expect(
      screen.getByText(/capítulo 1: el bus hacia la ecuatoriana/i),
    ).toBeInTheDocument()

    const letter = screen.getByRole('article', {
      name: /la primera vez que te vi/i,
    })
    expect(letter).toHaveTextContent(/querida josselyn anahí/i)
    expect(letter).toHaveTextContent(
      /de todos los chicos de los que me enamoré/i,
    )
    expect(letter).toHaveTextContent(/ridetel/i)
    expect(letter).toHaveTextContent(/matheo/i)
    expect(letter).toHaveTextContent(/la ecuatoriana/i)
    expect(letter).toHaveTextContent(/contrato vitalicio/i)

    const thoughts = within(letter).getByRole('list')
    expect(within(thoughts).getAllByRole('listitem')).toHaveLength(2)

    expect(document.body.textContent).not.toMatch(/\p{Extended_Pictographic}/u)
  })

  it('marca la casilla 2 como abierta y desbloquea la 3 al visitarla', async () => {
    act(() =>
      useBirthdayStore.setState({ openedBoxes: [1], unlockedUpTo: 2 }),
    )
    renderGift()

    await waitFor(() => {
      const state = useBirthdayStore.getState()
      expect(state.openedBoxes).toContain(2)
      expect(state.unlockedUpTo).toBe(3)
    })
  })

  it('permite volver al calendario desde la carta', async () => {
    const user = userEvent.setup()
    act(() => useBirthdayStore.setState({ unlockedUpTo: 2 }))
    renderGift()

    await user.click(
      screen.getAllByRole('link', { name: /volver al calendario/i })[0],
    )

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /tu calendario de 24 casillas/i,
      }),
    ).toBeInTheDocument()
  })
})
