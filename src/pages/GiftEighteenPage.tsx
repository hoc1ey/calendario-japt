import { useEffect } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Disc3,
  Heart,
  Library,
  Music,
} from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { AutumnLeavesOverlay } from '../components/AutumnLeavesOverlay'
import { CraftCard } from '../components/CraftCard'
import { useBirthdayStore } from '../store/useBirthdayStore'
import { celebrate } from '../utils/confetti'
import {
  getSpotifyEmbedHeight,
  toSpotifyEmbedUrl,
  type SpotifyContentType,
} from '../utils/music'

/**
 * EDITABLE: reemplaza `spotifyUrl`, `title`, `type` ('track' | 'playlist') y
 * `note` por la canción o playlist elegida. El enlace normal de Spotify se
 * transforma automáticamente a su versión embebible.
 */
const GIFT_18_MUSIC_CONFIG: {
  id: string
  title: string
  type: SpotifyContentType
  spotifyUrl: string
  note: string
  addedFromBox: number
} = {
  id: 'gift-18-music',
  title: 'Un sonido más para tu colección',
  type: 'track',
  spotifyUrl: 'https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT9',
  note: 'Para que cada vez que abras tu biblioteca musical recuerdes este cumpleaños.',
  addedFromBox: 18,
}

export function GiftEighteenPage() {
  const markGiftVisited = useBirthdayStore((state) => state.markGiftVisited)
  const savedMusicItems = useBirthdayStore((state) => state.savedMusicItems)
  const unlockAndAddMusicItem = useBirthdayStore(
    (state) => state.unlockAndAddMusicItem,
  )
  const reduceMotion = useReducedMotion()

  const embedUrl = toSpotifyEmbedUrl(GIFT_18_MUSIC_CONFIG.spotifyUrl)
  const embedHeight = getSpotifyEmbedHeight(GIFT_18_MUSIC_CONFIG.type)
  const isSaved = savedMusicItems.some(
    (item) => item.id === GIFT_18_MUSIC_CONFIG.id,
  )

  useEffect(() => {
    markGiftVisited(18)
  }, [markGiftVisited])

  const handleAddToLibrary = () => {
    if (isSaved) {
      return
    }

    unlockAndAddMusicItem({
      id: GIFT_18_MUSIC_CONFIG.id,
      title: GIFT_18_MUSIC_CONFIG.title,
      type: GIFT_18_MUSIC_CONFIG.type,
      spotifyUrl: GIFT_18_MUSIC_CONFIG.spotifyUrl,
      addedFromBox: GIFT_18_MUSIC_CONFIG.addedFromBox,
      note: GIFT_18_MUSIC_CONFIG.note,
    })

    celebrate({ particleCount: 85, spread: 80, startVelocity: 34 })
  }

  return (
    <div className="relative px-5 pt-3 pb-12">
      <AutumnLeavesOverlay />

      <div className="relative z-10">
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
              <Music size={13} strokeWidth={1.9} aria-hidden="true" />
              Casilla 18 • Rincón Musical
            </p>
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-canvas text-berry shadow-sm">
              <Disc3 size={22} strokeWidth={1.6} aria-hidden="true" />
            </span>
          </div>

          <h1 className="relative mt-3 font-serif text-[2.25rem] leading-[1.04] text-plum sm:text-5xl">
            Un sonido más para tu colección
          </h1>

          <p className="relative mt-3 text-[15px] leading-relaxed text-plum/75">
            Escúchalo con calma y súmalo a tu Biblioteca Musical para tenerlo
            siempre a mano.
          </p>
        </motion.header>

        <CraftCard className="mt-5" ornament="rose">
          <div className="flex items-start gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-canvas text-berry">
              <Music size={20} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <div>
              <p className="font-hand text-xl leading-none text-berry">
                Para tu colección, Joss
              </p>
              <h2 className="mt-1 font-serif text-2xl leading-tight text-plum">
                {GIFT_18_MUSIC_CONFIG.title}
              </h2>
            </div>
          </div>

          <div className="mt-4 rounded-2xl border border-dashed border-petal/70 bg-canvas/80 p-2">
            {embedUrl ? (
              <iframe
                title={`Reproductor de Spotify: ${GIFT_18_MUSIC_CONFIG.title}`}
                src={embedUrl}
                width="100%"
                height={embedHeight}
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                allowFullScreen
                loading="lazy"
                className="block w-full rounded-2xl"
              />
            ) : (
              <p className="p-3 text-sm leading-relaxed text-plum/70">
                El enlace de Spotify necesita revisión. Edita
                GIFT_18_MUSIC_CONFIG al inicio del archivo.
              </p>
            )}
          </div>

          <div className="relative mt-4 -rotate-[0.5deg] rounded-2xl border border-petal/60 bg-canvas/90 p-4 shadow-sm">
            <span
              aria-hidden="true"
              className="absolute -top-1.5 left-8 h-3.5 w-12 -rotate-3 rounded-[2px] bg-petal/25"
            />
            <p className="font-hand text-xl leading-snug text-plum">
              “{GIFT_18_MUSIC_CONFIG.note}”
            </p>
          </div>
        </CraftCard>

        <motion.button
          type="button"
          onClick={handleAddToLibrary}
          disabled={isSaved}
          whileTap={isSaved || reduceMotion ? undefined : { scale: 0.97 }}
          aria-pressed={isSaved}
          className={`mt-5 flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold shadow-[0_14px_30px_-16px_rgba(200,109,124,0.9)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry ${
            isSaved
              ? 'cursor-default bg-petal/40 text-plum/70'
              : 'bg-berry text-canvas hover:bg-plum'
          }`}
        >
          {isSaved ? (
            <Check size={18} strokeWidth={2.1} aria-hidden="true" />
          ) : (
            <Heart size={18} strokeWidth={1.9} aria-hidden="true" />
          )}
          {isSaved
            ? 'Guardada en tu Biblioteca Musical ✓'
            : 'Agregar a Biblioteca Musical'}
        </motion.button>

        <div aria-live="polite" className="mt-3">
          {isSaved ? (
            <Link
              to="/biblioteca-musical"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-dashed border-petal bg-blush/60 px-6 py-3 text-sm font-semibold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
            >
              <Library size={17} strokeWidth={1.8} aria-hidden="true" />
              Abrir mi Biblioteca Musical
            </Link>
          ) : (
            <p className="text-center text-xs leading-relaxed text-plum/60">
              Al guardarla, la encontrarás siempre en el menú, dentro de tu
              Biblioteca Musical.
            </p>
          )}
        </div>

        <Link
          to="/calendario"
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-full border border-petal bg-canvas/70 px-6 py-3.5 text-sm font-semibold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
        >
          Continuar al Regalo 19
          <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
        </Link>

        <p className="mt-3 text-center font-hand text-lg leading-snug text-plum/55">
          La Casilla 19 ya te estará esperando.
        </p>
      </div>
    </div>
  )
}
