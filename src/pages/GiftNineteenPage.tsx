import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Feather,
  ImageOff,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { AutumnLeavesOverlay } from '../components/AutumnLeavesOverlay'
import { CelebrationTrigger } from '../components/CelebrationTrigger'
import { CraftCard } from '../components/CraftCard'
import { GiftPageHeader } from '../components/GiftPageHeader'
import { useBirthdayStore } from '../store/useBirthdayStore'

/**
 * EDITABLE: cambia el título, las estrofas y la firma del poema.
 * Cada estrofa puede llevar saltos de línea; se respetan al mostrarla.
 */
const GIFT_19_POEM_CONFIG: {
  title: string
  stanzas: string[]
  signOff: string
} = {
  title: 'Poema para cuando el día pesa',
  stanzas: [
    'Hay días que se cuelan por la ventana\ncon las manos vacías y el paso lento;\npor eso te guardé, entre estas letras,\nun poquito de sol y de silencio.',
    'Si preguntas por nosotros, te respondo:\nsomos dos tazas tibias en la misma mesa,\nla risa que se escapa de un mensaje\ny un plan absurdo que al final nos queda.',
    'Que no te asuste el ruido de la prisa,\nni esa costumbre tuya de cargar el mundo:\naquí tienes un hombro y una pausa,\ny un gato que te mira muy profundo.',
    'Cuando la duda se siente a tu lado,\nrespira: el cariño no lleva prisa.\nYo me quedo, con café y con manías,\npor si la vida nos presta otra sonrisa.',
  ],
  signOff:
    'Para Anahí, mi persona favorita en cualquier universo y en cualquier canción. — José',
}

const GIFT_19_PAGE_COPY = {
  eyebrow: 'Regalo #19 • Poema en Voz y Letra',
  title: 'Un poema para escuchar y guardar',
  subtitle: 'Tómate un respiro, dale play a la voz y léelo despacio.',
}

const POEM_CELEBRATION_OPTIONS = {
  particleCount: 95,
  spread: 78,
  startVelocity: 32,
  origin: { x: 0.5, y: 0.3 },
}

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '0:00'
  }

  const totalSeconds = Math.floor(seconds)
  const minutes = Math.floor(totalSeconds / 60)
  const remainingSeconds = totalSeconds % 60

  return `${minutes}:${String(remainingSeconds).padStart(2, '0')}`
}

