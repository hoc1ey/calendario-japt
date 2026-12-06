import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Clock3,
  Cookie,
  Heart,
  Lock,
  PartyPopper,
  RotateCcw,
  Sparkles,
  Unlock,
} from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { CelebrationTrigger } from '../components/CelebrationTrigger'
import { CraftCard } from '../components/CraftCard'
import { FortuneCookieSVG } from '../components/FortuneCookieSVG'
import {
  FORTUNE_COOKIE_CLICKS,
  FORTUNE_COOKIE_RESET_MS,
  pickFortuneCookieMessage,
  readFortuneCookieProgress,
  saveFortuneCookieProgress,
} from '../data/fortuneCookie'
import { useBirthdayStore } from '../store/useBirthdayStore'

const SLOW_MESSAGE =
  '¡Muy lento! La galleta se endureció de nuevo, dale más rápido.'

const COOKIE_CELEBRATION_OPTIONS = {
  particleCount: 150,
  spread: 95,
  startVelocity: 40,
  origin: { x: 0.5, y: 0.6 },
}

function getHelperCopy(clicks: number, isBroken: boolean) {
  if (isBroken) {
    return 'La fortuna ya está en tus manos.'
  }

  if (clicks === 0) {
    return 'Siete toques seguidos. Menos de un segundo entre cada uno.'
  }

  if (clicks <= 2) {
    return 'Eso es... ahora un poquito más rápido.'
  }

  if (clicks <= 4) {
    return 'Se está agrietando. ¡No pares!'
  }

  return '¡Ya casi! No aflojes ahora.'
}

