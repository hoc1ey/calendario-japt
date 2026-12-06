import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../../App'
import { useBirthdayStore } from '../../store/useBirthdayStore'
import { celebrate } from '../../utils/confetti'

vi.mock('react-snowfall', () => ({
  default: () => null,
}))

vi.mock('../../utils/confetti', () => ({
  celebrate: vi.fn(),
  BIRTHDAY_CONFETTI_COLORS: ['#D49A9E', '#EED6D8', '#C86D7C', '#FAF5F6'],
}))

const EMBED_URL =
  'https://open.spotify.com/embed/track/4cOdK2wGLETKBW3PvgPWqT9'
const SPOTLIGHT_MESSAGE =
  'Desbloqueaste un nuevo menú: "Biblioteca musical"'

function renderGift() {
  return render(
    <MemoryRouter initialEntries={['/regalo/6']}>
      <App />
    </MemoryRouter>,
  )
}

describe('Regalo 6 — Una canción que me recuerda a ti', () => {
  beforeEach(() => {
    localStorage.clear()
    useBirthdayStore.getState().resetProgress()
    useBirthdayStore.setState({
      openedBoxes: [1, 2, 3, 4, 5],
      unlockedUpTo: 6,
    })
    vi.mocked(celebrate).mockClear()
  })

  it('renderiza el reproductor embebido y desbloquea la casilla 7 al entrar', async () => {
    renderGift()

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /una canción que me recuerda a ti/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/casilla 06 • melodía especial/i),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/dale play, lee con calma y guárdala/i),
    ).toBeInTheDocument()

    const player = screen.getByTitle(/reproductor de spotify: nuestra canción/i)
    expect(player.tagName).toBe('IFRAME')
    expect(player).toHaveAttribute('src', EMBED_URL)
    expect(player).toHaveAttribute('height', '152')
    expect(player).toHaveAttribute(
      'allow',
      expect.stringContaining('clipboard-write'),
    )

    await waitFor(() => {
      const state = useBirthdayStore.getState()
      expect(state.openedBoxes).toContain(6)
      expect(state.unlockedUpTo).toBe(7)
    })

    const persisted = JSON.parse(
      localStorage.getItem('anahi-birthday-progress-v1') ?? '{}',
    ) as { state?: { openedBoxes?: number[]; unlockedUpTo?: number } }

    expect(persisted.state?.openedBoxes).toContain(6)
    expect(persisted.state?.unlockedUpTo).toBe(7)
  })

  it('guarda la canción, habilita el menú y muestra el spotlight con el mensaje exacto', async () => {
    const user = userEvent.setup()
    renderGift()

    await user.click(
      screen.getByRole('button', { name: /agregar a biblioteca musical/i }),
    )

    await waitFor(() => {
      const state = useBirthdayStore.getState()
      expect(state.savedMusicItems).toHaveLength(1)
      expect(state.savedMusicItems[0]).toMatchObject({
        id: 'casilla-06-nuestra-cancion',
        title: 'Nuestra canción',
        type: 'track',
        spotifyUrl: 'https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT9',
        addedFromBox: 6,
      })
      expect(state.isMusicLibraryUnlocked).toBe(true)
      expect(state.hasSeenMusicLibrarySpotlight).toBe(false)
    })

    expect(celebrate).toHaveBeenCalledTimes(1)
    expect(await screen.findByText(SPOTLIGHT_MESSAGE)).toBeInTheDocument()
    expect(
      screen.getByRole('button', {
        name: /guardada en tu biblioteca musical/i,
      }),
    ).toBeDisabled()

    await user.click(
      screen.getByRole('button', {
        name: /abrir menú y ver mi biblioteca musical/i,
      }),
    )

    const drawer = await screen.findByRole('dialog', {
      name: /menú de navegación/i,
    })
    const libraryLink = within(drawer).getByRole('link', {
      name: /biblioteca musical/i,
    })

    expect(libraryLink).toHaveAttribute('href', '/biblioteca-musical')
    expect(libraryLink).toHaveTextContent(/nuevo/i)
    expect(useBirthdayStore.getState().hasSeenMusicLibrarySpotlight).toBe(true)

    await user.click(libraryLink)

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /biblioteca musical/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('article', { name: /nuestra canción/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByTitle(/reproductor de spotify: nuestra canción/i),
    ).toHaveAttribute('src', EMBED_URL)

    await waitFor(() =>
      expect(
        useBirthdayStore.getState().hasVisitedMusicLibrary,
      ).toBe(true),
    )

    await waitFor(() =>
      expect(
        screen.queryByRole('dialog', { name: /menú de navegación/i }),
      ).not.toBeInTheDocument(),
    )
    await waitFor(() =>
      expect(
        screen.queryByRole('button', {
          name: /abrir menú y ver mi biblioteca musical/i,
        }),
      ).not.toBeInTheDocument(),
    )

    await user.click(screen.getByRole('button', { name: 'Abrir menú' }))
    const updatedDrawer = await screen.findByRole('dialog', {
      name: /menú de navegación/i,
    })
    const updatedLibraryLink = within(updatedDrawer).getByRole('link', {
      name: /biblioteca musical/i,
    })

    expect(updatedLibraryLink).not.toHaveTextContent(/nuevo/i)
  })

  it('evita guardar la misma canción dos veces', async () => {
    const user = userEvent.setup()
    renderGift()

    await user.click(
      screen.getByRole('button', { name: /agregar a biblioteca musical/i }),
    )
    await screen.findByText(SPOTLIGHT_MESSAGE)
    await user.click(screen.getByRole('button', { name: /^entendido$/i }))

    const savedButton = screen.getByRole('button', {
      name: /guardada en tu biblioteca musical/i,
    })

    expect(savedButton).toBeDisabled()
    expect(useBirthdayStore.getState().savedMusicItems).toHaveLength(1)
  })
})
