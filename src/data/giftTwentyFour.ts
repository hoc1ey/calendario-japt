export const GIFT_24_UNLOCK_DATE = '2026-12-09'

function parseLocalDate(date: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date)

  if (!match) {
    throw new RangeError(`Fecha de apertura inválida: ${date}`)
  }

  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const unlockDate = new Date(year, month - 1, day)

  if (
    unlockDate.getFullYear() !== year ||
    unlockDate.getMonth() !== month - 1 ||
    unlockDate.getDate() !== day
  ) {
    throw new RangeError(`Fecha de apertura inválida: ${date}`)
  }

  return unlockDate
}

export const GIFT_24_UNLOCK_AT = parseLocalDate(GIFT_24_UNLOCK_DATE)

export function isGift24DateReached(now = new Date()) {
  return now.getTime() >= GIFT_24_UNLOCK_AT.getTime()
}

export function formatGift24UnlockDate() {
  return new Intl.DateTimeFormat('es', { dateStyle: 'long' }).format(
    GIFT_24_UNLOCK_AT,
  )
}

export const GIFT_24_COPY = {
  eyebrow: 'Regalo #24 • La última sorpresa',
  title: 'Carta Cápsula del Tiempo',
  countdownTitle: 'Todavía está guardada',
  countdownDescription:
    'Esta carta tiene una fecha especial. Vuelve cuando llegue el momento; prometo que la espera también cuenta como parte del regalo.',
  waitingForCake:
    'La fecha ya llegó, pero primero hay que completar la Casilla 23. Cuando estén sopladas las 24 velitas, esta carta será tuya.',
  openAction: 'Abrir mi cápsula del tiempo',
  greeting: 'Querida Joss,',
  paragraphs: [
    'Si estás leyendo esto, el tiempo hizo lo suyo y por fin llegó el momento de abrir esta pequeña cápsula. Ojalá al encontrarla te acuerdes de cuánto cariño puse en cada detalle de este calendario.',
    'No importa cuánto haya cambiado el mundo entre el día en que escribí estas palabras y el día en que las lees: hay cosas que quiero que sigan intactas. Me encanta compartir contigo las risas, las conversaciones y hasta esos momentos cotidianos que terminan siendo nuestros favoritos.',
    'Deseo que este nuevo año te traiga calma cuando la necesites, razones para celebrar y muchos planes bonitos. Y si alguno sale regular, al menos tendremos una anécdota para molestarnos con cariño después.',
    'Gracias por ser tú, por dejarme acompañarte y por hacer que cualquier día tenga algo especial. Esta carta queda como recordatorio: te quiero muchísimo, hoy y también en el día en que la abriste.',
  ],
  signOff: 'Con todo mi cariño,\nJosé',
  downloadAction: 'Descargar mi carta',
  backAction: 'Volver al calendario',
} as const

export function getGift24LetterText() {
  return [
    GIFT_24_COPY.title,
    `Abierta el ${formatGift24UnlockDate()}`,
    '',
    GIFT_24_COPY.greeting,
    '',
    ...GIFT_24_COPY.paragraphs.flatMap((paragraph) => [paragraph, '']),
    GIFT_24_COPY.signOff,
  ].join('\n')
}
