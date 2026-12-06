import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../../App'
import {
  CROSSWORD_STORAGE_KEY,
  CROSSWORD_WORDS,
  getCrosswordCellKey,
} from '../../data/crossword'
import { useBirthdayStore } from '../../store/useBirthdayStore'
import { celebrate } from '../../utils/confetti'

vi.mock('../../utils/confetti', () => ({
  celebrate: vi.fn(),
  BIRTHDAY_CONFETTI_COLORS: ['#D49A9E', '#EED6D8', '#C86D7C', '#FAF5F6'],
}))

function renderGift() {
  return render(
    <MemoryRouter initialEntries={['/regalo/7']}>
      <App />
    </MemoryRouter>,
  )
}

function renderCalendar() {
  return render(
    <MemoryRouter initialEntries={['/calendario']}>
      <App />
    </MemoryRouter>,
  )
}

function getCellInput(row: number, col: number) {
  return screen.getByRole('textbox', {
    name: `Fila ${row + 1}, columna ${col + 1}`,
  }) as HTMLInputElement
}

function fillCrossword() {
  for (const word of CROSSWORD_WORDS) {
    for (let index = 0; index < word.answer.length; index += 1) {
      const cell = word.cells[index]
      const input = getCellInput(cell.row, cell.col)

      if (input.value === word.answer[index]) {
        continue
      }

      fireEvent.change(input, {
        target: { value: word.answer[index] },
      })
    }
  }
}

describe('Regalo 7 — Crucigrama de Nuestros Chats', () => {
  beforeEach(() => {
    localStorage.clear()
    useBirthdayStore.getState().resetProgress()
    vi.mocked(celebrate).mockClear()
  })

  it('marca la casilla 7 como abierta sin desbloquear el Regalo 8 al entrar', async () => {
    renderGift()

    await waitFor(() => {
      const state = useBirthdayStore.getState()
      expect(state.openedBoxes).toContain(7)
      expect(state.unlockedUpTo).toBe(7)
    })

    expect(
      screen.queryByRole('link', { name: /continuar al regalo 8/i }),
    ).not.toBeInTheDocument()
    expect(screen.getByText(/0 \/ 10 palabras/i)).toBeInTheDocument()
    expect(
      screen.getByRole('button', {
        name: /completa las 10 palabras para desbloquear el regalo 8/i,
      }),
    ).toBeDisabled()

    const persisted = JSON.parse(
      localStorage.getItem('anahi-birthday-progress-v1') ?? '{}',
    ) as {
      state?: { openedBoxes?: number[]; unlockedUpTo?: number }
    }

    expect(persisted.state?.openedBoxes).toContain(7)
    expect(persisted.state?.unlockedUpTo).toBe(7)
    expect(celebrate).not.toHaveBeenCalled()
  })

  it('no desbloquea el Regalo 8 al abrir la casilla 7 desde el calendario', async () => {
    const user = userEvent.setup()
    useBirthdayStore.setState({
      openedBoxes: [1, 2, 3, 4, 5, 6],
      unlockedUpTo: 7,
    })

    renderCalendar()

    await user.click(screen.getByRole('link', { name: /abrir casilla 7/i }))

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /crucigrama de nuestros chats/i,
      }),
    ).toBeInTheDocument()

    await waitFor(() => {
      const state = useBirthdayStore.getState()
      expect(state.openedBoxes).toContain(7)
      expect(state.unlockedUpTo).toBe(7)
    })
  })

  it('actualiza el tablero y guarda cada letra en localStorage', async () => {
    const user = userEvent.setup()
    const { unmount } = renderGift()
    const firstCell = getCellInput(0, 3)

    await user.click(firstCell)
    await user.keyboard('C')

    expect(firstCell).toHaveValue('C')

    await waitFor(() => {
      const stored = JSON.parse(
        localStorage.getItem(CROSSWORD_STORAGE_KEY) ?? '{}',
      ) as {
        cells?: Record<string, string>
        isSolved?: boolean
      }

      expect(stored.cells?.[getCrosswordCellKey(0, 3)]).toBe('C')
      expect(stored.isSolved).toBe(false)
    })

    unmount()
    renderGift()

    expect(getCellInput(0, 3)).toHaveValue('C')
    expect(useBirthdayStore.getState().unlockedUpTo).toBe(7)
  })

  it('marca pistas completas y permite comprobar letras correctas e incorrectas', async () => {
    const user = userEvent.setup()
    renderGift()

    await user.click(
      screen.getByRole('button', { name: /pista 1 horizontal/i }),
    )

    await waitFor(() => expect(getCellInput(0, 3)).toHaveFocus())

    await user.keyboard('C')
    await user.click(screen.getByRole('button', { name: /^comprobar$/i }))

    expect(
      screen.getByText(/todo lo escrito está impecable: 1 letra correcta/i),
    ).toBeInTheDocument()

    await user.click(getCellInput(0, 4))
    await user.keyboard('X')
    await user.click(screen.getByRole('button', { name: /^comprobar$/i }))

    expect(
      screen.getByText(/1 letra correcta y 1 por corregir/i),
    ).toBeInTheDocument()
    expect(getCellInput(0, 4)).toHaveAttribute('aria-invalid', 'true')
  })

  it('celebra las 10 palabras, desbloquea el Regalo 8 y habilita el continuar', async () => {
    renderGift()
    fillCrossword()

    await waitFor(() => {
      const state = useBirthdayStore.getState()
      expect(state.unlockedUpTo).toBe(8)
      expect(state.openedBoxes).toContain(7)
      expect(state.gamesProgress.crossword.isSolved).toBe(true)
    })

    const continueLink = await screen.findByRole('link', {
      name: /continuar al regalo 8/i,
    })

    expect(continueLink).toHaveAttribute('href', '/calendario')
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /¡completado! ya puedes abrir el regalo 8/i,
      }),
    ).toBeInTheDocument()
    expect(celebrate).toHaveBeenCalledTimes(1)
  })
})
