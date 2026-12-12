import { useRef, useState } from 'react'
import {
  ArrowLeft,
  Check,
  ChevronRight,
  HeartPulse,
  MailOpen,
  ShieldAlert,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { AutumnLeavesOverlay } from '../components/AutumnLeavesOverlay'
import { CraftCard } from '../components/CraftCard'
import { GiftPageHeader } from '../components/GiftPageHeader'
import {
  GIFT_22_LETTER,
  GIFT_22_REACTIONS,
  GIFT_22_WARNING,
  type Gift22Reaction,
  type Gift22ReactionId,
} from '../data/giftTwentyTwo'
import { useBirthdayStore } from '../store/useBirthdayStore'
import { getGift22AmbientAudioUrl } from '../utils/ambientMusic'
import { celebrate } from '../utils/confetti'

type GiftPhase = 'warning' | 'reading'

const REACTION_CONFETTI_OPTIONS = {
  particleCount: 55,
  spread: 64,
  startVelocity: 28,
  scalar: 0.82,
  origin: { x: 0.5, y: 0.42 },
}

function LineRose() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute top-2.5 left-2.5 h-12 w-12 text-berry/55"
    >
      <g
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M31 33c-2 9-1 17 3 25" />
        <path d="M32 44c-6-1-10-4-11-9 6 0 9 3 11 9Z" />
        <path d="M33 51c6 0 10-3 12-8-5 0-9 3-12 8Z" />
        <path d="M30 12c5.5 0 10 4.3 10 9.8S35.5 31.5 30 31.5s-10-4.2-10-9.7S24.5 12 30 12Z" />
        <path d="M30 17.5c2.6 0 4.7 1.9 4.7 4.4s-2.1 4.4-4.7 4.4-4.7-2-4.7-4.4 2.1-4.4 4.7-4.4Z" />
        <path d="M30 21.5c.8 0 1.4.6 1.4 1.3s-.6 1.3-1.4 1.3-1.4-.6-1.4-1.3.6-1.3 1.4-1.3Z" />
        <path d="M20 21.5c-3 1-5 3-6 5.5 3 .4 5.4-.7 7-3" />
      </g>
    </svg>
  )
}

function PeekingKitten() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute -right-1 -bottom-1 h-16 w-16 text-plum/65"
    >
      <g
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 30 12 15l13 7a22 22 0 0 1 14 0l13-7-4 15" />
        <path d="M18 27c-2.3 4-3.4 8-3.4 12 0 9.4 7.8 17 17.4 17s17.4-7.6 17.4-17c0-4-1.1-8-3.4-12" />
        <path d="M24 35c1-1 3-1 4 0M36 35c1-1 3-1 4 0" />
        <path d="M32 39v2.5M28.5 44.5c1.5 1.2 5.5 1.2 7 0" />
        <path d="M8 39h7M9 45l6 2M56 39h-7M55 45l-6 2" />
      </g>
    </svg>
  )
}

function LetterDivider() {
  return (
    <div
      aria-hidden="true"
      className="my-5 flex items-center justify-center gap-2 text-petal"
    >
      <span className="h-px w-10 bg-petal/45" />
      <HeartPulse size={13} strokeWidth={1.8} />
      <span className="h-px w-10 bg-petal/45" />
    </div>
  )
}

