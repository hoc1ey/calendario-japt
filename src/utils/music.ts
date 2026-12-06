const SPOTIFY_TYPES = new Set(['track', 'playlist', 'album', 'episode', 'artist'])

export type SpotifyContentType = 'track' | 'playlist'

/**
 * Convierte una URL normal de Spotify en su versión embebible.
 * Acepta enlaces con prefijo de idioma (`/intl-es/...`) y también URIs
 * del estilo `spotify:track:id`.
 */
export function toSpotifyEmbedUrl(url: string): string | null {
  const trimmed = url.trim()

  if (!trimmed) {
    return null
  }

  if (trimmed.startsWith('spotify:')) {
    const [, type, id] = trimmed.split(':')

    if (!type || !id || !SPOTIFY_TYPES.has(type)) {
      return null
    }

    return `https://open.spotify.com/embed/${type}/${id}`
  }

  try {
    const parsed = new URL(trimmed)

    if (parsed.hostname !== 'open.spotify.com') {
      return null
    }

    const segments = parsed.pathname.split('/').filter(Boolean)

    if (segments[0]?.startsWith('intl-')) {
      segments.shift()
    }

    if (segments[0] === 'embed') {
      segments.shift()
    }

    const [type, id] = segments

    if (!type || !id || !SPOTIFY_TYPES.has(type)) {
      return null
    }

    const embedUrl = new URL(`https://open.spotify.com/embed/${type}/${id}`)

    parsed.searchParams.forEach((value, key) => {
      embedUrl.searchParams.set(key, value)
    })

    return embedUrl.toString()
  } catch {
    return null
  }
}

export function getSpotifyEmbedHeight(type: SpotifyContentType) {
  return type === 'playlist' ? 352 : 152
}