export function GiftNineteenPage() {
  const markGiftVisited = useBirthdayStore((state) => state.markGiftVisited)
  const [isFirstVisit] = useState(
    () => !useBirthdayStore.getState().openedBoxes.includes(19),
  )
  const reduceMotion = useReducedMotion()

  const audioRef = useRef<HTMLAudioElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [audioError, setAudioError] = useState(false)
  const [gifFailed, setGifFailed] = useState(false)

  useEffect(() => {
    markGiftVisited(19)
  }, [markGiftVisited])

  const progressPercent =
    duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0

  const handleTogglePlayback = () => {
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
    setIsPlaying(true)

    try {
      const playback = audio.play()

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

  const handleSeek = (event: ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(event.target.value)

    if (!Number.isFinite(nextTime)) {
      return
    }

    if (audioRef.current) {
      audioRef.current.currentTime = nextTime
    }

    setCurrentTime(Math.max(0, nextTime))
  }

  const handleLoadedMetadata = () => {
    const audio = audioRef.current

    if (!audio) {
      return
    }

    setDuration(Number.isFinite(audio.duration) ? audio.duration : 0)
    setCurrentTime(Number.isFinite(audio.currentTime) ? audio.currentTime : 0)
  }

  return (
    <div className="relative px-5 pt-3 pb-12">
      <CelebrationTrigger
        active={isFirstVisit}
        options={POEM_CELEBRATION_OPTIONS}
      />
      <AutumnLeavesOverlay
        variant="leaves"
        className="z-50"
        count={12}
        speed={[0.3, 0.75]}
        opacity={[0.45, 0.72]}
        radius={[9, 15]}
      />

      <div className="relative z-10">


        <GiftPageHeader
          eyebrow={GIFT_19_PAGE_COPY.eyebrow}
          title={GIFT_19_PAGE_COPY.title}
          description={GIFT_19_PAGE_COPY.subtitle}
        />

        {/* Bloque 1: GIF vertical */}
        <motion.section
          aria-labelledby="gift-19-gif-heading"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.45, ease: 'easeOut' }}
          className="mt-7"
        >
          <CraftCard className="mx-auto max-w-xs" ornament="rose">
            <div className="flex items-center gap-2 pr-8">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-canvas text-berry">
                <Sparkles size={17} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div>
                <p className="text-[10px] font-bold tracking-[0.16em] text-berry uppercase">
                  Un instante en movimiento
                </p>
                <h2
                  id="gift-19-gif-heading"
                  className="font-serif text-lg leading-tight text-plum"
                >
                  La Casilla 19, en imagen
                </h2>
              </div>
            </div>

            <div className="relative mx-auto mt-4 max-w-[260px]">
              <div className="relative aspect-[9/16] overflow-hidden rounded-2xl border-2 border-white bg-canvas shadow-sm">
                {!gifFailed ? (
                  <img
                    src="../assets/gift-nineteen/gif.gif"
                    alt="Animación vertical Casilla 19"
                    onError={() => setGifFailed(true)}
                    className="w-full h-full object-cover rounded-2xl border-2 border-white shadow-sm"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label="Marco de respaldo de la animación vertical"
                    className="flex h-full w-full flex-col items-center justify-center gap-2 bg-blush/70 p-4 text-center"
                  >
                    <ImageOff
                      size={30}
                      strokeWidth={1.5}
                      className="text-berry/80"
                      aria-hidden="true"
                    />
                    <p className="font-hand text-xl leading-tight text-plum">
                      La animación todavía se está revelando
                    </p>
                    <p className="text-[11px] leading-relaxed text-plum/55">
                      Su espacio ya quedó reservado con cariño.
                    </p>
                  </div>
                )}
              </div>

              <span
                aria-hidden="true"
                className="absolute -top-2 left-5 h-3.5 w-14 -rotate-3 rounded-[2px] border border-petal/20 bg-canvas/85"
              />
            </div>

            <p className="mt-3 text-center font-hand text-lg leading-snug text-plum/60">
              Un detalle diminuto para mirar sin prisa.
            </p>
          </CraftCard>
        </motion.section>

        {/* Bloque 2: Poema en audio */}
        <motion.section
          aria-labelledby="gift-19-audio-heading"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.14, duration: 0.45, ease: 'easeOut' }}
          className="mt-6"
        >
          <CraftCard ornament="cat">
            <div className="flex items-start gap-3 pr-8">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-canvas text-berry">
                <Feather size={20} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div>
                <p className="font-hand text-xl leading-none text-berry">
                  Escúchalo con calma
                </p>
                <h2
                  id="gift-19-audio-heading"
                  className="mt-1 font-serif text-2xl leading-tight text-plum"
                >
                  Poema en audio
                </h2>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-dashed border-petal/70 bg-canvas/80 p-4">
              <div className="flex items-center gap-3.5">
                <motion.button
                  type="button"
                  onClick={handleTogglePlayback}
                  whileTap={reduceMotion ? undefined : { scale: 0.94 }}
                  aria-label={
                    isPlaying
                      ? 'Pausar poema en audio'
                      : 'Reproducir poema en audio'
                  }
                  aria-pressed={isPlaying}
                  className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-berry text-canvas shadow-[0_12px_26px_-14px_rgba(200,109,124,0.95)] transition-colors hover:bg-plum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
                >
                  {isPlaying ? (
                    <Pause size={22} strokeWidth={2} aria-hidden="true" />
                  ) : (
                    <Play
                      size={22}
                      strokeWidth={2}
                      className="ml-0.5"
                      aria-hidden="true"
                    />
                  )}
                </motion.button>

                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-bold tracking-[0.16em] text-berry uppercase">
                    Voz y pétalos
                  </p>
                  <p className="mt-0.5 font-hand text-xl leading-none text-plum">
                    {isPlaying ? 'Sonando despacito…' : 'Dale play cuando quieras'}
                  </p>
                </div>

                <span className="shrink-0 rounded-full bg-blush/80 px-2.5 py-1 font-mono text-[11px] font-bold text-plum/70">
                  {formatTime(duration)}
                </span>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="gift-19-audio-progress"
                  className="sr-only"
                >
                  Progreso del poema en audio
                </label>
                <input
                  id="gift-19-audio-progress"
                  type="range"
                  min={0}
                  max={duration > 0 ? duration : 0}
                  step={0.1}
                  value={duration > 0 ? Math.min(currentTime, duration) : 0}
                  onChange={handleSeek}
                  disabled={duration <= 0}
                  aria-label="Progreso del poema en audio"
                  style={{
                    background: `linear-gradient(to right, #C86D7C ${progressPercent}%, #EED6D8 ${progressPercent}%)`,
                  }}
                  className="h-2 w-full cursor-pointer appearance-none rounded-full accent-[#C86D7C] disabled:cursor-not-allowed disabled:opacity-60"
                />

                <div className="mt-2 flex items-center justify-between text-[11px] font-semibold text-plum/60">
                  <span>
                    {isPlaying ? 'Escuchando despacito' : 'Listo cuando quieras'}
                  </span>
                  <span>
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </span>
                </div>
              </div>

              <audio
                ref={audioRef}
                src="../assets/gift-nineteen/audio.mp3"
                preload="metadata"
                onLoadedMetadata={handleLoadedMetadata}
                onDurationChange={handleLoadedMetadata}
                onTimeUpdate={() => {
                  const audio = audioRef.current

                  if (!audio) {
                    return
                  }

                  setCurrentTime(
                    Number.isFinite(audio.currentTime) ? audio.currentTime : 0,
                  )
                  setDuration(
                    Number.isFinite(audio.duration) ? audio.duration : 0,
                  )
                }}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => {
                  setIsPlaying(false)
                  setCurrentTime(duration)
                }}
                onError={() => {
                  setIsPlaying(false)
                  setAudioError(true)
                }}
              />
            </div>

          </CraftCard>
        </motion.section>

        {/* Bloque 3: Poema escrito */}
        <motion.section
          aria-labelledby="gift-19-poem-heading"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.45, ease: 'easeOut' }}
          className="mt-6"
        >
          <CraftCard ornament="rose">
            <div className="flex items-start gap-3 pr-8">

              <h2
                id="gift-19-poem-heading"
                className="mt-1 font-serif text-2xl leading-tight text-plum text-center"
              >
                {GIFT_19_POEM_CONFIG.title}
              </h2>

            </div>

            <div
              data-testid="gift-19-poem"
              className="relative mt-5 rounded-2xl border border-dashed border-petal/60 bg-canvas/85 px-4 py-5 shadow-inner"
            >
              <span
                aria-hidden="true"
                className="absolute -top-2 right-8 h-4 w-12 rotate-3 rounded-[2px] border border-petal/20 bg-blush/70"
              />

              <div className="space-y-5">
                {GIFT_19_POEM_CONFIG.stanzas.map((stanza, index) => (
                  <p
                    key={index}
                    className="whitespace-pre-line text-[15px] leading-[1.9] text-plum/85 first-letter:font-serif first-letter:text-2xl first-letter:font-semibold first-letter:text-berry"
                  >
                    {stanza}
                  </p>
                ))}
              </div>

              <div
                aria-hidden="true"
                className="mx-auto my-5 flex items-center justify-center gap-2 text-petal"
              >
                <span className="h-px w-12 bg-petal/50" />
                <Feather size={13} strokeWidth={1.8} />
                <span className="h-px w-12 bg-petal/50" />
              </div>

              <p className="font-hand text-2xl leading-snug text-berry">
                {GIFT_19_POEM_CONFIG.signOff}
              </p>
            </div>

            <p className="mt-4 text-center text-[11px] leading-relaxed text-plum/55">
              Puedes volver a este poema las veces que quieras: ya quedó
              guardado en tu calendario.
            </p>
          </CraftCard>
        </motion.section>

        <Link
          to="/calendario"
          className=" mt-8 flex w-full items-center justify-center gap-2 rounded-full border border-petal bg-canvas/70 px-6 py-3.5 text-center text-sm font-semibold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
        >
          Continuar al calendario
          <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}
