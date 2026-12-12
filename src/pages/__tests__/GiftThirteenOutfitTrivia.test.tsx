import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../../App'
import { OUTFIT_TRIVIA_ROUNDS } from '../../data/outfitTrivia'
import { useBirthdayStore } from '../../store/useBirthdayStore'
import { celebrate } from '../../utils/confetti'

vi.mock('../../utils/confetti', () => ({
  celebrate: vi.fn(),
  BIRTHDAY_CONFETTI_COLORS: ['#D49A9E', '#EED6D8', '#C86D7C', '#FAF5F6'],
}))

function renderGift() {
  return render(
    <MemoryRouter initialEntries={['/regalo/13']}>
      <App />
    </MemoryRouter>,
  )
}

describe('Regalo 13 — Trivia de Outfits', () => {
  beforeEach(() => {
    localStorage.clear()
    useBirthdayStore.getState().resetProgress()
    useBirthdayStore.setState({
      openedBoxes: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
      unlockedUpTo: 13,
    })
    vi.mocked(celebrate).mockClear()
  })

  it('muestra solo el primer outfit con sus 3 opciones al montar /regalo/13', () => {
    renderGift()

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /adivina el momento del outfit/i,
      }),
    ).toBeInTheDocument()
    expect(screen.getByText(/outfit 1 de 3/i)).toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: /obtener outfit ganador/i }),
    ).not.toBeInTheDocument()

    const firstImg = screen.getByRole('img', { name: 'Outfit #1' })
    expect(firstImg).toBeInTheDocument()
    expect(firstImg.getAttribute('src')).toContain('outfit_1.jpg')

    expect(
      screen.queryByRole('img', { name: 'Outfit #2' }),
    ).not.toBeInTheDocument()
    expect(
      screen.queryByRole('img', { name: 'Outfit #3' }),
    ).not.toBeInTheDocument()

    const optionsGroup = screen.getByRole('group', {
      name: /opciones para outfit #1/i,
    })
    expect(within(optionsGroup).getAllByRole('button')).toHaveLength(3)

    const state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(13)
    expect(state.unlockedUpTo).toBe(14)
  })

  it('avanza secuencialmente del primer outfit al segundo y luego al tercero', async () => {
    const user = userEvent.setup()
    renderGift()

    const round1Options = within(
      screen.getByRole('group', { name: /opciones para outfit #1/i }),
    ).getAllByRole('button')
    await user.click(round1Options[0])

    expect(
      screen.getByText(OUTFIT_TRIVIA_ROUNDS[0].feedbackMessage),
    ).toBeInTheDocument()
    for (const button of round1Options) {
      expect(button).toBeDisabled()
    }

    await user.click(
      screen.getByRole('button', { name: /siguiente outfit/i }),
    )

    const secondImg = await screen.findByRole('img', { name: 'Outfit #2' })
    expect(secondImg.getAttribute('src')).toContain('outfit_2.jpg')
    expect(screen.getByText(/outfit 2 de 3/i)).toBeInTheDocument()
    expect(
      screen.queryByRole('img', { name: 'Outfit #1' }),
    ).not.toBeInTheDocument()

    const round2Options = within(
      screen.getByRole('group', { name: /opciones para outfit #2/i }),
    ).getAllByRole('button')
    await user.click(round2Options[1])

    await user.click(
      screen.getByRole('button', { name: /siguiente outfit/i }),
    )

    const thirdImg = await screen.findByRole('img', { name: 'Outfit #3' })
    expect(thirdImg.getAttribute('src')).toContain('outfit_3.jpg')
    expect(screen.getByText(/outfit 3 de 3/i)).toBeInTheDocument()
    expect(
      screen.queryByRole('img', { name: 'Outfit #2' }),
    ).not.toBeInTheDocument()
  })

  it('muestra el resumen final, guarda el puntaje en Zustand y permite jugar de nuevo', async () => {
    const user = userEvent.setup()
    renderGift()

    // Ronda 1: respuesta correcta (0)
    const r1Buttons = within(
      screen.getByRole('group', { name: /opciones para outfit #1/i }),
    ).getAllByRole('button')
    await user.click(r1Buttons[OUTFIT_TRIVIA_ROUNDS[0].correctIndex])
    await user.click(
      screen.getByRole('button', { name: /siguiente outfit/i }),
    )

    // Ronda 2: respuesta incorrecta
    const r2Buttons = within(
      await screen.findByRole('group', { name: /opciones para outfit #2/i }),
    ).getAllByRole('button')
    const wrongIndex = OUTFIT_TRIVIA_ROUNDS[1].correctIndex === 0 ? 1 : 0
    await user.click(r2Buttons[wrongIndex])
    await user.click(
      screen.getByRole('button', { name: /siguiente outfit/i }),
    )

    // Ronda 3: respuesta correcta (2)
    const r3Buttons = within(
      await screen.findByRole('group', { name: /opciones para outfit #3/i }),
    ).getAllByRole('button')
    await user.click(r3Buttons[OUTFIT_TRIVIA_ROUNDS[2].correctIndex])
    await user.click(
      screen.getByRole('button', { name: /ver resultado final/i }),
    )

    expect(
      await screen.findByRole('heading', { level: 2, name: /2 \/ 3 aciertos/i }),
    ).toBeInTheDocument()

    await user.click(
      screen.getByRole('button', { name: /obtener outfit ganador/i }),
    )

    const winnerModal = await screen.findByRole('dialog', {
      name: /outfit ganador/i,
    })

    expect(
      within(winnerModal).getByRole('img', {
        name: /outfit ganador de la trivia/i,
      }),
    ).toHaveAttribute('src', '../assets/gift-thirteen/winner_outfit.jpg')
    expect(
      within(winnerModal).getByText(/florecitas, encaje y toda la esencia/i),
    ).toBeInTheDocument()
    expect(
      within(winnerModal).getByRole('link', {
        name: /volver al calendario/i,
      }),
    ).toHaveAttribute('href', '/calendario')
    expect(
      within(winnerModal).queryByRole('button', {
        name: /cerrar outfit ganador/i,
      }),
    ).not.toBeInTheDocument()

    await user.keyboard('{Escape}')

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })

    expect(
      screen.getByRole('link', { name: /continuar al regalo 14/i }),
    ).toHaveAttribute('href', '/calendario')
    expect(celebrate).toHaveBeenCalledTimes(1)

    const state = useBirthdayStore.getState()
    expect(state.gamesProgress.outfitTrivia).toEqual({
      isCompleted: true,
      score: 2,
    })

    const persisted = JSON.parse(
      localStorage.getItem('anahi-birthday-progress-v1') ?? '{}',
    ) as {
      state?: {
        openedBoxes?: number[]
        unlockedUpTo?: number
        gamesProgress?: {
          outfitTrivia?: { isCompleted?: boolean; score?: number }
        }
      }
    }

    expect(persisted.state?.openedBoxes).toContain(13)
    expect(persisted.state?.unlockedUpTo).toBe(14)
    expect(persisted.state?.gamesProgress?.outfitTrivia).toEqual({
      isCompleted: true,
      score: 2,
    })

    // Probar botón "Jugar de nuevo"
    await user.click(screen.getByRole('button', { name: /jugar de nuevo/i }))

    expect(
      await screen.findByRole('img', { name: 'Outfit #1' }),
    ).toBeInTheDocument()
    expect(screen.getByText(/outfit 1 de 3/i)).toBeInTheDocument()
    expect(screen.queryByText(/0 \/ 3 aciertos/i)).not.toBeInTheDocument()
  })
})

