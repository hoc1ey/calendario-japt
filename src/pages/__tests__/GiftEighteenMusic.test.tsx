import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../../App'
import { useBirthdayStore } from '../../store/useBirthdayStore'
import { celebrate } from '../../utils/confetti'
import { toSpotifyEmbedUrl } from '../../utils/music'

const EXPECTED_MUSIC_CONFIG = {
  id: 'gift-18-music',
  title: 'Un sonido más para tu colección',
  type: 'track' as const,
  spotifyUrl: 'https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT9',
}

vi.mock('../../utils/confetti', () => ({
  celebrate: vi.fn(),
  BIRTHDAY_CONFETTI_COLORS: ['#D49A9E', '#EED6D8', '#C86D7C', '#FAF5F6'],
}))

function renderGift(initialEntry = '/regalo/18') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <App />
    </MemoryRouter>,
  )
}

describe('Regalo 18 — Rincón Musical', () => {
  beforeEach(() => {
    localStorage.clear()
    useBirthdayStore.getState().resetProgress()
    useBirthdayStore.setState({
      openedBoxes: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17],
      unlockedUpTo: 18,
    })
    vi.mocked(celebrate).mockClear()
  })

  it('renderiza el reproductor embebido de Spotify y desbloquea la casilla 19 al entrar', () => {
    renderGift()

    expect(
      screen.getByText(/casilla 18 • rincón musical/i),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /un sonido más para tu colección/i,
      }),
    ).toBeInTheDocument()

    const iframe = screen.getByTitle(
      `Reproductor de Spotify: ${EXPECTED_MUSIC_CONFIG.title}`,
    )
    expect(iframe).toHaveAttribute(
      'src',
      toSpotifyEmbedUrl(EXPECTED_MUSIC_CONFIG.spotifyUrl),
    )

    const state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(18)
    expect(state.unlockedUpTo).toBe(19)

    const persisted = JSON.parse(
      localStorage.getItem('anahi-birthday-progress-v1') ?? '{}',
    ) as {
      state?: { openedBoxes?: number[]; unlockedUpTo?: number }
    }
    expect(persisted.state?.openedBoxes).toContain(18)
    expect(persisted.state?.unlockedUpTo).toBe(19)
  })

  it('guarda la canción en Biblioteca Musical sin duplicados, muestra spotlight y la refleja en /biblioteca-musical', async () => {
    const user = userEvent.setup()
    renderGift()

    const addButton = screen.getByRole('button', {
      name: /agregar a biblioteca musical/i,
    })
    await user.click(addButton)

    expect(celebrate).toHaveBeenCalledTimes(1)
    expect(useBirthdayStore.getState().isMusicLibraryUnlocked).toBe(true)
    expect(useBirthdayStore.getState().savedMusicItems).toHaveLength(1)
    expect(useBirthdayStore.getState().savedMusicItems[0]).toMatchObject({
      id: EXPECTED_MUSIC_CONFIG.id,
      addedFromBox: 18,
    })

    // Spotlight del menú hamburguesa
    expect(
      screen.getByText(/desbloqueaste un nuevo menú: "biblioteca musical"/i),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /entendido/i }))

    // No se duplica aunque se vuelva a llamar a la acción
    useBirthdayStore.getState().unlockAndAddMusicItem({
      id: EXPECTED_MUSIC_CONFIG.id,
      title: EXPECTED_MUSIC_CONFIG.title,
      type: EXPECTED_MUSIC_CONFIG.type,
      spotifyUrl: EXPECTED_MUSIC_CONFIG.spotifyUrl,
      addedFromBox: 18,
    })
    expect(useBirthdayStore.getState().savedMusicItems).toHaveLength(1)

    // Navegar a /biblioteca-musical y verificar que aparece reflejada
    await user.click(
      screen.getByRole('link', { name: /abrir mi biblioteca musical/i }),
    )

    expect(
      await screen.findByRole('heading', {
        level: 2,
        name: EXPECTED_MUSIC_CONFIG.title,
      }),
    ).toBeInTheDocument()
    expect(screen.getByText(/regalo #18/i)).toBeInTheDocument()
  })

  it('cambia el botón a estado guardado y navega hacia /calendario', async () => {
    const user = userEvent.setup()
    renderGift()

    await user.click(
      screen.getByRole('button', { name: /agregar a biblioteca musical/i }),
    )

    const savedButton = screen.getByRole('button', {
      name: /guardada en tu biblioteca musical/i,
    })
    expect(savedButton).toBeDisabled()
    expect(savedButton).toHaveAttribute('aria-pressed', 'true')

    const backLink = screen.getByRole('link', {
      name: /continuar al regalo 19/i,
    })
    expect(backLink).toHaveAttribute('href', '/calendario')

    await user.click(backLink)

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /tu calendario de 24 casillas/i,
      }),
    ).toBeInTheDocument()
  })
})
