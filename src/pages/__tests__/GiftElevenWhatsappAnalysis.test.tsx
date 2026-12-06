import { act, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../../App'
import { useBirthdayStore } from '../../store/useBirthdayStore'
import { celebrate } from '../../utils/confetti'

vi.mock('../../utils/confetti', () => ({
  celebrate: vi.fn(),
  BIRTHDAY_CONFETTI_COLORS: ['#D49A9E', '#EED6D8', '#C86D7C', '#FAF5F6'],
}))

function renderGift() {
  return render(
    <MemoryRouter initialEntries={['/regalo/11']}>
      <App />
    </MemoryRouter>,
  )
}

function startAnalysis() {
  fireEvent.click(
    screen.getByRole('button', {
      name: /analizar personalidad basada en conversaciones/i,
    }),
  )
}

describe('Regalo 11 — Analizador de Personalidad por WhatsApp', () => {
  beforeEach(() => {
    localStorage.clear()
    useBirthdayStore.getState().resetProgress()
    vi.mocked(celebrate).mockClear()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('muestra la pantalla inicial y el botón para iniciar el análisis', () => {
    renderGift()

    expect(
      screen.getByRole('heading', { level: 1, name: /¿quién ganó el chat\?/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/casilla 11 • laboratorio de chats/i),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/analizador de personalidad joss vs\. josé/i),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', {
        name: /analizar personalidad basada en conversaciones/i,
      }),
    ).toBeEnabled()

    const state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(11)
    expect(state.unlockedUpTo).toBe(11)
    expect(state.gamesProgress.whatsappAnalysis.isCompleted).toBe(false)
    expect(
      screen.queryByRole('link', { name: /continuar al regalo 12/i }),
    ).not.toBeInTheDocument()
  })

  it('ejecuta la carga de 7 segundos con mensajes cambiantes y muestra las 5 estadísticas', () => {
    vi.useFakeTimers()
    renderGift()
    startAnalysis()

    expect(
      screen.getByRole('progressbar', {
        name: /progreso del análisis de whatsapp/i,
      }),
    ).toHaveAttribute('aria-valuenow', '0')
    expect(
      screen.getByText(/analizando comportamiento y niveles de drama/i),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: /analizando conversaciones/i }),
    ).toBeDisabled()

    act(() => {
      vi.advanceTimersByTime(1500)
    })

    expect(
      screen.getByText(/contabilizando quién dice .*no soy grosera\/grosero/i),
    ).toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(5500)
    })

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /el veredicto del chat/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/drama y .*odiosidad.* de mentirita/i),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/envío de multimedia, stickers y media omitted/i),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/risas y expresiones en el chat/i),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/debate de .*quién tiene la razón/i),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/cercanía y cuidado cotidiano/i),
    ).toBeInTheDocument()
    expect(screen.getAllByText('José').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Joss').length).toBeGreaterThan(0)
    expect(
      screen.getByRole('button', { name: /volver a analizar/i }),
    ).toBeEnabled()
  })

  it('al completar el análisis actualiza unlockedUpTo a 12 y habilita el avance', () => {
    vi.useFakeTimers()
    renderGift()
    startAnalysis()

    act(() => {
      vi.advanceTimersByTime(7000)
    })

    const state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(11)
    expect(state.unlockedUpTo).toBe(12)
    expect(state.gamesProgress.whatsappAnalysis.isCompleted).toBe(true)
    expect(celebrate).toHaveBeenCalledTimes(1)

    const continueLink = screen.getByRole('link', {
      name: /continuar al regalo 12/i,
    })
    expect(continueLink).toHaveAttribute('href', '/calendario')

    const persisted = JSON.parse(
      localStorage.getItem('anahi-birthday-progress-v1') ?? '{}',
    ) as {
      state?: {
        openedBoxes?: number[]
        unlockedUpTo?: number
        gamesProgress?: { whatsappAnalysis?: { isCompleted?: boolean } }
      }
    }

    expect(persisted.state?.openedBoxes).toContain(11)
    expect(persisted.state?.unlockedUpTo).toBe(12)
    expect(
      persisted.state?.gamesProgress?.whatsappAnalysis?.isCompleted,
    ).toBe(true)
  })
})