export function GiftNinePage() {
  const [initialProgress] = useState(readFortuneCookieProgress)
  const [clicks, setClicks] = useState(0)
  const [isBroken, setIsBroken] = useState(initialProgress.isCracked)
  const [message, setMessage] = useState(initialProgress.message)
  const [feedback, setFeedback] = useState('')
  const [showCelebration, setShowCelebration] = useState(false)
  const markGiftOpened = useBirthdayStore((state) => state.markGiftOpened)
  const completeFortuneCookie = useBirthdayStore(
    (state) => state.completeFortuneCookie,
  )
  const unlockedUpTo = useBirthdayStore((state) => state.unlockedUpTo)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    markGiftOpened(9)
  }, [markGiftOpened])

  useEffect(() => {
    if (initialProgress.isCracked) {
      completeFortuneCookie(initialProgress.message)
    }
  }, [completeFortuneCookie, initialProgress])

  useEffect(() => {
    if (isBroken || clicks === 0 || clicks >= FORTUNE_COOKIE_CLICKS) {
      return
    }

    const timer = window.setTimeout(() => {
      setClicks(0)
      setFeedback(SLOW_MESSAGE)
    }, FORTUNE_COOKIE_RESET_MS)

    return () => window.clearTimeout(timer)
  }, [clicks, isBroken])

  const displayClicks = isBroken ? FORTUNE_COOKIE_CLICKS : clicks
  const isTimerActive =
    !isBroken && clicks > 0 && clicks < FORTUNE_COOKIE_CLICKS

  const phase = clicks === 0 ? 'rest' : clicks <= 2 ? 'light' : clicks <= 4 ? 'medium' : 'wild'

  const cookieMotion =
    reduceMotion || isBroken
      ? {
          animate: { x: 0, y: 0, rotate: 0, scale: 1 },
          transition: { duration: 0.2 },
        }
      : phase === 'rest'
        ? {
            animate: { y: [0, -4, 0], rotate: [0, 1, -1, 0], scale: 1 },
            transition: {
              duration: 4.2,
              repeat: Infinity,
              ease: 'easeInOut' as const,
            },
          }
        : phase === 'light'
          ? {
              animate: {
                x: [0, -2, 2, -1, 1, 0],
                y: [0, 1, -1, 0],
                rotate: [0, -3, 3, -2, 2, 0],
                scale: 1,
              },
              transition: {
                duration: 0.35,
                repeat: Infinity,
                ease: 'easeInOut' as const,
              },
            }
          : phase === 'medium'
            ? {
                animate: {
                  x: [-3, 3, -2, 2, 0],
                  y: [0, -1.5, 1.5, 0],
                  rotate: [-6, 6, -4, 4, 0],
                  scale: 1.04,
                },
                transition: {
                  duration: 0.2,
                  repeat: Infinity,
                  ease: 'easeInOut' as const,
                },
              }
            : {
                animate: {
                  x: [-5, 5, -4, 4, -3, 3, 0],
                  y: [-2, 2, -2, 2, 0],
                  rotate: [-10, 10, -8, 8, -5, 5, 0],
                  scale: 1.08,
                },
                transition: {
                  duration: 0.1,
                  repeat: Infinity,
                  ease: 'easeInOut' as const,
                },
              }

  const handleCookieTap = () => {
    if (isBroken) {
      return
    }

    const nextClicks = Math.min(FORTUNE_COOKIE_CLICKS, clicks + 1)

    setFeedback('')
    setClicks(nextClicks)

    if (nextClicks < FORTUNE_COOKIE_CLICKS) {
      return
    }

    const nextMessage = pickFortuneCookieMessage(message)

    setIsBroken(true)
    setMessage(nextMessage)
    setShowCelebration(true)
    completeFortuneCookie(nextMessage)
    saveFortuneCookieProgress({
      isCracked: true,
      message: nextMessage,
      crackedAt: new Date().toISOString(),
    })
  }

  const handleBreakAnother = () => {
    setIsBroken(false)
    setClicks(0)
    setFeedback('')
    setShowCelebration(false)
  }

  return (
    <div className="relative px-5 pt-3 pb-12">
      <CelebrationTrigger
        active={showCelebration}
        options={COOKIE_CELEBRATION_OPTIONS}
      />

      <Link
        to="/calendario"
        className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-semibold text-plum/60 transition-colors hover:text-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
      >
        <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
        Volver al calendario
      </Link>

      <motion.header
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="relative mt-4 overflow-hidden rounded-3xl border border-dashed border-petal bg-blush/75 p-5 pt-7 shadow-craft"
      >
        <span
          aria-hidden="true"
          className="absolute -top-1.5 left-7 h-4 w-16 -rotate-6 rounded-[2px] border border-petal/25 bg-canvas/85"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 rounded-[1.25rem] border border-dashed border-petal/50"
        />

        <div className="relative flex items-start justify-between gap-3">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-berry/10 px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-berry uppercase">
            <Sparkles size={13} strokeWidth={1.9} aria-hidden="true" />
            Sorpresa Interactiva • Regalo 9
          </p>
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-canvas text-berry shadow-sm">
            <Cookie size={22} strokeWidth={1.6} aria-hidden="true" />
          </span>
        </div>

        <h1 className="relative mt-3 font-serif text-[2.35rem] leading-[1.02] text-plum sm:text-5xl">
          Galleta de la Fortuna
        </h1>

        <p className="relative mt-3 text-[15px] leading-relaxed text-plum/75">
          Esta galleta está un poco dura... ¡Tócala 7 veces súper rápido antes
          de que pase 1 segundo!
        </p>

        <div className="relative mt-4 grid grid-cols-2 gap-2">
          <span className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-dashed border-petal/70 bg-canvas/70 px-2.5 py-2 text-[11px] font-bold text-plum/70">
            <Cookie size={14} strokeWidth={1.9} aria-hidden="true" />
            7 toques
          </span>
          <span className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-dashed border-petal/70 bg-canvas/70 px-2.5 py-2 text-[11px] font-bold text-plum/70">
            <Clock3 size={14} strokeWidth={1.9} aria-hidden="true" />
            1 segundo
          </span>
        </div>
      </motion.header>

      <CraftCard className="mt-5" ornament="rose">
        <div className="flex items-start gap-3 pr-8">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-canvas text-berry">
            <Cookie size={20} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <div>
            <p className="font-hand text-xl leading-none text-berry">
              Siete toques y un crujido
            </p>
            <h2 className="mt-1 font-serif text-2xl leading-tight text-plum">
              {isBroken
                ? 'La fortuna ya salió'
                : 'La galleta está esperando'}
            </h2>
          </div>
        </div>

        <div className="relative mt-5 flex flex-col items-center">
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-full border border-dashed border-petal/60"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-full bg-canvas/45 blur-xl"
            />

            <motion.button
              type="button"
              onClick={handleCookieTap}
              disabled={isBroken}
              aria-label={
                isBroken
                  ? 'Galleta de la fortuna rota'
                  : `Tocar la galleta de la fortuna (${clicks} de ${FORTUNE_COOKIE_CLICKS} pulsaciones)`
              }
              className="relative grid h-64 w-64 cursor-pointer touch-manipulation place-items-center rounded-full transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-berry active:scale-[0.98] disabled:cursor-default disabled:active:scale-100 sm:h-72 sm:w-72"
            >
              <motion.div
                animate={cookieMotion.animate}
                transition={cookieMotion.transition}
                className="h-full w-full"
              >
                <FortuneCookieSVG isBroken={isBroken} clicks={clicks} />
              </motion.div>
            </motion.button>

            {!isBroken && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full border border-petal/60 bg-canvas/90 px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-plum/55 uppercase shadow-sm"
              >
                {clicks === 0 ? 'Tócame sin miedo' : '¡Sigue, sigue!'}
              </span>
            )}
          </div>

          <div
            role="progressbar"
            aria-label="Pulsaciones de la galleta"
            aria-valuemin={0}
            aria-valuemax={FORTUNE_COOKIE_CLICKS}
            aria-valuenow={displayClicks}
            className="mt-6 flex w-full items-center justify-center gap-3"
          >
            <div className="flex items-center gap-1">
              {Array.from({ length: FORTUNE_COOKIE_CLICKS }, (_, index) => {
                const isLit = index < displayClicks

                return (
                  <motion.span
                    key={index}
                    animate={{ scale: isLit ? 1 : 0.82 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                    className={isLit ? 'text-berry' : 'text-petal/45'}
                  >
                    <Heart
                      size={17}
                      strokeWidth={2}
                      fill={isLit ? 'currentColor' : 'none'}
                      aria-hidden="true"
                    />
                  </motion.span>
                )
              })}
            </div>
            <span className="text-xs font-bold text-plum/60">
              {displayClicks} / {FORTUNE_COOKIE_CLICKS}
            </span>
          </div>

          <div aria-hidden="true" className="mt-2 w-full">
            <div className="flex items-center justify-between px-0.5 text-[9px] font-bold tracking-[0.16em] text-plum/40 uppercase">
              <span>
                {isBroken
                  ? 'Galleta abierta'
                  : isTimerActive
                    ? 'El tiempo corre'
                    : 'Cronómetro en espera'}
              </span>
              <span>{FORTUNE_COOKIE_RESET_MS / 1000} s</span>
            </div>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-petal/20">
              {isTimerActive ? (
                <motion.div
                  key={`cookie-timer-${clicks}`}
                  initial={{ scaleX: 1 }}
                  animate={{ scaleX: 0 }}
                  transition={{
                    duration: FORTUNE_COOKIE_RESET_MS / 1000,
                    ease: 'linear',
                  }}
                  className="h-full origin-left rounded-full bg-berry"
                />
              ) : (
                <div
                  className={`h-full rounded-full bg-berry/45 transition-all ${
                    isBroken ? 'w-full' : 'w-0'
                  }`}
                />
              )}
            </div>
          </div>

          <div aria-live="polite" className="mt-3 min-h-10">
            <p
              className={`text-center text-xs leading-relaxed font-semibold ${
                feedback ? 'text-berry' : 'text-plum/55'
              }`}
            >
              {feedback || getHelperCopy(clicks, isBroken)}
            </p>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {isBroken && (
            <motion.div
              key="fortune-paper"
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 22, rotate: -2, scale: 0.94 }
              }
              animate={{ opacity: 1, y: 0, rotate: -1, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 210, damping: 19 }}
              className="relative mt-4 w-full rounded-2xl border-2 border-dashed border-berry/40 bg-[#FFFDF9] p-4 shadow-craft"
            >
              <span
                aria-hidden="true"
                className="absolute -top-1.5 left-1/2 h-4 w-16 -translate-x-1/2 -rotate-2 rounded-[2px] border border-berry/20 bg-blush/80"
              />

              <div className="flex justify-center">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-berry/50 bg-[#FCE7EB] px-3 py-1 text-[9px] font-bold tracking-[0.14em] text-berry uppercase">
                  <Sparkles size={12} strokeWidth={2} aria-hidden="true" />
                  Fortuna desbloqueada ✨
                </span>
              </div>

              <p
                aria-live="polite"
                className="mt-3 text-center font-serif text-[15px] leading-relaxed text-plum"
              >
                “{message}”
              </p>

              <div className="mt-3 flex items-center justify-center gap-2 border-t border-dashed border-petal/70 pt-2.5">
                <Heart
                  size={14}
                  strokeWidth={2}
                  fill="currentColor"
                  className="text-berry"
                  aria-hidden="true"
                />
                <span className="font-hand text-lg leading-none text-berry">
                  Para Joss, con todo mi cariño
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </CraftCard>

      <section aria-label="Estado del Regalo 10" className="mt-6">
        {isBroken ? (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="relative overflow-hidden rounded-3xl border-2 border-berry/30 bg-[#FCE7EB] p-5 text-center shadow-craft"
          >
            <span
              aria-hidden="true"
              className="absolute -top-1.5 left-7 h-4 w-14 -rotate-6 rounded-[2px] border border-berry/20 bg-canvas/85"
            />
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-canvas text-berry">
              <PartyPopper
                size={26}
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </span>
            <p className="mt-3 font-hand text-2xl leading-none text-berry">
              La fortuna está de tu lado
            </p>
            <h2 className="mt-1 font-serif text-3xl leading-tight text-plum">
              ¡Galleta rota y Regalo 10 desbloqueado!
            </h2>
            <p className="mt-1 text-[11px] font-bold tracking-[0.14em] text-berry uppercase">
              {FORTUNE_COOKIE_CLICKS} / {FORTUNE_COOKIE_CLICKS} pulsaciones
            </p>
            <p className="mt-2 text-sm leading-relaxed text-plum/70">
              Siete toques sin aflojar y la galleta se rindió. Guardamos tu
              fortuna para que puedas volver a leerla cuando la necesites.
            </p>

            <Link
              to="/calendario"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-berry px-6 py-3.5 text-sm font-bold text-canvas shadow-[0_14px_30px_-16px_rgba(200,109,124,0.9)] transition-colors hover:bg-plum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
            >
              <Unlock size={17} strokeWidth={2} aria-hidden="true" />
              Continuar al Regalo 10
              <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={handleBreakAnother}
              className="mx-auto mt-2.5 inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-[11px] font-bold text-plum/55 transition-colors hover:bg-canvas/70 hover:text-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
            >
              <RotateCcw size={13} strokeWidth={2} aria-hidden="true" />
              Romper otra galleta
            </button>
          </motion.div>
        ) : unlockedUpTo >= 10 ? (
          <div className="relative overflow-hidden rounded-3xl border border-dashed border-petal bg-blush/60 p-5 text-center">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-canvas text-berry">
              <Unlock size={21} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <p className="mt-3 font-hand text-2xl leading-none text-berry">
              El Regalo 10 ya es tuyo
            </p>
            <p className="mt-2 text-sm leading-relaxed font-semibold text-plum/75">
              Esta galleta extra es solo por diversión. Rompe las veces que
              quieras y llévate una frase nueva cuando la necesites.
            </p>
            <Link
              to="/calendario"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-berry px-5 py-3.5 text-sm font-bold text-canvas transition-colors hover:bg-plum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
            >
              Continuar al Regalo 10
              <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div className="relative overflow-hidden rounded-3xl border border-dashed border-petal bg-blush/60 p-5 text-center">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-canvas text-berry">
              <Lock size={21} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <p className="mt-3 text-sm leading-relaxed font-semibold text-plum/80">
              Rompe la galleta de la fortuna para desbloquear el Regalo 10
            </p>
            <div
              role="progressbar"
              aria-label="Progreso hacia el Regalo 10"
              aria-valuemin={0}
              aria-valuemax={FORTUNE_COOKIE_CLICKS}
              aria-valuenow={clicks}
              className="mt-3 h-2.5 overflow-hidden rounded-full bg-canvas/80"
            >
              <motion.div
                initial={false}
                animate={{
                  width: `${(clicks / FORTUNE_COOKIE_CLICKS) * 100}%`,
                }}
                transition={{ type: 'spring', stiffness: 220, damping: 22 }}
                className="h-full rounded-full bg-berry"
              />
            </div>
            <p className="mt-2 text-[11px] font-semibold text-plum/50">
              Siete toques rápidos. Sin trampas ni pausas largas.
            </p>
          </div>
        )}
      </section>

      <p className="mt-6 text-center font-hand text-xl leading-snug text-plum/55">
        A veces la suerte no llega volando: hay que romperla uno mismo.
      </p>

      <Link
        to="/calendario"
        className="mt-6 flex w-full items-center justify-center rounded-full border border-petal bg-canvas/70 px-6 py-3.5 text-sm font-semibold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
      >
        Volver al calendario
      </Link>
    </div>
  )
}
