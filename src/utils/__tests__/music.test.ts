import { describe, expect, it } from 'vitest'
import { getSpotifyEmbedHeight, toSpotifyEmbedUrl } from '../music'

describe('utilidades de Spotify', () => {
  it('transforma una canción normal en su URL embebible', () => {
    expect(
      toSpotifyEmbedUrl(
        'https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT9',
      ),
    ).toBe(
      'https://open.spotify.com/embed/track/4cOdK2wGLETKBW3PvgPWqT9',
    )
  })

  it('soporta playlists con prefijo de idioma y parámetros de consulta', () => {
    expect(
      toSpotifyEmbedUrl(
        'https://open.spotify.com/intl-es/playlist/37i9dQZF1DXcBWIGoYBM5M?si=abc',
      ),
    ).toBe(
      'https://open.spotify.com/embed/playlist/37i9dQZF1DXcBWIGoYBM5M?si=abc',
    )
  })

  it('acepta URIs de Spotify y rechaza enlaces ajenos o inválidos', () => {
    expect(toSpotifyEmbedUrl('spotify:track:abc123')).toBe(
      'https://open.spotify.com/embed/track/abc123',
    )
    expect(toSpotifyEmbedUrl('https://example.com/track/abc')).toBeNull()
    expect(toSpotifyEmbedUrl('https://open.spotify.com/artist/abc')).toContain(
      '/embed/artist/abc',
    )
    expect(toSpotifyEmbedUrl('no-es-una-url')).toBeNull()
  })

  it('asigna la altura correcta a canciones y playlists', () => {
    expect(getSpotifyEmbedHeight('track')).toBe(152)
    expect(getSpotifyEmbedHeight('playlist')).toBe(352)
  })
})
