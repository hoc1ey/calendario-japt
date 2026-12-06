export const FORTUNE_COOKIE_STORAGE_KEY = 'anahi-birthday-fortune-cookie-v1'
export const FORTUNE_COOKIE_CLICKS = 7
export const FORTUNE_COOKIE_RESET_MS = 1000

export const FORTUNE_COOKIE_FEATURED_MESSAGE =
  'Eres más fuerte, capaz y brillante de lo que a veces te das crédito. Este nuevo año de vida trae cosas increíbles para ti, y pase lo que pase, nunca te va a faltar alguien que crea en ti y te saque una sonrisa. ¡Feliz vuelta al sol, Joss!'

export const FORTUNE_COOKIE_MESSAGES = [
  FORTUNE_COOKIE_FEATURED_MESSAGE,
  'No tienes que tenerlo todo resuelto hoy. A veces el valor está en levantarte, romper la galleta y seguir. Vas muchísimo mejor de lo que tu cabeza te quiere hacer creer.',
  'Que este año te encuentre eligiéndote más seguido, riéndote de tus propios chistes y dejando que te quieran bonito. Te lo mereces sin tener que ganártelo.',
  'Hay una versión de ti que ya logró todo lo que hoy te da miedo. No está tan lejos: se llama Joss, y todas las mañanas se levanta a intentarlo otra vez.',
] as const

export type FortuneCookieProgress = {
  isCracked: boolean
  message: string
  crackedAt: string | null
}

export function createInitialFortuneCookieProgress(): FortuneCookieProgress {
  return { isCracked: false, message: '', crackedAt: null }
}

export function sanitizeFortuneCookieProgress(
  value: unknown,
): FortuneCookieProgress {
  if (!value || typeof value !== 'object') {
    return createInitialFortuneCookieProgress()
  }

  const stored = value as {
    isCracked?: unknown
    message?: unknown
    crackedAt?: unknown
  }
  const isCracked = stored.isCracked === true
  const storedMessage =
    typeof stored.message === 'string' ? stored.message.trim() : ''
  const message = storedMessage || (isCracked ? FORTUNE_COOKIE_FEATURED_MESSAGE : '')
  const crackedAt =
    isCracked && typeof stored.crackedAt === 'string' ? stored.crackedAt : null

  return { isCracked, message, crackedAt }
}

export function readFortuneCookieProgress(): FortuneCookieProgress {
  if (typeof localStorage === 'undefined') {
    return createInitialFortuneCookieProgress()
  }

  try {
    const rawProgress = localStorage.getItem(FORTUNE_COOKIE_STORAGE_KEY)

    if (!rawProgress) {
      return createInitialFortuneCookieProgress()
    }

    return sanitizeFortuneCookieProgress(JSON.parse(rawProgress))
  } catch {
    return createInitialFortuneCookieProgress()
  }
}

export function saveFortuneCookieProgress(
  progress: FortuneCookieProgress,
): void {
  if (typeof localStorage === 'undefined') {
    return
  }

  try {
    localStorage.setItem(FORTUNE_COOKIE_STORAGE_KEY, JSON.stringify(progress))
  } catch {
    // La galleta sigue funcionando aunque el navegador no permita persistir.
  }
}

/**
 * La primera galleta siempre entrega el mensaje principal. Si vuelve a jugar,
 * elegimos una frase distinta de la que acaba de leer (cuando sea posible).
 */
export function pickFortuneCookieMessage(previousMessage = ''): string {
  if (!previousMessage.trim()) {
    return FORTUNE_COOKIE_FEATURED_MESSAGE
  }

  const candidates = FORTUNE_COOKIE_MESSAGES.filter(
    (message) => message !== previousMessage,
  )

  return (
    candidates[Math.floor(Math.random() * candidates.length)] ??
    FORTUNE_COOKIE_FEATURED_MESSAGE
  )
}
