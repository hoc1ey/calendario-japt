import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../../App'
import {
  GIFT_22_LETTER,
  GIFT_22_REACTIONS,
  GIFT_22_WARNING,
} from '../../data/giftTwentyTwo'
import { useBirthdayStore } from '../../store/useBirthdayStore'
import { celebrate } from '../../utils/confetti'

vi.mock('../../utils/confetti', () => ({
  celebrate: vi.fn(),
  BIRTHDAY_CONFETTI_COLORS: ['#D49A9E', '#EED6D8', '#C86D7C', '#FAF5F6'],
}))

const playMock = vi.fn()
const pauseMock = vi.fn()

function renderRoute(route: string) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  )
}

function readPersistedState() {
  return JSON.parse(
    localStorage.getItem('anahi-birthday-progress-v1') ?? '{}',
  ) as {
    state?: {
      openedBoxes?: number[]
      unlockedUpTo?: number
    }
  }
}

async function openLetterWithPromise() {
  const user = userEvent.setup()

  await user.click(
    screen.getByRole('checkbox', { name: GIFT_22_WARNING.promise }),
  )
  await user.click(
    screen.getByRole('button', { name: GIFT_22_WARNING.actionLabel }),
  )

  return user
}

describe('Regalo 22 — Carta con Alerta de Cursilería', () => {
  beforeEach(() => {
    localStorage.clear()
    useBirthdayStore.getState().resetProgress()
    useBirthdayStore.setState({
      openedBoxes: Array.from({ length: 21 }, (_, index) => index + 1),
      unlockedUpTo: 22,
    })
    vi.mocked(celebrate).mockClear()

    playMock.mockReset()
    playMock.mockResolvedValue(undefined)
    pauseMock.mockReset()

    vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(playMock)
    vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(pauseMock)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('muestra la advertencia y mantiene el botón deshabilitado hasta firmar la promesa', async () => {
    const user = userEvent.setup()
    renderRoute('/regalo/22')

    expect(
      screen.getByText(GIFT_22_WARNING.eyebrow),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: GIFT_22_WARNING.title,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(GIFT_22_WARNING.message),
    ).toBeInTheDocument()

    const openButton = screen.getByRole('button', {
      name: GIFT_22_WARNING.actionLabel,
    })
    const promiseCheckbox = screen.getByRole('checkbox', {
      name: GIFT_22_WARNING.promise,
    })

    expect(promiseCheckbox).not.toBeChecked()
    expect(openButton).toBeDisabled()
    expect(useBirthdayStore.getState().openedBoxes).not.toContain(22)
    expect(useBirthdayStore.getState().unlockedUpTo).toBe(22)

    await user.click(promiseCheckbox)

    expect(promiseCheckbox).toBeChecked()
    expect(openButton).toBeEnabled()
    expect(useBirthdayStore.getState().openedBoxes).not.toContain(22)
  })

  it('abre la carta, la firma José Emanuel y desbloquea la casilla 23', async () => {
    renderRoute('/regalo/22')

    await openLetterWithPromise()

    expect(
      await screen.findByTestId('gift-22-letter'),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /para josselyn anahí/i,
      }),
    ).toBeInTheDocument()

    GIFT_22_LETTER.paragraphs.forEach((paragraph) => {
      expect(screen.getByText(paragraph)).toBeInTheDocument()
    })

    expect(screen.getByText(GIFT_22_LETTER.signOff)).toBeInTheDocument()
    expect(screen.getByText(GIFT_22_LETTER.signature)).toBeInTheDocument()

    const state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(22)
    expect(state.unlockedUpTo).toBe(23)

    const persisted = readPersistedState()
    expect(persisted.state?.openedBoxes).toContain(22)
    expect(persisted.state?.unlockedUpTo).toBe(23)
  })

  it('dispara confeti y responde a cada reacción oficial, y continúa al calendario', async () => {
    renderRoute('/regalo/22')

    const user = await openLetterWithPromise()

    GIFT_22_REACTIONS.forEach((reaction) => {
      expect(
        screen.getByRole('button', { name: reaction.label }),
      ).toBeInTheDocument()
    })

    for (const [index, reaction] of GIFT_22_REACTIONS.entries()) {
      await user.click(
        screen.getByRole('button', { name: reaction.label }),
      )

      expect(celebrate).toHaveBeenCalledTimes(index + 1)
      expect(screen.getByText(reaction.response)).toBeInTheDocument()
      expect(
        screen.getByRole('button', { name: reaction.label }),
      ).toHaveAttribute('aria-pressed', 'true')
    }

    await user.click(
      screen.getByRole('link', { name: /continuar al regalo 23/i }),
    )

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /tu calendario de 24 casillas/i,
      }),
    ).toBeInTheDocument()
    expect(useBirthdayStore.getState().openedBoxes).toContain(22)
    expect(useBirthdayStore.getState().unlockedUpTo).toBe(23)
  })

  it('activa y pausa la música ambiental de la carta', async () => {
    const user = userEvent.setup()
    renderRoute('/regalo/22')

    await user.click(
      screen.getByRole('checkbox', { name: GIFT_22_WARNING.promise }),
    )
    await user.click(
      screen.getByRole('button', { name: GIFT_22_WARNING.actionLabel }),
    )

    const activateButton = await screen.findByRole('button', {
      name: /activar música ambiental/i,
    })

    await user.click(activateButton)

    expect(playMock).toHaveBeenCalledTimes(1)
    expect(
      screen.getByRole('button', {
        name: /pausar música ambiental/i,
      }),
    ).toHaveAttribute('aria-pressed', 'true')

    await user.click(
      screen.getByRole('button', {
        name: /pausar música ambiental/i,
      }),
    )

    expect(pauseMock).toHaveBeenCalledTimes(1)
    expect(
      screen.getByRole('button', {
        name: /activar música ambiental/i,
      }),
    ).toHaveAttribute('aria-pressed', 'false')
  })

  it('expone la casilla 22 en el calendario sin marcarla antes de abrir la carta', async () => {
    const user = userEvent.setup()
    renderRoute('/calendario')

    const boxTwentyTwo = screen.getByRole('link', {
      name: /^abrir casilla 22$/i,
    })

    expect(boxTwentyTwo).toHaveAttribute('href', '/regalo/22')

    await user.click(boxTwentyTwo)

    expect(
      await screen.findByRole('heading', {
        level: 2,
        name: GIFT_22_WARNING.title,
      }),
    ).toBeInTheDocument()
    expect(useBirthdayStore.getState().openedBoxes).not.toContain(22)
  })
})
