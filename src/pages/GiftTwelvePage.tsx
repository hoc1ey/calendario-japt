import { useEffect, useState } from 'react'
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  Heart,
  Pause,
  PhoneMissed,
  Play,
  Sparkles,
  Voicemail,
} from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { CelebrationTrigger } from '../components/CelebrationTrigger'
import { CraftCard } from '../components/CraftCard'
import {
  formatVoicemailDuration,
  VOICEMAIL_CONTACTS,
  type VoicemailContact,
} from '../data/voicemails'
import { useVoicemailPlayer } from '../hooks/useVoicemailPlayer'
import { useBirthdayStore } from '../store/useBirthdayStore'

const VOICEMAIL_CELEBRATION_OPTIONS = {
  particleCount: 120,
  spread: 90,
  startVelocity: 36,
  origin: { x: 0.5, y: 0.34 },
}

const WAVEFORM_BARS = 22

type ContactAvatarProps = {
  contact: VoicemailContact
  isNew: boolean
}

function ContactAvatar({ contact, isNew }: ContactAvatarProps) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <span className="relative shrink-0">
      <span className="grid h-12 w-12 place-items-center rounded-full border-2 border-dashed border-petal/70 bg-canvas p-[3px] shadow-sm">
        {imageFailed ? (
          <span
            role="img"
            aria-label={`Avatar de ${contact.name}`}
            className="grid h-full w-full place-items-center rounded-full bg-blush font-serif text-lg leading-none text-berry"
          >
            {contact.initials}
          </span>
        ) : (
          <img
            src={contact.avatarUrl}
            alt={`Avatar de ${contact.name}`}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="h-full w-full rounded-full object-cover"
          />
        )}
      </span>

      {isNew && (
        <span
          aria-hidden="true"
          className="absolute -top-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-canvas bg-berry"
        />
      )}
    </span>
  )
}

type VoiceWaveformProps = {
  seed: number
  progress: number
  isAnimating: boolean
  reduceMotion: boolean
}

function VoiceWaveform({
  seed,
  progress,
  isAnimating,
  reduceMotion,
}: VoiceWaveformProps) {
  return (
    <div
      aria-hidden="true"
      className="flex h-7 flex-1 items-center gap-[2px]"
    >
      {Array.from({ length: WAVEFORM_BARS }, (_, index) => {
        const barHeight = 7 + ((index * 7 + seed * 5) % 16)
        const isFilled = index / WAVEFORM_BARS < progress
        const shouldAnimate = isAnimating && !reduceMotion

        return (
          <motion.span
            key={index}
            style={{ height: `${barHeight}px` }}
            animate={
              shouldAnimate
                ? { scaleY: [0.6, 1.15, 0.72] }
                : { scaleY: 1 }
            }
            transition={
              shouldAnimate
                ? {
                    duration: 0.72 + (index % 5) * 0.08,
                    delay: (index % 8) * 0.035,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }
                : { duration: 0.2, ease: 'easeOut' }
            }
            className={`w-full flex-1 origin-center rounded-full ${
              isFilled ? 'bg-berry' : 'bg-petal/35'
            }`}
          />
        )
      })}
    </div>
  )
}

