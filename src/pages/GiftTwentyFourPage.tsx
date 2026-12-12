import {
  ArrowLeft,
  CalendarPlus,
  Download,
  Hourglass,
  MailOpen,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { CraftCard } from '../components/CraftCard'
import { GiftPageHeader } from '../components/GiftPageHeader'
import {
  GIFT_24_COPY,
  GIFT_24_UNLOCK_AT,
  formatGift24UnlockDate,
  getGift24LetterText,
} from '../data/giftTwentyFour'
import { useGift24Unlock } from '../hooks/useGift24Unlock'
import { useBirthdayStore } from '../store/useBirthdayStore'
import { downloadDataUrl } from '../utils/coupons'

function formatCountdown(milliseconds: number) {
  const totalSeconds = Math.max(0, Math.ceil(milliseconds / 1000))
  const days = Math.floor(totalSeconds / 86_400)
  const hours = Math.floor((totalSeconds % 86_400) / 3_600)
  const minutes = Math.floor((totalSeconds % 3_600) / 60)
  const seconds = totalSeconds % 60

  return { days, hours, minutes, seconds }
}

export function GiftTwentyFourPage() {
  const openedBoxes = useBirthdayStore((state) => state.openedBoxes)
  const unlockedUpTo = useBirthdayStore((state) => state.unlockedUpTo)
  const markGiftOpened = useBirthdayStore((state) => state.markGiftOpened)
  const { now, isDateReached } = useGift24Unlock()
  const isProgressUnlocked = unlockedUpTo >= 24
  const isAvailable = isDateReached && isProgressUnlocked
  const isOpened = openedBoxes.includes(24)
  const countdown = formatCountdown(GIFT_24_UNLOCK_AT.getTime() - now)

  const openLetter = () => {
    if (isAvailable) {
      markGiftOpened(24)
    }
  }

  const downloadLetter = () => {
    const content = `\uFEFF${getGift24LetterText()}`
    const dataUrl = `data:text/plain;charset=utf-8,${encodeURIComponent(content)}`

    downloadDataUrl(dataUrl, 'carta-capsula-del-tiempo-para-joss.txt')
  }

  const addToGoogleCalendar = () => {
    const formatGoogleCalendarDate = (date: Date) =>
      date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
    const end = new Date(GIFT_24_UNLOCK_AT.getTime() + 30 * 60 * 1000)
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: 'Abrir la Carta Cápsula del Tiempo de Joss',
      dates: `${formatGoogleCalendarDate(GIFT_24_UNLOCK_AT)}/${formatGoogleCalendarDate(end)}`,
      details:
        'La Carta Cápsula del Tiempo de Joss ya estará disponible en el calendario de cumpleaños.',
    })

    window.open(
      `https://calendar.google.com/calendar/render?${params}`,
      '_blank',
      'noopener,noreferrer',
    )
  }

  return (
    <div className="px-5 pt-3 pb-12">

      <GiftPageHeader
        eyebrow={GIFT_24_COPY.eyebrow}
        title={GIFT_24_COPY.title}
        description={`Una carta guardada para el momento indicado: ${formatGift24UnlockDate()}.`}
      />

      {!isProgressUnlocked ? (
        <CraftCard className="mt-5" ornament="rose">
          <h2 className="font-serif text-2xl text-plum">
            La cápsula sigue sellada
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-plum/75">
            {GIFT_24_COPY.waitingForCake}
          </p>
          <Link
            to="/regalo/23"
            className="mt-5 flex w-full items-center justify-center rounded-full bg-petal px-6 py-3.5 text-sm font-bold text-canvas transition-colors hover:bg-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            Volver a la Casilla 23
          </Link>
        </CraftCard>
      ) : !isDateReached ? (
        <CraftCard className="mt-5 text-center" ornament="rose">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-canvas text-berry">
            <Hourglass size={23} strokeWidth={1.7} aria-hidden="true" />
          </div>
          <h2 className="mt-3 font-serif text-2xl text-plum">
            {GIFT_24_COPY.countdownTitle}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-plum/75">
            {GIFT_24_COPY.countdownDescription}
          </p>
          <div
            aria-label={`Faltan ${countdown.days} días, ${countdown.hours} horas, ${countdown.minutes} minutos y ${countdown.seconds} segundos`}
            aria-live="off"
            className="mt-5 grid grid-cols-4 gap-2"
          >
            {Object.entries(countdown).map(([unit, value]) => (
              <div
                key={unit}
                className="rounded-2xl border border-dashed border-petal/70 bg-canvas/70 px-1 py-3"
              >
                <p className="font-serif text-2xl font-semibold tabular-nums text-berry">
                  {String(value).padStart(2, '0')}
                </p>
                <p className="mt-1 text-[10px] font-semibold text-plum/60">
                  {unit === 'days'
                    ? 'días'
                    : unit === 'hours'
                      ? 'horas'
                      : unit === 'minutes'
                        ? 'minutos'
                        : 'segundos'}
                </p>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={addToGoogleCalendar}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-dashed border-petal bg-canvas/75 px-5 py-3 text-sm font-semibold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            <CalendarPlus size={17} strokeWidth={1.9} aria-hidden="true" />
            Agregar recordatorio a Google Calendar
          </button>
          <p className="mt-4 font-hand text-xl text-berry">
            Se abre el {formatGift24UnlockDate()} a las 00:00.
          </p>
        </CraftCard>
      ) : isOpened ? (
        <CraftCard className="mt-5" ornament="rose">
          <div className="mb-4 flex items-center gap-2 text-berry">
            <MailOpen size={20} strokeWidth={1.8} aria-hidden="true" />
            <p className="text-xs font-bold tracking-[0.14em] uppercase">
              Una carta para guardar
            </p>
          </div>
          <article className="rounded-2xl border border-dashed border-petal/70 bg-canvas/75 p-4 sm:p-5">
            <p className="font-hand text-2xl text-berry">
              {GIFT_24_COPY.greeting}
            </p>
            <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-plum/85">
              {GIFT_24_COPY.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-5 whitespace-pre-line font-hand text-2xl leading-tight text-berry">
              {GIFT_24_COPY.signOff}
            </p>
          </article>
          <button
            type="button"
            onClick={downloadLetter}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-petal px-6 py-3.5 text-sm font-bold text-canvas transition-colors hover:bg-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            <Download size={17} strokeWidth={2} aria-hidden="true" />
            {GIFT_24_COPY.downloadAction}
          </button>
        </CraftCard>
      ) : (
        <CraftCard className="mt-5 text-center" ornament="rose">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-canvas text-berry">
            <MailOpen size={23} strokeWidth={1.7} aria-hidden="true" />
          </div>
          <h2 className="mt-3 font-serif text-2xl text-plum">
            La cápsula ya llegó a su fecha
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-plum/75">
            Ahora sí, Licenciada: llegó la hora de abrir la última carta.
          </p>
          <button
            type="button"
            onClick={openLetter}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-petal px-6 py-3.5 text-sm font-bold text-canvas transition-colors hover:bg-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            <MailOpen size={17} strokeWidth={2} aria-hidden="true" />
            {GIFT_24_COPY.openAction}
          </button>
        </CraftCard>
      )}
    </div>
  )
}
