import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../../App'
import { useBirthdayStore } from '../../store/useBirthdayStore'
import { celebrate } from '../../utils/confetti'

vi.mock('../../utils/confetti', () => ({
  celebrate: vi.fn(),
  BIRTHDAY_CONFETTI_COLORS: ['#D49A9E', '#EED6D8', '#C86D7C', '#FAF5F6'],
}))

vi.mock('react-jigsaw-puzzle', () => ({
  JigsawPuzzle: ({
    imageSrc,
    rows,
    columns,
    onSolved,
  }: {
    imageSrc: string
    rows?: number
    columns?: number
    onSolved?: () => void
  }) => (
    <div
      data-testid="mock-jigsaw-puzzle"
      data-image-src={imageSrc}
      data-rows={rows}
      data-columns={columns}
    >
      <button type="button" onClick={onSolved}>
        Simular resolución del rompecabezas
      </button>
    </div>
  ),
}))

function renderGift() {
  return render(
    <MemoryRouter initialEntries={['/regalo/16']}>
      <App />
    </MemoryRouter>,
  )
}

describe('Regalo 16 — Rompecabezas', () => {
  beforeEach(() => {
    localStorage.clear()
    useBirthdayStore.getState().resetProgress()
    useBirthdayStore.setState({
      openedBoxes: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
      unlockedUpTo: 16,
    })
    vi.mocked(celebrate).mockClear()
  })

  it('registra la casilla 16, desbloquea la 17 y renderiza el rompecabezas con gift_sixteen.jpg', () => {
    renderGift()

    expect(screen.getByText(/regalo #16 • rompecabezas/i)).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 1, name: /arma nuestro recuerdo/i }),
    ).toBeInTheDocument()

    const puzzle = screen.getByTestId('mock-jigsaw-puzzle')
    expect(puzzle.getAttribute('data-image-src')).toContain('gift_sixteen.jpg')
    expect(puzzle).toHaveAttribute('data-rows', '3')
    expect(puzzle).toHaveAttribute('data-columns', '3')

    const state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(16)
    expect(state.unlockedUpTo).toBe(17)

    const persisted = JSON.parse(
      localStorage.getItem('anahi-birthday-progress-v1') ?? '{}',
    ) as {
      state?: { openedBoxes?: number[]; unlockedUpTo?: number }
    }
    expect(persisted.state?.openedBoxes).toContain(16)
    expect(persisted.state?.unlockedUpTo).toBe(17)
  })

  it('muestra y oculta la imagen de referencia sin desmontar el tablero', async () => {
    const user = userEvent.setup()
    renderGift()

    expect(
      screen.queryByRole('img', {
        name: /vista previa de referencia del rompecabezas/i,
      }),
    ).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /ver referencia/i }))

    const refImg = await screen.findByRole('img', {
      name: /vista previa de referencia del rompecabezas/i,
    })
    expect(refImg.getAttribute('src')).toContain('gift_sixteen.jpg')
    expect(screen.getByTestId('mock-jigsaw-puzzle')).toBeInTheDocument()

    await user.click(
      screen.getByRole('button', { name: /ocultar referencia/i }),
    )

    await waitFor(() => {
      expect(
        screen.queryByRole('img', {
          name: /vista previa de referencia del rompecabezas/i,
        }),
      ).not.toBeInTheDocument()
    })
    expect(screen.getByTestId('mock-jigsaw-puzzle')).toBeInTheDocument()
  })

  it('celebra, persiste la victoria y habilita Continuar al Regalo 17 al resolver', async () => {
    const user = userEvent.setup()
    renderGift()

    await user.click(
      screen.getByRole('button', {
        name: /simular resolución del rompecabezas/i,
      }),
    )

    expect(
      await screen.findByRole('heading', {
        level: 2,
        name: /¡rompecabezas completado!/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: /continuar al regalo 17/i }),
    ).toHaveAttribute('href', '/calendario')
    expect(celebrate).toHaveBeenCalledTimes(1)
    expect(useBirthdayStore.getState().gamesProgress.puzzle.isSolved).toBe(true)

    await user.click(screen.getByRole('button', { name: /volver a armar/i }))

    expect(
      await screen.findByTestId('mock-jigsaw-puzzle'),
    ).toBeInTheDocument()
    expect(useBirthdayStore.getState().gamesProgress.puzzle.isSolved).toBe(
      false,
    )
  })
})
