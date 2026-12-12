export const VOICEMAIL_HEARD_STORAGE_KEY = 'anahi-birthday-voicemails-v1'

export type VoicemailContact = {
  id: string
  name: string
  initials: string
  avatarUrl: string
  audioUrl: string
  /** Duración de referencia del mensaje, en segundos. */
  duration: number
}

/**
 * Reemplaza `avatarUrl` y `audioUrl` por los archivos reales del buzón.
 * Mientras no existan, la foto cae en las iniciales y el reproductor usa
 * una melodía sintetizada para que el botón funcione desde el primer toque.
 */
export const VOICEMAIL_CONTACTS: readonly VoicemailContact[] = [
  {
    id: 'mabecita',
    name: 'Mabecita',
    initials: 'M',
    avatarUrl: '/assets/gift-twelve/avatars/mabecita.jpg',
    audioUrl: '/assets/gift-twelve/audios/mabecita.mp3',
    duration: 18,
  },
  {
    id: 'geovis',
    name: 'Geovis',
    initials: 'G',
    avatarUrl: '/assets/gift-twelve/avatars/geovis.jpg',
    audioUrl: '/assets/gift-twelve/audios/geovis.mp3',
    duration: 175,
  },
  {
    id: 'matheito',
    name: 'Matheito',
    initials: 'M',
    avatarUrl: '/assets/gift-twelve/avatars/matheito.jpg',
    audioUrl: '/assets/gift-twelve/audios/matheito.mp3',
    duration: 297,
  },
  {
    id: 'melita',
    name: 'Melita',
    initials: 'M',
    avatarUrl: '/assets/gift-twelve/avatars/melita.jpg',
    audioUrl: '/assets/gift-twelve/audios/melita.mp3',
    duration: 21,
  },
  {
    id: 'josesito',
    name: 'Josesito',
    initials: 'J',
    avatarUrl: '/assets/gift-twelve/avatars/josesito.jpg',
    audioUrl: '/assets/gift-twelve/audios/josesito.mp3',
    duration: 19,
  },
]

export function formatVoicemailDuration(seconds: number): string {
  const safeSeconds = Math.max(0, Math.round(seconds))
  const minutes = Math.floor(safeSeconds / 60)
  const remainingSeconds = safeSeconds % 60

  return `${minutes}:${String(remainingSeconds).padStart(2, '0')}`
}

export function readHeardVoicemails(): string[] {
  if (typeof localStorage === 'undefined') {
    return []
  }

  try {
    const rawValue = localStorage.getItem(VOICEMAIL_HEARD_STORAGE_KEY)

    if (!rawValue) {
      return []
    }

    const parsed: unknown = JSON.parse(rawValue)

    if (!Array.isArray(parsed)) {
      return []
    }

    const validIds = new Set(VOICEMAIL_CONTACTS.map((contact) => contact.id))

    return Array.from(
      new Set(
        parsed.filter(
          (value): value is string =>
            typeof value === 'string' && validIds.has(value),
        ),
      ),
    )
  } catch {
    return []
  }
}

export function saveHeardVoicemails(ids: readonly string[]): void {
  if (typeof localStorage === 'undefined') {
    return
  }

  try {
    localStorage.setItem(
      VOICEMAIL_HEARD_STORAGE_KEY,
      JSON.stringify(Array.from(new Set(ids))),
    )
  } catch {
    // El buzón sigue funcionando aunque el navegador no permita persistir.
  }
}
