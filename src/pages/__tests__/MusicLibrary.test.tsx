import { render, screen, waitFor, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../../App'
import { useBirthdayStore } from '../../store/useBirthdayStore'

vi.mock('../../utils/confetti', () => ({
  celebrate: vi.fn(),
  BIRTHDAY_CONFETTI_COLORS: ['#D49A9E', '#EED6D8', '#C86D7C', '#FAF5F6'],
}))

function renderLibrary() {
  return render(
    <MemoryRouter initialEntries={['/biblioteca-musical']}>
      <App />
    </MemoryRouter>,
  )
}

describe('Biblioteca Musical', () => {
  beforeEach(() => {
    localStorage.clear()
    useBirthdayStore.getState().resetProgress()
  })

  it('muestra un estado vacío amigable si se entra por URL antes de desbloquearla', () => {
    renderLibrary()

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /biblioteca musical/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /esta biblioteca todavía está cerrada/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: /ir a la casilla 6/i }),
    ).toHaveAttribute('href', '/regalo/6')
    expect(screen.queryAllByRole('article')).toHaveLength(0)
  })

  it('lista canciones y playlists con su reproductor y su regalo de origen', async () => {
    useBirthdayStore.setState({
      isMusicLibraryUnlocked: true,
      hasSeenMusicLibrarySpotlight: true,
      hasVisitedMusicLibrary: false,
      savedMusicItems: [
        {
          id: 'track-test',
          title: 'Nuestra canción',
          type: 'track',
          spotifyUrl: 'https://open.spotify.com/track/abc123',
          addedFromBox: 6,
          note: 'La melodía que me recuerda a ti.',
        },
        {
          id: 'playlist-test',
          title: 'Playlist de la Casilla 17',
          type: 'playlist',
          spotifyUrl:
            'https://open.spotify.com/playlist/def456?si=abc123def456',
          addedFromBox: 17,
        },
      ],
    })

    renderLibrary()

    const articles = screen.getAllByRole('article')
    expect(articles).toHaveLength(2)

    const track = screen.getByRole('article', { name: /nuestra canción/i })
    expect(track).toHaveTextContent(/canción/i)
    expect(track).toHaveTextContent(/regalo #6/i)
    expect(
      within(track).getByText(/la melodía que me recuerda a ti/i),
    ).toBeInTheDocument()

    const trackPlayer = within(track).getByTitle(
      /reproductor de spotify: nuestra canción/i,
    )
    expect(trackPlayer).toHaveAttribute(
      'src',
      'https://open.spotify.com/embed/track/abc123',
    )
    expect(trackPlayer).toHaveAttribute('height', '152')

    const playlist = screen.getByRole('article', {
      name: /playlist de la casilla 17/i,
    })
    expect(playlist).toHaveTextContent(/playlist/i)
    expect(playlist).toHaveTextContent(/regalo #17/i)

    const playlistPlayer = within(playlist).getByTitle(
      /reproductor de spotify: playlist de la casilla 17/i,
    )
    expect(playlistPlayer).toHaveAttribute(
      'src',
      'https://open.spotify.com/embed/playlist/def456?si=abc123def456',
    )
    expect(playlistPlayer).toHaveAttribute('height', '352')

    await waitFor(() =>
      expect(
        useBirthdayStore.getState().hasVisitedMusicLibrary,
      ).toBe(true),
    )
  })
})
