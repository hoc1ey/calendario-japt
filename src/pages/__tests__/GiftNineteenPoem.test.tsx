import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../../App'
import { useBirthdayStore } from '../../store/useBirthdayStore'
import { celebrate } from '../../utils/confetti'

vi.mock('../../utils/confetti', () => ({
  celebrate: vi.fn(),
  BIRTHDAY_CONFETTI_COLORS: ['#D49A9E', '#EED6D8', '#C86D7C', '#FAF5F6'],
}))

const playMock = vi.fn()
const pauseMock = vi.fn()

function renderGift() {
  return render(
    <MemoryRouter initialEntries={['/regalo/19']}>
      <App />
    </MemoryRouter>,
  )
}

describe('Regalo 19 — Poema en Voz y Letra', () => {
  beforeEach(() => {
    localStorage.clear()
    useBirthdayStore.getState().resetProgress()
    useBirthdayStore.setState({
      openedBoxes: Array.from({ length: 18 }, (_, index) => index + 1),
      unlockedUpTo: 19,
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

  it('desbloquea la casilla 20, celebra la primera visita y muestra el GIF vertical', () => {
    renderGift()

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /un poema para escuchar y guardar/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/regalo #19 • poema en voz y letra/i),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/tómate un respiro, dale play a la voz y léelo despacio/i),
    ).toBeInTheDocument()

    const gif = screen.getByRole('img', {
      name: /animación vertical casilla 19/i,
    })
    expect(gif).toHaveAttribute('src', '../assets/gift-nineteen/gif.gif')

    const state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(19)
    expect(state.unlockedUpTo).toBe(20)
    expect(celebrate).toHaveBeenCalledTimes(1)

    const persisted = JSON.parse(
      localStorage.getItem('anahi-birthday-progress-v1') ?? '{}',
    ) as {
      state?: { openedBoxes?: number[]; unlockedUpTo?: number }
    }

    expect(persisted.state?.openedBoxes).toContain(19)
    expect(persisted.state?.unlockedUpTo).toBe(20)
  })

  it('apunta al mp3 del poema y alterna entre reproducir y pausar', async () => {
    const user = userEvent.setup()
    renderGift()

    const audio = document.querySelector('audio')

    expect(audio).not.toBeNull()
    expect(audio).toHaveAttribute(
      'src',
      '../assets/gift-nineteen/audio.mp3',
    )
    expect(audio).toHaveAttribute('preload', 'metadata')

    const playButton = screen.getByRole('button', {
      name: /reproducir poema en audio/i,
    })

    await user.click(playButton)

    expect(playMock).toHaveBeenCalledTimes(1)
    expect(playButton).toHaveAttribute('aria-pressed', 'true')

    const pauseButton = screen.getByRole('button', {
      name: /pausar poema en audio/i,
    })

    await user.click(pauseButton)

    expect(pauseMock).toHaveBeenCalledTimes(1)
    expect(
      screen.getByRole('button', {
        name: /reproducir poema en audio/i,
      }),
    ).toHaveAttribute('aria-pressed', 'false')
  })

  it('muestra el poema escrito completo y el botón de regreso navega al calendario', async () => {
    const user = userEvent.setup()
    renderGift()

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /poema para cuando el día pesa/i,
      }),
    ).toBeInTheDocument()

    const poem = screen.getByTestId('gift-19-poem')
    const stanzas = Array.from(poem.querySelectorAll('p')).filter((paragraph) =>
      paragraph.textContent?.includes('\n'),
    )

    expect(stanzas).toHaveLength(4)

    const expectedStanzaStarts = [
      /hay días que se cuelan por la ventana/i,
      /si preguntas por nosotros/i,
      /que no te asuste el ruido de la prisa/i,
      /cuando la duda se siente a tu lado/i,
    ]

    expectedStanzaStarts.forEach((pattern, index) => {
      expect(stanzas[index]).toHaveTextContent(pattern)
    })

    expect(poem).toHaveTextContent(
      /para anahí, mi persona favorita en cualquier universo/i,
    )

    const continueLink = screen.getByRole('link', {
      name: /continuar al regalo 20/i,
    })
    expect(continueLink).toHaveAttribute('href', '/calendario')

    const backLinks = screen.getAllByRole('link', {
      name: /volver al calendario/i,
    })
    expect(backLinks.length).toBeGreaterThan(0)

    await user.click(backLinks[backLinks.length - 1])

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /tu calendario de 24 casillas/i,
      }),
    ).toBeInTheDocument()
  })

  it('muestra un marco de respaldo si el GIF falta y avisa si el audio no carga', () => {
    renderGift()

    fireEvent.error(
      screen.getByRole('img', {
        name: /animación vertical casilla 19/i,
      }),
    )

    expect(
      screen.getByRole('img', {
        name: /marco de respaldo de la animación vertical/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/la animación todavía se está revelando/i),
    ).toBeInTheDocument()

    const audio = document.querySelector('audio') as HTMLAudioElement
    fireEvent.error(audio)

    expect(
      screen.getByText(/la voz todavía se está preparando/i),
    ).toBeInTheDocument()
  })

  it('no vuelve a celebrar al revisitar el poema', () => {
    const firstVisit = renderGift()

    firstVisit.unmount()
    vi.mocked(celebrate).mockClear()

    renderGift()

    expect(celebrate).not.toHaveBeenCalled()
    expect(useBirthdayStore.getState().openedBoxes).toContain(19)
    expect(useBirthdayStore.getState().unlockedUpTo).toBe(20)
  })

  it('muestra hojas de otoño sutiles sin bloquear el GIF, el audio ni el poema', () => {
    renderGift()

    const overlay = screen.getByTestId('autumn-leaves-overlay')

    expect(overlay).toHaveAttribute('data-variant', 'leaves')
    expect(overlay).toHaveAttribute('aria-hidden', 'true')
    expect(overlay).toHaveClass('pointer-events-none')
    expect(overlay).toHaveClass('z-50')
    expect(within(overlay).getByTestId('SnowfallCanvas')).toBeInTheDocument()

    expect(
      screen.getByRole('img', {
        name: /animación vertical casilla 19/i,
      }),
    ).toBeVisible()
    expect(
      screen.getByRole('button', {
        name: /reproducir poema en audio/i,
      }),
    ).toBeVisible()
    expect(screen.getByTestId('gift-19-poem')).toBeVisible()
  })
})