export function GiftTwelvePage() {
  const markGiftVisited = useBirthdayStore((state) => state.markGiftVisited)
  const [isFirstVisit] = useState(
    () => !useBirthdayStore.getState().openedBoxes.includes(12),
  )
  const {
    audioRef,
    audioProps,
    activeId,
    isPlaying,
    progress: activeProgress,
    elapsed: activeElapsed,
    duration: activeDuration,
    heardIds,
    errorId,
    toggle,
  } = useVoicemailPlayer(VOICEMAIL_CONTACTS)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    markGiftVisited(12)
  }, [markGiftVisited])

  const heardSet = new Set(heardIds)
  const heardCount = VOICEMAIL_CONTACTS.filter((contact) =>
    heardSet.has(contact.id),
  ).length
  const unheardCount = VOICEMAIL_CONTACTS.length - heardCount

  return (
    <div className="relative px-5 pt-3 pb-12">
      <CelebrationTrigger
        active={isFirstVisit}
        options={VOICEMAIL_CELEBRATION_OPTIONS}
      />

      <audio
        ref={audioRef}
        {...audioProps}
        preload="none"
        className="hidden"
        aria-hidden="true"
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
            <Voicemail size={13} strokeWidth={1.9} aria-hidden="true" />
            Casilla 12 • Buzón Especial
          </p>
          <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-canvas text-berry shadow-sm">
            <PhoneMissed size={21} strokeWidth={1.7} aria-hidden="true" />
            {unheardCount > 0 && (
              <span
                aria-hidden="true"
                className="absolute -top-0.5 -right-0.5 grid h-4 w-4 place-items-center rounded-full border-2 border-canvas bg-berry text-[8px] font-bold text-canvas"
              >
                {unheardCount}
              </span>
            )}
          </span>
        </div>

        <h1 className="relative mt-3 font-serif text-[2.35rem] leading-[1.02] text-plum sm:text-5xl">
          Mensajes en tu Buzón
        </h1>

        <p className="relative mt-1 font-hand text-2xl leading-tight text-berry">
          Cinco llamadas, cinco voces, cero prisa.
        </p>

        <p className="relative mt-3 text-[15px] leading-relaxed text-plum/75">
          El teléfono sonó, nadie contestó y aun así te dejaron lo mejor de la
          conversación. Ponte cómoda, sube un poquito el volumen y escucha lo
          que guardaron para ti.
        </p>

        <div className="relative mt-4 grid grid-cols-3 gap-2">
          <span className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-dashed border-petal/70 bg-canvas/70 px-2 py-2 text-[10px] font-bold text-plum/70">
            <Voicemail size={13} strokeWidth={1.9} aria-hidden="true" />5
            mensajes
          </span>
          <span className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-dashed border-petal/70 bg-canvas/70 px-2 py-2 text-[10px] font-bold text-plum/70">
            <PhoneMissed size={13} strokeWidth={1.9} aria-hidden="true" />5
            perdidas
          </span>
          <span className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-dashed border-petal/70 bg-canvas/70 px-2 py-2 text-[10px] font-bold text-plum/70">
            <Heart size={13} strokeWidth={1.9} aria-hidden="true" />
            Con cariño
          </span>
        </div>
      </motion.header>

      <motion.section
        aria-labelledby="voicemail-summary-title"
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08, duration: 0.5, ease: 'easeOut' }}
        className="mt-5"
      >
        <div className="relative overflow-hidden rounded-3xl border border-dashed border-petal bg-white/75 p-4 shadow-craft backdrop-blur-[1px]">
          <span
            aria-hidden="true"
            className="absolute -top-1.5 right-8 h-3.5 w-12 -rotate-3 rounded-[2px] border border-petal/25 bg-canvas/85"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 rounded-[1.15rem] border border-dashed border-petal/35"
          />

          <div className="relative flex items-start justify-between gap-2">
            <div>
              <p className="font-hand text-xl leading-none text-berry">
                Estado del buzón
              </p>
              <h2
                id="voicemail-summary-title"
                className="mt-1 font-serif text-xl leading-tight text-plum"
              >
                Cinco llamadas sin contestar
              </h2>
            </div>

            <span
              aria-live="polite"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-berry/10 px-2.5 py-1 text-[9px] font-bold tracking-[0.1em] text-berry uppercase"
            >
              <span
                aria-hidden="true"
                className="relative flex h-2 w-2"
              >
                {unheardCount > 0 && !reduceMotion && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-berry/60" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-berry" />
              </span>
              {unheardCount > 0
                ? `${unheardCount} ${unheardCount === 1 ? 'nuevo' : 'nuevos'}`
                : 'Todo escuchado'}
            </span>
          </div>

          <div className="relative mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-2xl border border-dashed border-petal/55 bg-canvas/80 p-3">
              <PhoneMissed
                size={19}
                strokeWidth={1.8}
                className="text-berry"
                aria-hidden="true"
              />
              <p className="mt-1.5 text-[11px] leading-tight font-bold text-plum/70">
                <span className="sr-only">5 llamadas perdidas</span>
                <span aria-hidden="true">
                  <span className="mr-1 font-serif text-3xl leading-none text-plum">
                    {VOICEMAIL_CONTACTS.length}
                  </span>
                  llamadas perdidas
                </span>
              </p>
            </div>

            <div className="rounded-2xl border border-dashed border-berry/35 bg-canvas/80 p-3">
              <span className="flex items-center justify-between gap-1">
                <Voicemail
                  size={19}
                  strokeWidth={1.8}
                  className="text-berry"
                  aria-hidden="true"
                />
                {unheardCount > 0 && (
                  <span className="rounded-full bg-berry px-1.5 py-0.5 text-[8px] font-bold tracking-[0.08em] text-canvas uppercase">
                    {unheardCount} {unheardCount === 1 ? 'nuevo' : 'nuevos'}
                  </span>
                )}
              </span>
              <p className="mt-1.5 text-[11px] leading-tight font-bold text-plum/70">
                <span className="sr-only">5 dejaron mensajes de voz</span>
                <span aria-hidden="true">
                  <span className="mr-1 font-serif text-3xl leading-none text-berry">
                    {VOICEMAIL_CONTACTS.length}
                  </span>
                  dejaron mensajes de voz
                </span>
              </p>
            </div>
          </div>

          <div className="relative mt-3 flex items-center justify-between gap-3">
            <p className="text-[10px] font-semibold text-plum/50">
              Escuchados {heardCount} de {VOICEMAIL_CONTACTS.length}
            </p>
            <div className="flex items-center gap-1" aria-hidden="true">
              {VOICEMAIL_CONTACTS.map((contact) => (
                <span
                  key={contact.id}
                  className={`h-1.5 w-4 rounded-full transition-colors ${
                    heardSet.has(contact.id) ? 'bg-berry' : 'bg-petal/25'
                  }`}
                />
              ))}
            </div>
          </div>

          <p className="relative mt-3 rounded-2xl bg-canvas/65 px-3 py-2 text-[11px] leading-relaxed font-semibold text-plum/60">
            Ninguna era urgente. Todas eran para decirte algo bonito.
            (Probablemente.)
          </p>
        </div>
      </motion.section>

      <motion.section
        aria-labelledby="voicemail-history-title"
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.14, duration: 0.5, ease: 'easeOut' }}
        className="mt-6"
      >
        <div className="mb-3 flex items-end justify-between gap-3 px-1">
          <div>
            <p className="font-hand text-xl leading-none text-berry">
              En orden de llegada
            </p>
            <h2
              id="voicemail-history-title"
              className="mt-1 font-serif text-2xl leading-tight text-plum"
            >
              Historial del buzón
            </h2>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-dashed border-petal/70 bg-canvas/70 px-2.5 py-1 text-[9px] font-bold tracking-[0.12em] text-plum/50 uppercase">
            <Sparkles size={11} strokeWidth={2} aria-hidden="true" />
            {VOICEMAIL_CONTACTS.length} audios
          </span>
        </div>

        <CraftCard ornament="rose">
          <p className="pr-8 text-[11px] font-semibold text-plum/55">
            Toca el botón de cada mensaje. Solo suena uno a la vez, para que no
            se encimen las voces.
          </p>

          <ol className="mt-3 space-y-3">
            {VOICEMAIL_CONTACTS.map((contact, index) => {
              const isActive = activeId === contact.id
              const isContactPlaying = isActive && isPlaying
              const isHeard = heardSet.has(contact.id)
              const contactProgress = isActive ? activeProgress : 0
              const contactDuration = isActive
                ? activeDuration || contact.duration
                : contact.duration
              const contactElapsed = isActive ? activeElapsed : 0
              const hasError = errorId === contact.id

              return (
                <motion.li
                  key={contact.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: reduceMotion ? 0 : 0.18 + index * 0.05,
                    duration: 0.35,
                    ease: 'easeOut',
                  }}
                >
                  <article
                    aria-label={`Mensaje de voz de ${contact.name}`}
                    className={`relative overflow-hidden rounded-2xl border p-3 transition-colors ${
                      isActive
                        ? 'border-berry/50 bg-canvas shadow-[0_12px_24px_-20px_rgba(74,37,44,0.55)]'
                        : 'border-dashed border-petal/60 bg-canvas/65'
                    }`}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-4 top-0 h-0.5 rounded-full bg-berry/45"
                      />
                    )}

                    <div className="flex items-start gap-2.5">
                      <ContactAvatar contact={contact} isNew={!isHeard} />

                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="truncate text-[14px] leading-tight font-bold text-plum">
                            {contact.name}
                          </h3>
                          <span className="shrink-0 font-serif text-sm leading-none text-plum/45 tabular-nums">
                            {formatVoicemailDuration(contact.duration)}
                          </span>
                        </div>

                        <p className="mt-1 flex flex-wrap items-center gap-x-1 gap-y-0.5 text-[9.5px] leading-tight font-semibold text-plum/55">
                          <PhoneMissed
                            size={10}
                            strokeWidth={2.2}
                            className="text-berry/80"
                            aria-hidden="true"
                          />
                          Llamada perdida
                          <span aria-hidden="true">•</span>
                          <Voicemail
                            size={10}
                            strokeWidth={2.2}
                            className="text-berry/80"
                            aria-hidden="true"
                          />
                          Mensaje de voz
                        </p>

                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[8px] font-bold tracking-[0.1em] uppercase ${
                              isHeard
                                ? 'bg-berry/10 text-berry'
                                : 'bg-blush/80 text-plum/60'
                            }`}
                          >
                            {isHeard ? (
                              <Check
                                size={9}
                                strokeWidth={3}
                                aria-hidden="true"
                              />
                            ) : (
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 rounded-full bg-berry"
                              />
                            )}
                            {isHeard ? 'Escuchado' : 'Nuevo'}
                          </span>

                          <span className="text-[8px] font-bold tracking-[0.12em] text-plum/30 uppercase">
                            Buzón {String(index + 1).padStart(2, '0')}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggle(contact)}
                        aria-label={`${
                          isContactPlaying ? 'Pausar' : 'Reproducir'
                        } mensaje de voz de ${contact.name}`}
                        className={`ml-0.5 grid h-11 w-11 shrink-0 place-items-center rounded-full transition-all active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry ${
                          isContactPlaying
                            ? 'bg-berry text-canvas shadow-[0_10px_20px_-12px_rgba(200,109,124,0.9)]'
                            : 'border border-dashed border-petal/70 bg-canvas text-berry hover:bg-blush'
                        }`}
                      >
                        {isContactPlaying ? (
                          <Pause
                            size={17}
                            strokeWidth={2.2}
                            fill="currentColor"
                            aria-hidden="true"
                          />
                        ) : (
                          <Play
                            size={17}
                            strokeWidth={2.2}
                            fill="currentColor"
                            className="ml-0.5"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    </div>

                    <div className="mt-2.5 flex items-center gap-2">
                      <VoiceWaveform
                        seed={index + 1}
                        progress={contactProgress}
                        isAnimating={isContactPlaying}
                        reduceMotion={reduceMotion ?? false}
                      />
                    </div>

                    <div
                      role="progressbar"
                      aria-label={`Progreso del mensaje de ${contact.name}`}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={Math.round(contactProgress * 100)}
                      aria-valuetext={
                        isActive
                          ? `${formatVoicemailDuration(
                              contactElapsed,
                            )} de ${formatVoicemailDuration(contactDuration)}`
                          : 'Sin reproducir'
                      }
                      className="mt-1.5 h-1 overflow-hidden rounded-full bg-petal/20"
                    >
                      <motion.div
                        initial={false}
                        animate={{ width: `${contactProgress * 100}%` }}
                        transition={{ duration: 0.16, ease: 'linear' }}
                        className="h-full rounded-full bg-berry"
                      />
                    </div>

                    <div className="mt-1 flex items-center justify-between gap-2 text-[9px] font-semibold text-plum/40">
                      <span>
                        {isActive
                          ? `${formatVoicemailDuration(
                              contactElapsed,
                            )} de ${formatVoicemailDuration(contactDuration)}`
                          : isHeard
                            ? 'Mensaje escuchado'
                            : 'Toca play para escuchar'}
                      </span>
                      {isContactPlaying && (
                        <span className="inline-flex items-center gap-1 text-berry">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-berry"
                          />
                          Reproduciendo
                        </span>
                      )}
                    </div>

                    {hasError && (
                      <p
                        role="alert"
                        className="mt-2 flex items-start gap-1.5 rounded-xl bg-berry/10 px-2.5 py-1.5 text-[10px] leading-relaxed font-semibold text-berry"
                      >
                        <AlertCircle
                          size={12}
                          strokeWidth={2}
                          className="mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        No pudimos reproducir este mensaje. Toca play para
                        intentarlo otra vez.
                      </p>
                    )}
                  </article>
                </motion.li>
              )
            })}
          </ol>
        </CraftCard>
      </motion.section>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.24, duration: 0.45, ease: 'easeOut' }}
        className="relative mt-6 overflow-hidden rounded-3xl border border-dashed border-berry/40 bg-[#FFFDF9] p-4 text-center"
      >
        <span
          aria-hidden="true"
          className="absolute -top-1.5 left-7 h-3.5 w-14 -rotate-6 rounded-[2px] border border-petal/25 bg-canvas/85"
        />
        <Heart
          size={18}
          strokeWidth={1.9}
          className="mx-auto text-berry"
          aria-hidden="true"
        />
        <p className="mt-2 font-hand text-2xl leading-snug text-berry">
          Los mensajes no se borran. Las voces que te quieren tampoco.
        </p>
        <p className="mt-1.5 text-[11px] leading-relaxed text-plum/60">
          Vuelve cuando quieras, repite el que te sacó una sonrisa y recuerda
          que siempre hay alguien dejándote un recado.
        </p>
        <p className="mt-2 text-[9px] font-bold tracking-[0.14em] text-plum/35 uppercase">
          P. D. Si alguno suena a melodía, es el buzón afinando la garganta.
        </p>
      </motion.div>

      <Link
        to="/calendario"
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-full border border-petal bg-canvas/70 px-6 py-3.5 text-sm font-semibold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
      >
        <ArrowRight
          size={16}
          strokeWidth={2}
          className="rotate-180"
          aria-hidden="true"
        />
        Volver al calendario
      </Link>
    </div>
  )
}
