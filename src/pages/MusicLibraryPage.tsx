import { useEffect } from 'react'
import {
  ArrowLeft,
  Disc3,
  Library,
  ListMusic,
  Music2,
  Sparkles,
} from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { CraftCard } from '../components/CraftCard'
import {
  useBirthdayStore,
  type MusicItem,
} from '../store/useBirthdayStore'
import { getSpotifyEmbedHeight, toSpotifyEmbedUrl } from '../utils/music'

function MusicCard({ item, index }: { item: MusicItem; index: number }) {
  const embedUrl = toSpotifyEmbedUrl(item.spotifyUrl)
  const isPlaylist = item.type === 'playlist'
  const Icon = isPlaylist ? ListMusic : Music2
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: reduceMotion ? 0 : index * 0.06,
        duration: 0.3,
        ease: 'easeOut',
      }}
    >
      <CraftCard ornament="none">
        <article aria-label={item.title}>
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] font-bold tracking-[0.14em] text-berry uppercase">
                <span className="inline-flex items-center gap-1 rounded-full bg-berry/10 px-2.5 py-0.5">
                  <Icon size={12} strokeWidth={2} aria-hidden="true" />
                  {isPlaylist ? 'Playlist' : 'Canción'}
                </span>
                <span className="rounded-full bg-canvas/80 px-2.5 py-0.5 text-plum/65">
                  Regalo #{item.addedFromBox}
                </span>
              </p>
              <h2 className="mt-2 font-serif text-2xl leading-tight text-plum">
                {item.title}
              </h2>
              {item.note && (
                <p className="mt-1.5 text-sm leading-relaxed text-plum/70">
                  {item.note}
                </p>
              )}
            </div>

            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-canvas text-berry shadow-sm">
              <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
            </span>
          </div>

          <div className="mt-4 rounded-2xl border border-dashed border-petal/70 bg-canvas/80 p-2">
            {embedUrl ? (
              <iframe
                title={`Reproductor de Spotify: ${item.title}`}
                src={embedUrl}
                width="100%"
                height={getSpotifyEmbedHeight(item.type)}
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                allowFullScreen
                loading="lazy"
                className="block w-full rounded-2xl"
              />
            ) : (
              <p className="p-3 text-sm leading-relaxed text-plum/70">
                No pudimos preparar este reproductor. Revisa el enlace de
                Spotify guardado para esta melodía.
              </p>
            )}
          </div>
        </article>
      </CraftCard>
    </motion.div>
  )
}

export function MusicLibraryPage() {
  const isMusicLibraryUnlocked = useBirthdayStore(
    (state) => state.isMusicLibraryUnlocked,
  )
  const savedMusicItems = useBirthdayStore((state) => state.savedMusicItems)
  const markMusicLibraryVisited = useBirthdayStore(
    (state) => state.markMusicLibraryVisited,
  )
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (isMusicLibraryUnlocked) {
      markMusicLibraryVisited()
    }
  }, [isMusicLibraryUnlocked, markMusicLibraryVisited])

  const savedCount = savedMusicItems.length

  return (
    <div className="px-5 pt-3 pb-12">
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
            <Library size={13} strokeWidth={1.9} aria-hidden="true" />
            Tu rincón sonoro
          </p>
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-canvas text-berry shadow-sm">
            <Disc3 size={22} strokeWidth={1.6} aria-hidden="true" />
          </span>
        </div>

        <h1 className="relative mt-3 font-serif text-[2.35rem] leading-[1.02] text-plum sm:text-5xl">
          Biblioteca Musical
        </h1>

        <p className="relative mt-3 text-[15px] leading-relaxed text-plum/75">
          Canciones y playlists que te recuerdan a nosotros, reunidas en un solo
          lugar para que las escuches cuando quieras.
        </p>

        <div className="relative mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-dashed border-petal/70 pt-3 text-[11px] font-semibold text-plum/60">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles size={14} strokeWidth={1.8} aria-hidden="true" />
            {savedCount} {savedCount === 1 ? 'melodía guardada' : 'melodías guardadas'}
          </span>
          <span>Se expande con cada casilla</span>
        </div>
      </motion.header>

      {savedMusicItems.length === 0 ? (
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-5 rounded-3xl border border-dashed border-petal bg-blush/60 px-5 py-8 text-center"
        >
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-canvas text-berry">
            <Library size={24} strokeWidth={1.7} aria-hidden="true" />
          </span>
          <h2 className="mt-3 font-serif text-2xl leading-tight text-plum">
            {isMusicLibraryUnlocked
              ? 'Tu biblioteca está lista para su primera melodía'
              : 'Esta biblioteca todavía está cerrada'}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-plum/70">
            {isMusicLibraryUnlocked
              ? 'Vuelve a la Casilla 6 y guarda su canción para que empiece a sonar aquí.'
              : 'Abre la Casilla 6, escucha la canción que te dejé y guárdala para estrenar tu rincón musical.'}
          </p>
          <Link
            to="/regalo/6"
            className="mt-4 inline-flex items-center justify-center rounded-full bg-berry px-5 py-2.5 text-sm font-bold text-canvas transition-colors hover:bg-plum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            Ir a la Casilla 6
          </Link>
        </motion.div>
      ) : (
        <section aria-label="Melodías guardadas" className="mt-5 space-y-4">
          {savedMusicItems.map((item, index) => (
            <MusicCard key={item.id} item={item} index={index} />
          ))}
        </section>
      )}

      <p className="mt-6 text-center font-hand text-lg leading-snug text-plum/55">
        Las playlists de las próximas casillas también vivirán aquí.
      </p>
    </div>
  )
}
