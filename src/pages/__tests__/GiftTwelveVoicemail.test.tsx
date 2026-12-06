import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../../App'
import {
  VOICEMAIL_CONTACTS,
  VOICEMAIL_HEARD_STORAGE_KEY,
} from '../../data/voicemails'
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
    <MemoryRouter initialEntries={['/regalo/12']}>
      <App />
    </MemoryRouter>,
  )
}

describe('Regalo 12 — Mensajes en tu Buzón', () => {
  beforeEach(() => {
    localStorage.clear()
    useBirthdayStore.getState().resetProgress()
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

  it('muestra el buzón, los cinco contactos en orden y desbloquea la casilla 13', () => {
    renderGift()

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /mensajes en tu buzón/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/casilla 12 • buzón especial/i),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/cinco llamadas, cinco voces, cero prisa/i),
    ).toBeInTheDocument()
    expect(screen.getByText(/5 llamadas perdidas/i)).toBeInTheDocument()
    expect(
      screen.getByText(/5 dejaron mensajes de voz/i),
    ).toBeInTheDocument()
    expect(screen.getAllByText(/5 nuevos/i).length).toBeGreaterThan(0)

    const list = screen.getByRole('list')
    const items = within(list).getAllByRole('listitem')

    expect(items).toHaveLength(5)
    expect(
      items.map(
        (item) =>
          within(item).getByRole('heading', { level: 3 }).textContent,
      ),
    ).toEqual(VOICEMAIL_CONTACTS.map((contact) => contact.name))

    for (const item of items) {
      expect(item).toHaveTextContent(/llamada perdida.*mensaje de voz/i)
      expect(
        within(item).getByRole('progressbar'),
      ).toHaveAttribute('aria-valuenow', '0')
    }

    const state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(12)
    expect(state.unlockedUpTo).toBe(13)
    expect(celebrate).toHaveBeenCalledTimes(1)

    const persisted = JSON.parse(
      localStorage.getItem('anahi-birthday-progress-v1') ?? '{}',
    ) as {
      state?: { openedBoxes?: number[]; unlockedUpTo?: number }
    }

    expect(persisted.state?.openedBoxes).toContain(12)
    expect(persisted.state?.unlockedUpTo).toBe(13)
  })

  it('reproduce un mensaje, lo marca como escuchado y guarda el avance', async () => {
    const user = userEvent.setup()
    renderGift()

    const card = screen.getByRole('article', {
      name: /mensaje de voz de mabecita/i,
    })

    await user.click(
      within(card).getByRole('button', {
        name: /reproducir mensaje de voz de mabecita/i,
      }),
    )

    expect(playMock).toHaveBeenCalledTimes(1)
    expect(
      await within(card).findByRole('button', {
        name: /pausar mensaje de voz de mabecita/i,
      }),
    ).toBeInTheDocument()
    expect(within(card).getByText('Escuchado')).toBeInTheDocument()
    expect(screen.getByText(/escuchados 1 de 5/i)).toBeInTheDocument()
    expect(screen.getAllByText(/4 nuevos/i).length).toBeGreaterThan(0)

    await waitFor(() => {
      const persisted = JSON.parse(
        localStorage.getItem(VOICEMAIL_HEARD_STORAGE_KEY) ?? '[]',
      ) as string[]

      expect(persisted).toContain('mabecita')
    })
  })

  it('pausa y reanuda el mensaje activo', async () => {
    const user = userEvent.setup()
    renderGift()

    const card = screen.getByRole('article', {
      name: /mensaje de voz de mabecita/i,
    })

    await user.click(
      within(card).getByRole('button', {
        name: /reproducir mensaje de voz de mabecita/i,
      }),
    )

    await user.click(
      within(card).getByRole('button', {
        name: /pausar mensaje de voz de mabecita/i,
      }),
    )

    expect(pauseMock).toHaveBeenCalled()
    expect(
      within(card).getByRole('button', {
        name: /reproducir mensaje de voz de mabecita/i,
      }),
    ).toBeInTheDocument()

    await user.click(
      within(card).getByRole('button', {
        name: /reproducir mensaje de voz de mabecita/i,
      }),
    )

    expect(playMock).toHaveBeenCalledTimes(2)
    expect(
      await within(card).findByRole('button', {
        name: /pausar mensaje de voz de mabecita/i,
      }),
    ).toBeInTheDocument()
  })

  it('actualiza la barra de progreso con el tiempo del audio', async () => {
    const user = userEvent.setup()
    renderGift()

    const card = screen.getByRole('article', {
      name: /mensaje de voz de mabecita/i,
    })
    const audio = document.querySelector('audio') as HTMLAudioElement

    await user.click(
      within(card).getByRole('button', {
        name: /reproducir mensaje de voz de mabecita/i,
      }),
    )

    Object.defineProperty(audio, 'duration', {
      configurable: true,
      value: 18,
    })
    Object.defineProperty(audio, 'currentTime', {
      configurable: true,
      value: 9,
      writable: true,
    })
    fireEvent.timeUpdate(audio)

    expect(within(card).getByRole('progressbar')).toHaveAttribute(
      'aria-valuenow',
      '50',
    )
    expect(within(card).getByText(/0:09 de 0:18/i)).toBeInTheDocument()
  })

  it('cae en la melodía de respaldo cuando el mp3 no está disponible', async () => {
    const user = userEvent.setup()
    renderGift()

    const card = screen.getByRole('article', {
      name: /mensaje de voz de mabecita/i,
    })
    const audio = document.querySelector('audio') as HTMLAudioElement

    await user.click(
      within(card).getByRole('button', {
        name: /reproducir mensaje de voz de mabecita/i,
      }),
    )

    expect(audio.getAttribute('src')).toBe('/assets/audios/mabecita.mp3')

    fireEvent.error(audio)

    expect(playMock).toHaveBeenCalledTimes(2)
    expect(audio.getAttribute('src')).toMatch(/^(blob:|data:audio\/wav)/)
    expect(
      within(card).getByRole('button', {
        name: /pausar mensaje de voz de mabecita/i,
      }),
    ).toBeInTheDocument()
    expect(within(card).queryByRole('alert')).not.toBeInTheDocument()
  })

  it('mantiene la exclusividad: al reproducir otro contacto pausa el anterior', async () => {
    const user = userEvent.setup()
    renderGift()

    const mabecitaCard = screen.getByRole('article', {
      name: /mensaje de voz de mabecita/i,
    })
    const geovisCard = screen.getByRole('article', {
      name: /mensaje de voz de geovis/i,
    })

    await user.click(
      within(mabecitaCard).getByRole('button', {
        name: /reproducir mensaje de voz de mabecita/i,
      }),
    )

    await user.click(
      within(geovisCard).getByRole('button', {
        name: /reproducir mensaje de voz de geovis/i,
      }),
    )

    expect(playMock).toHaveBeenCalledTimes(2)
    expect(pauseMock).toHaveBeenCalled()

    expect(
      screen.queryByRole('button', {
        name: /pausar mensaje de voz de mabecita/i,
      }),
    ).not.toBeInTheDocument()
    expect(
      within(geovisCard).getByRole('button', {
        name: /pausar mensaje de voz de geovis/i,
      }),
    ).toBeInTheDocument()
    expect(within(geovisCard).getByText('Escuchado')).toBeInTheDocument()
    expect(within(mabecitaCard).getByText('Escuchado')).toBeInTheDocument()
  })

  it('usa las iniciales cuando la foto del contacto no carga', () => {
    renderGift()

    fireEvent.error(
      screen.getByRole('img', { name: /avatar de mabecita/i }),
    )

    const fallbackAvatar = screen.getByRole('img', {
      name: /avatar de mabecita/i,
    })

    expect(fallbackAvatar).toHaveTextContent('M')
  })

  it('no vuelve a celebrar ni a mover el progreso al revisitar el buzón', () => {
    const firstVisit = renderGift()

    firstVisit.unmount()
    vi.mocked(celebrate).mockClear()

    renderGift()

    expect(celebrate).not.toHaveBeenCalled()
    expect(useBirthdayStore.getState().openedBoxes).toContain(12)
    expect(useBirthdayStore.getState().unlockedUpTo).toBe(13)
  })
})