function OpeningEnvelope({ reduceMotion }: { reduceMotion: boolean | null }) {
  return (
    <div
      aria-hidden="true"
      className="mx-auto mt-5 w-full max-w-[300px] [perspective:900px]"
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="relative mx-auto h-[178px] w-full"
      >
        <div className="absolute inset-x-6 top-2 z-10 h-[126px] rounded-2xl border border-petal/50 bg-petal/55 shadow-sm" />

        <motion.div
          initial={reduceMotion ? false : { y: 26, opacity: 0.7 }}
          animate={{ y: -12, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.75, ease: 'easeOut' }}
          className="absolute inset-x-8 top-4 z-20 h-[118px] overflow-hidden rounded-xl border border-petal/50 bg-canvas shadow-sm"
        >
          <div className="px-5 pt-5">
            <p className="font-hand text-lg leading-none text-berry/70">
              Para Joss…
            </p>
            <span className="mt-3 block h-px w-4/5 bg-petal/35" />
            <span className="mt-2 block h-px w-3/5 bg-petal/30" />
            <span className="mt-2 block h-px w-2/3 bg-petal/25" />
          </div>
        </motion.div>

        <div className="absolute inset-x-0 bottom-0 z-30 h-[112px] rounded-2xl border-2 border-petal bg-gradient-to-br from-blush to-petal/55 shadow-craft" />

        <div
          className="absolute inset-x-0 bottom-0 z-40 h-[112px] rounded-2xl bg-blush"
          style={{
            clipPath:
              'polygon(0 0, 50% 55%, 100% 0, 100% 100%, 0 100%)',
          }}
        >
          <span className="absolute inset-x-0 bottom-0 h-px bg-petal/55" />
        </div>

        <motion.div
          initial={reduceMotion ? false : { rotateX: 0 }}
          animate={{ rotateX: -168 }}
          transition={{ delay: 0.35, duration: 0.9, ease: 'easeInOut' }}
          style={{ transformOrigin: 'top center' }}
          className="absolute inset-x-0 top-[66px] z-50 h-[72px] [backface-visibility:hidden]"
        >
          <div
            className="h-full w-full rounded-t-2xl border-2 border-petal bg-blush"
            style={{
              clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
            }}
          />
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 1, scale: 1 }}
          animate={{ opacity: 0, scale: 0.55 }}
          transition={{ delay: 0.25, duration: 0.4, ease: 'easeOut' }}
          className="absolute top-[126px] left-1/2 z-[60] grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-canvas bg-berry text-canvas shadow-md"
        >
          <HeartPulse size={21} strokeWidth={1.9} />
        </motion.div>
      </motion.div>

      <p className="mt-2 text-center font-hand text-lg leading-snug text-plum/60">
        Sobre abierto. La carta ya no tiene vuelta atrás.
      </p>
    </div>
  )
}

function AmbientMusicToggle({
  reduceMotion,
}: {
  reduceMotion: boolean | null
}) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [audioUrl] = useState(getGift22AmbientAudioUrl)
  const [isPlaying, setIsPlaying] = useState(false)
  const [audioError, setAudioError] = useState(false)

  const handleToggle = () => {
    const audio = audioRef.current

    if (!audio) {
      return
    }

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
      return
    }

    setAudioError(false)

    try {
      const playback = audio.play()
      setIsPlaying(true)

      if (playback && typeof playback.catch === 'function') {
        playback.catch(() => {
          setIsPlaying(false)
          setAudioError(true)
        })
      }
    } catch {
      setIsPlaying(false)
      setAudioError(true)
    }
  }

  return (
    <div className="flex items-center">
      <audio
        ref={audioRef}
        src={audioUrl}
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => {
          setIsPlaying(false)
          setAudioError(true)
        }}
        className="hidden"
      />

      <motion.button
        type="button"
        onClick={handleToggle}
        whileTap={reduceMotion ? undefined : { scale: 0.96 }}
        aria-pressed={isPlaying}
        aria-label={
          isPlaying ? 'Pausar música ambiental' : 'Activar música ambiental'
        }
        className="inline-flex items-center gap-1.5 rounded-full border border-petal/60 bg-canvas/85 px-3 py-1.5 text-[10px] font-bold tracking-wide text-plum/70 shadow-sm transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
      >
        {isPlaying ? (
          <Volume2 size={14} strokeWidth={1.9} aria-hidden="true" />
        ) : (
          <VolumeX size={14} strokeWidth={1.9} aria-hidden="true" />
        )}
        {isPlaying ? 'Sonando' : 'Música'}
        {isPlaying && (
          <motion.span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-berry"
            animate={{ opacity: [1, 0.35, 1] }}
            transition={{ duration: 1.4, repeat: Infinity }}
          />
        )}
      </motion.button>

      <span role="status" aria-live="polite" className="sr-only">
        {audioError
          ? 'La música ambiental no está disponible.'
          : isPlaying
            ? 'Música ambiental activada.'
            : ''}
      </span>
    </div>
  )
}

