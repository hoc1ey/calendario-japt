import { render, screen, within } from '@testing-library/react'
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

function renderGift() {
  return render(
    <MemoryRouter initialEntries={['/regalo/15']}>
      <App />
    </MemoryRouter>,
  )
}

describe('Regalo 15 — Tu Superhéroe Secreto', () => {
  beforeEach(() => {
    localStorage.clear()
    useBirthdayStore.getState().resetProgress()
    useBirthdayStore.setState({
      openedBoxes: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
      unlockedUpTo: 15,
    })
    vi.mocked(celebrate).mockClear()
  })

  it('muestra la pregunta 1 de 5 y marca la casilla 15 sin desbloquear la 16 al entrar', () => {
    renderGift()

    expect(
      screen.getByText(/regalo #15 • identidad secreta/i),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 1, name: /tu superhéroe secreto/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /¿qué superpoder te gustaría tener\?/i,
      }),
    ).toBeInTheDocument()

    const optionsGroup = screen.getByRole('group', {
      name: /opciones para la pregunta 1/i,
    })
    expect(within(optionsGroup).getAllByRole('button')).toHaveLength(3)

    const state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(15)
    expect(state.unlockedUpTo).toBe(15)
    expect(celebrate).not.toHaveBeenCalled()
  })

  it('completa las 5 preguntas, revela a Verdad-Jaja, celebra y desbloquea la casilla 16', async () => {
    const user = userEvent.setup()
    renderGift()

    for (let questionNumber = 1; questionNumber <= 5; questionNumber += 1) {
      const optionsGroup = await screen.findByRole('group', {
        name: new RegExp(`opciones para la pregunta ${questionNumber}`, 'i'),
      })
      const buttons = within(optionsGroup).getAllByRole('button')
      await user.click(buttons[1])
    }

    expect(
      await screen.findByRole('heading', { level: 2, name: /verdad-jaja/i }),
    ).toBeInTheDocument()
    expect(screen.getByText(/la cazadora de excusas/i)).toBeInTheDocument()
    expect(
      screen.getByRole('img', { name: /ilustración de verdad-jaja/i }),
    ).toHaveAttribute('src', '/assets/gift-fifteen/superpoder-2.png')
    expect(
      screen.getByRole('link', {
        name: /continuar al calendario \(casilla 16 desbloqueada\)/i,
      }),
    ).toHaveAttribute('href', '/calendario')
    expect(celebrate).toHaveBeenCalledTimes(1)

    const state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(15)
    expect(state.unlockedUpTo).toBe(16)

    const persisted = JSON.parse(
      localStorage.getItem('anahi-birthday-progress-v1') ?? '{}',
    ) as {
      state?: { openedBoxes?: number[]; unlockedUpTo?: number }
    }
    expect(persisted.state?.openedBoxes).toContain(15)
    expect(persisted.state?.unlockedUpTo).toBe(16)
  })

  it('resuelve empates con prioridad estratega > detectora > estilo y permite reiniciar', async () => {
    const user = userEvent.setup()
    renderGift()

    // 2 estratega (0), 2 detectora (1), 1 estilo (2) -> Coco-Radar
    const choices = [0, 1, 0, 1, 2]
    for (let index = 0; index < choices.length; index += 1) {
      const optionsGroup = await screen.findByRole('group', {
        name: new RegExp(`opciones para la pregunta ${index + 1}`, 'i'),
      })
      const buttons = within(optionsGroup).getAllByRole('button')
      await user.click(buttons[choices[index]])
    }

    expect(
      await screen.findByRole('heading', { level: 2, name: /coco-radar/i }),
    ).toBeInTheDocument()
    expect(screen.getByText(/la estratega imparable/i)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /reiniciar test/i }))

    expect(
      await screen.findByRole('heading', {
        level: 2,
        name: /¿qué superpoder te gustaría tener\?/i,
      }),
    ).toBeInTheDocument()
  })
})
