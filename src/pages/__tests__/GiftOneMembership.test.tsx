import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { toPng } from 'html-to-image'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../../App'
import { useBirthdayStore } from '../../store/useBirthdayStore'

vi.mock('../../utils/confetti', () => ({
  celebrate: vi.fn(),
  BIRTHDAY_CONFETTI_COLORS: ['#D49A9E', '#EED6D8', '#C86D7C', '#FAF5F6'],
}))

vi.mock('html-to-image', () => ({
  toPng: vi.fn().mockResolvedValue('data:image/png;base64,dGVzdA=='),
}))

function renderGift() {
  return render(
    <MemoryRouter initialEntries={['/regalo/1']}>
      <App />
    </MemoryRouter>,
  )
}

describe('Regalo 1 — Membresía VIP del Daily Chat', () => {
  let anchorClickSpy: ReturnType<typeof vi.spyOn>

  beforeEach(() => {
    localStorage.clear()
    useBirthdayStore.getState().resetProgress()
    vi.mocked(toPng).mockClear()
    anchorClickSpy = vi
      .spyOn(HTMLAnchorElement.prototype, 'click')
      .mockImplementation(() => {})
  })

  afterEach(() => {
    anchorClickSpy.mockRestore()
  })

  it('renderiza la credencial, el rango y los 7 privilegios sin emojis', () => {
    renderGift()

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /club exclusivo del "daily chat"/i,
      }),
    ).toBeInTheDocument()

    expect(screen.getByText(/nivel color miel intimidante/i)).toBeInTheDocument()
    expect(screen.getByText(/1 de 1/i)).toBeInTheDocument()
    expect(screen.getByText(/cláusula final/i)).toBeInTheDocument()

    const privileges = screen.getByRole('list', {
      name: /privilegios exclusivos/i,
    })
    expect(within(privileges).getAllByRole('listitem')).toHaveLength(7)
    expect(privileges).toHaveTextContent(/audios interminables/i)
    expect(privileges).toHaveTextContent(/consultoría de estilo oficial/i)

    expect(document.body.textContent).not.toMatch(/\p{Extended_Pictographic}/u)
  })

  it('marca la casilla 1 como abierta y desbloquea la 2 al visitarla', async () => {
    renderGift()

    await waitFor(() => {
      const state = useBirthdayStore.getState()
      expect(state.openedBoxes).toContain(1)
      expect(state.unlockedUpTo).toBe(2)
    })
  })

  it('genera la imagen PNG al guardar la credencial', async () => {
    const user = userEvent.setup()
    renderGift()

    await user.click(
      screen.getByRole('button', { name: /guardar mi credencial vip/i }),
    )

    await waitFor(() => expect(toPng).toHaveBeenCalledTimes(1))
    expect(toPng).toHaveBeenCalledWith(expect.anything(), { pixelRatio: 2 })
  })

  it('ofrece continuar al calendario con la casilla 2 desbloqueada', async () => {
    const user = userEvent.setup()
    renderGift()

    await user.click(
      screen.getByRole('link', {
        name: /continuar al calendario \(casilla 2 desbloqueada\)/i,
      }),
    )

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /tu calendario de 24 casillas/i,
      }),
    ).toBeInTheDocument()
  })
})