export function GiftTwentyTwoPage() {
  const markGiftVisited = useBirthdayStore((state) => state.markGiftVisited)
  const reduceMotion = useReducedMotion()
  const [phase, setPhase] = useState<GiftPhase>('warning')
  const [hasAccepted, setHasAccepted] = useState(false)
  const [selectedReactionId, setSelectedReactionId] =
    useState<Gift22ReactionId | null>(null)

  const selectedReaction =
    GIFT_22_REACTIONS.find(
      (reaction) => reaction.id === selectedReactionId,
    ) ?? null

  const handleOpenLetter = () => {
    if (!hasAccepted) {
      return
    }

    markGiftVisited(22)
    setPhase('reading')
  }

  const handleReaction = (reaction: Gift22Reaction) => {
    setSelectedReactionId(reaction.id)
    celebrate(REACTION_CONFETTI_OPTIONS)
  }

  return (
    <div className="relative px-5 pt-3 pb-12">
      {phase === 'reading' && !reduceMotion && (
        <AutumnLeavesOverlay count={14} speed={[0.25, 0.8]} opacity={[0.3, 0.65]} />
      )}

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2">

          {phase === 'reading' && (
            <AmbientMusicToggle reduceMotion={reduceMotion} />
          )}
        </div>

        <GiftPageHeader
          eyebrow="Regalo #22 • Carta con Alerta de Cursilería"
          title="Carta con Alerta de Cursilería"
          description="Una advertencia oficial antes de abrir una carta sincera, sin bromas y con una dosis peligrosa de cariño."
        />

        {phase === 'warning' ? (
          <motion.section
            aria-labelledby="gift-22-warning-title"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="mt-4"
          >
            <CraftCard
              ornament="none"
              className="border-2 border-dashed border-berry/70"
            >
              <div className="flex items-start gap-2.5 pr-2">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-canvas text-berry shadow-sm">
                  <ShieldAlert
                    size={17}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </span>
                <p className="pt-1 text-[10px] leading-snug font-bold tracking-[0.14em] text-berry uppercase">
                  {GIFT_22_WARNING.eyebrow}
                </p>
              </div>

              <div className="mt-6 flex justify-center">
                <motion.span
                  animate={
                    reduceMotion ? { scale: 1 } : { scale: [1, 1.05, 1] }
                  }
                  transition={{ duration: 2.6, repeat: Infinity }}
                  className="grid h-20 w-20 place-items-center rounded-full border-2 border-dashed border-berry/60 bg-canvas text-berry shadow-craft"
                >
                  <HeartPulse
                    size={36}
                    strokeWidth={1.55}
                    aria-hidden="true"
                  />
                </motion.span>
              </div>

              <h2
                id="gift-22-warning-title"
                className="mt-4 text-center font-serif text-[1.9rem] leading-[1.12] text-plum"
              >
                {GIFT_22_WARNING.title}
              </h2>

              <p className="mt-4 rounded-2xl border border-dashed border-berry/35 bg-canvas/75 px-4 py-4 text-[14px] leading-relaxed text-plum/80">
                {GIFT_22_WARNING.message}
              </p>

              <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-2xl border border-dashed border-berry/45 bg-canvas/70 p-3.5 transition-colors hover:bg-canvas">
                <input
                  type="checkbox"
                  checked={hasAccepted}
                  onChange={(event) => setHasAccepted(event.target.checked)}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border-2 border-berry/60 bg-canvas text-canvas shadow-sm transition-colors peer-checked:border-berry peer-checked:bg-berry peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-berry"
                >
                  {hasAccepted && (
                    <Check size={13} strokeWidth={3.2} />
                  )}
                </span>
                <span className="text-[12.5px] leading-relaxed text-plum/80">
                  {GIFT_22_WARNING.promise}
                </span>
              </label>

              <motion.button
                type="button"
                onClick={handleOpenLetter}
                disabled={!hasAccepted}
                whileTap={
                  hasAccepted && !reduceMotion ? { scale: 0.98 } : undefined
                }
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-petal px-6 py-3.5 text-sm font-bold text-canvas shadow-[0_14px_30px_-16px_rgba(200,109,124,0.9)] transition-colors hover:bg-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry disabled:cursor-not-allowed disabled:bg-petal/45 disabled:text-plum/45 disabled:shadow-none"
              >
                <MailOpen size={18} strokeWidth={1.9} aria-hidden="true" />
                {GIFT_22_WARNING.actionLabel}
              </motion.button>
            </CraftCard>
          </motion.section>
        ) : (
          <motion.section
            aria-label="Carta de José Emanuel para Josselyn Anahí"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <OpeningEnvelope reduceMotion={reduceMotion} />

            <CraftCard ornament="none" className="mt-4">
              <div className="relative overflow-hidden rounded-2xl border-2 border-dashed border-petal bg-canvas px-5 pt-16 pb-20 shadow-inner">
                <LineRose />

                <article
                  aria-labelledby="gift-22-greeting"
                  data-testid="gift-22-letter"
                >
                  <p className="text-[9px] font-bold tracking-[0.18em] text-plum/45 uppercase">
                    Carta oficial <span aria-hidden="true">•</span> Sin
                    bromitas
                  </p>

                  <h2
                    id="gift-22-greeting"
                    className="mt-2 font-hand text-[26px] leading-[1.25] text-berry"
                  >
                    {GIFT_22_LETTER.greeting}
                  </h2>

                  <div className="mt-5 space-y-4">
                    {GIFT_22_LETTER.paragraphs.map((paragraph, index) => (
                      <p
                        key={paragraph.slice(0, 32)}
                        className={`text-[15px] leading-[1.85] text-plum/85 ${
                          index === 0
                            ? 'first-letter:font-serif first-letter:text-[2.1rem] first-letter:leading-none first-letter:font-semibold first-letter:text-berry'
                            : ''
                        }`}
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  <LetterDivider />

                  <div>
                    <p className="font-hand text-xl leading-snug text-plum/80">
                      {GIFT_22_LETTER.signOff}
                    </p>
                    <p className="mt-2 font-hand text-[2rem] leading-none text-berry">
                      {GIFT_22_LETTER.signature}
                    </p>
                  </div>
                </article>

                <PeekingKitten />
              </div>
            </CraftCard>

            <motion.section
              aria-labelledby="gift-22-reaction-heading"
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.45, ease: 'easeOut' }}
              className="mt-6"
            >
              <CraftCard ornament="rose">
                <div className="flex items-start gap-3 pr-8">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-canvas text-berry">
                    <HeartPulse
                      size={20}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </span>
                  <div>
                    <p className="font-hand text-xl leading-none text-berry">
                      Sin presión, pero con evidencia
                    </p>
                    <h2
                      id="gift-22-reaction-heading"
                      className="mt-1 font-serif text-2xl leading-tight text-plum"
                    >
                      Reacción Oficial tras leerla
                    </h2>
                  </div>
                </div>

                <p className="mt-3 text-[13px] leading-relaxed text-plum/70">
                  Elige la que más se parezca a tu cara en este momento. No hay
                  respuesta incorrecta, solo confeti.
                </p>

                <div
                  role="group"
                  aria-label="Opciones de reacción oficial"
                  className="mt-4 flex flex-wrap gap-2"
                >
                  {GIFT_22_REACTIONS.map((reaction) => {
                    const isSelected = reaction.id === selectedReactionId

                    return (
                      <motion.button
                        key={reaction.id}
                        type="button"
                        onClick={() => handleReaction(reaction)}
                        aria-pressed={isSelected}
                        whileTap={
                          reduceMotion ? undefined : { scale: 0.97 }
                        }
                        className={`inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3.5 py-2 text-left text-[12px] leading-snug font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry ${
                          isSelected
                            ? 'border-berry bg-berry text-canvas shadow-sm'
                            : 'border-petal/70 bg-canvas/80 text-plum hover:border-berry/70 hover:bg-canvas'
                        }`}
                      >
                        {isSelected ? (
                          <Check
                            size={13}
                            strokeWidth={2.6}
                            aria-hidden="true"
                          />
                        ) : (
                          <Sparkles
                            size={13}
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                        )}
                        {reaction.label}
                      </motion.button>
                    )
                  })}
                </div>

                <div
                  aria-live="polite"
                  className="mt-4 min-h-[82px] rounded-2xl border border-dashed border-petal/60 bg-canvas/75 px-4 py-3"
                >
                  {selectedReaction ? (
                    <motion.div
                      key={selectedReaction.id}
                      initial={
                        reduceMotion ? false : { opacity: 0, y: 6 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                    >
                      <p className="text-[9px] font-bold tracking-[0.16em] text-berry uppercase">
                        Respuesta oficial
                      </p>
                      <p className="mt-1 font-hand text-xl leading-snug text-plum">
                        {selectedReaction.response}
                      </p>
                    </motion.div>
                  ) : (
                    <p className="flex min-h-[54px] items-center justify-center text-center font-hand text-lg leading-snug text-plum/50">
                      Tu reacción quedará registrada aquí.
                    </p>
                  )}
                </div>
              </CraftCard>
            </motion.section>

            <div className="mt-6">
              <Link
                to="/calendario"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-petal px-6 py-3.5 text-sm font-bold text-canvas shadow-[0_14px_30px_-16px_rgba(200,109,124,0.9)] transition-colors hover:bg-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
              >
                Continuar al Regalo 23
                <ChevronRight
                  size={18}
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </Link>

              <p className="mt-4 text-center font-hand text-lg leading-snug text-plum/55">
                La Casilla 23 ya quedó desbloqueada; su regalo está vibrando
                bajito en el taller.
              </p>
            </div>
          </motion.section>
        )}
      </div>
    </div>
  )
}
