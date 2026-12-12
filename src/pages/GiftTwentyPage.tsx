import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  CheckCircle2,
  Feather,
  Heart,
  ImageOff,
  MoveHorizontal,
} from 'lucide-react'
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
} from 'motion/react'
import { Link } from 'react-router-dom'
import { CelebrationTrigger } from '../components/CelebrationTrigger'
import { CraftCard } from '../components/CraftCard'
import {
  GIFT_TWENTY_FAVORITE_KEY,
  TATTOO_IDEAS,
  type TattooIdea,
} from '../data/giftTwenty'
import { useBirthdayStore } from '../store/useBirthdayStore'

const GIFT_TWENTY_CELEBRATION_OPTIONS = {
  particleCount: 110,
  spread: 84,
  startVelocity: 34,
  origin: { x: 0.5, y: 0.32 },
}

function getStoredFavoriteId(): string | null {
  if (typeof window === 'undefined') {
    return null
  }

  try {
    const storedId = window.localStorage.getItem(GIFT_TWENTY_FAVORITE_KEY)
    return TATTOO_IDEAS.some((idea) => idea.id === storedId)
      ? storedId
      : null
  } catch {
    return null
  }
}

function persistFavoriteId(favoriteId: string | null) {
  try {
    if (favoriteId) {
      window.localStorage.setItem(GIFT_TWENTY_FAVORITE_KEY, favoriteId)
    } else {
      window.localStorage.removeItem(GIFT_TWENTY_FAVORITE_KEY)
    }
  } catch {
    // El recuerdo visual de la favorita sigue funcionando en esta sesión.
  }
}

const SLIDE_SPRING = { type: 'spring', stiffness: 260, damping: 30 } as const

type TattooGalleryProps = {
  idea: TattooIdea
}

function TattooGallery({ idea }: TattooGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<0 | 1>(0)
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({})
  const [hasInteracted, setHasInteracted] = useState(false)
  const viewportRef = useRef<HTMLDivElement | null>(null)
  const x = useMotionValue(0)
  const reduceMotion = useReducedMotion()

  const goToSlide = (nextIndex: 0 | 1) => {
    setActiveIndex(nextIndex)
    const width = viewportRef.current?.clientWidth ?? 0

    if (reduceMotion) {
      x.set(-nextIndex * width)
      return
    }

    animate(x, -nextIndex * width, SLIDE_SPRING)
  }

  useEffect(() => {
    if (reduceMotion || hasInteracted || activeIndex !== 0) {
      return
    }

    // La primera foto se asoma hacia la izquierda para insinuar el desliz.
    const controls = animate(x, [0, -10, 0, -6, 0], {
      duration: 1.2,
      delay: 1.8 + idea.number * 0.45,
      repeat: Infinity,
      repeatDelay: 4.2,
      ease: 'easeInOut',
    })

    return () => controls.stop()
  }, [activeIndex, hasInteracted, idea.number, reduceMotion, x])

  useEffect(() => {
    const handleResize = () => {
      const width = viewportRef.current?.clientWidth ?? 0
      x.set(-activeIndex * width)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [activeIndex, x])

  const handleDragEnd = (offsetX: number, velocityX: number) => {
    const width = viewportRef.current?.clientWidth ?? 0
    const threshold = Math.max(width * 0.18, 42)

    if (offsetX < -threshold || velocityX < -420) {
      goToSlide(1)
      return
    }

    if (offsetX > threshold || velocityX > 420) {
      goToSlide(0)
      return
    }

    goToSlide(activeIndex)
  }

  return (
    <div className="mt-4">
      <div
        ref={viewportRef}
        role="group"
        aria-roledescription="carrusel"
        aria-label={`Fotos de ${idea.title}. Desliza hacia la izquierda para ver la segunda foto y hacia la derecha para regresar a la primera.`}
        className="relative overflow-hidden rounded-2xl border border-dashed border-petal bg-canvas"
      >
        <span className="pointer-events-none absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-canvas/90 px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] text-berry uppercase shadow-sm">
          <Feather size={11} strokeWidth={2} aria-hidden="true" />
          Opción {idea.number}
        </span>

        <motion.div
          style={{ x }}
          drag="x"
          dragConstraints={viewportRef}
          dragElastic={0.12}
          dragMomentum={false}
          onDragStart={() => setHasInteracted(true)}
          onDragEnd={(_event, info) =>
            handleDragEnd(info.offset.x, info.velocity.x)
          }
          className="flex w-[200%] cursor-grab touch-pan-y active:cursor-grabbing"
        >
          {idea.images.map((image, index) => {
            const isActive = index === activeIndex
            const isFailed = failedImages[index] === true

            return (
              <div
                key={image.src}
                aria-hidden={!isActive}
                data-active={isActive ? 'true' : 'false'}
                className="relative aspect-square w-1/2 shrink-0 overflow-hidden bg-canvas"
              >
                {isFailed ? (
                  <div
                    role="img"
                    aria-label={`${image.alt}. La imagen aún no está disponible.`}
                    className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[linear-gradient(155deg,#FAF5F6_0%,#F7E8EA_58%,#EED6D8_100%)] px-6 text-center"
                  >
                    <span className="grid h-14 w-14 place-items-center rounded-full bg-canvas text-berry shadow-sm">
                      <ImageOff size={24} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-hand text-2xl leading-none text-berry">
                        Esta foto aún está en el tintero
                      </p>
                      <p className="mt-1.5 text-[12px] leading-relaxed font-semibold text-plum/65">
                        Cuando la imagen esté en la carpeta, aparecerá aquí sin
                        romper el marco.
                      </p>
                    </div>
                    <code className="rounded-full border border-dashed border-berry/40 bg-canvas/80 px-3 py-1 text-[9px] font-bold tracking-[0.08em] text-berry">
                      {image.src}
                    </code>
                  </div>
                ) : (
                  <>
                    <img
                      src={image.src}
                      alt={image.alt}
                      onError={() =>
                        setFailedImages((current) => ({
                          ...current,
                          [index]: true,
                        }))
                      }
                      draggable={false}
                      className="h-full w-full object-cover select-none"
                    />
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center bg-gradient-to-t from-plum/55 to-transparent p-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-canvas/40 bg-plum/55 px-2.5 py-1 text-[10px] font-bold text-canvas backdrop-blur-sm">
                        <MoveHorizontal
                          size={12}
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        {index === 0
                          ? 'Desliza para ver la otra foto'
                          : 'Desliza para regresar'}
                      </span>
                    </span>
                  </>
                )}
              </div>
            )
          })}
        </motion.div>
      </div>

      <div className="mt-2 flex items-center justify-between gap-3">
        <p
          aria-live="polite"
          className="font-hand text-lg leading-none text-plum/60"
        >
          Foto {activeIndex + 1} de 2
        </p>
        <div
          role="group"
          aria-label={`Cambiar foto de ${idea.title}`}
          className="flex items-center gap-1.5"
        >
          {[0, 1].map((index) => (
            <button
              key={index}
              type="button"
              onClick={() => goToSlide(index as 0 | 1)}
              aria-label={
                index === 0
                  ? `Ver la primera foto de ${idea.title}`
                  : `Ver la segunda foto de ${idea.title}`
              }
              aria-pressed={activeIndex === index}
              className={`h-2.5 rounded-full border transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry ${
                activeIndex === index
                  ? 'w-6 border-berry bg-berry'
                  : 'w-2.5 border-berry/40 bg-canvas hover:bg-blush'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

type TattooCardProps = {
  idea: TattooIdea
  isFavorite: boolean
  onToggleFavorite: (idea: TattooIdea) => void
}

function TattooCard({
  idea,
  isFavorite,
  onToggleFavorite,
}: TattooCardProps) {
  return (
    <CraftCard
      className={`border border-dashed border-petal transition-shadow ${isFavorite ? 'ring-2 ring-berry/35' : ''
        }`}
      ornament={idea.number === 1 ? 'cat' : idea.number === 2 ? 'rose' : 'none'}
    >
      <div className="flex items-start justify-between gap-3 pr-8">
        <div>
          <p className="text-[10px] font-bold tracking-[0.16em] text-berry uppercase">
            Opción {idea.number} · Tatuaje con historia
          </p>
          <h2
            id={`tattoo-title-${idea.id}`}
            className="mt-1 font-serif text-2xl leading-tight text-plum"
          >
            {idea.title}
          </h2>
        </div>

        {isFavorite && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-berry px-2.5 py-1 text-[9px] font-bold tracking-[0.1em] text-canvas uppercase">
            <CheckCircle2 size={12} strokeWidth={2.2} aria-hidden="true" />
            Tu favorita
          </span>
        )}
      </div>

      <TattooGallery idea={idea} />

      <p className="mt-2 text-[14px] leading-relaxed text-plum/80">
        {idea.description}
      </p>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-petal/70 pt-3">

        <button
          type="button"
          onClick={() => onToggleFavorite(idea)}
          aria-pressed={isFavorite}
          aria-label={
            isFavorite
              ? `Quitar ${idea.title} de tus favoritas`
              : `Marcar ${idea.title} como favorita`
          }
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry ${isFavorite
              ? 'border-berry bg-berry text-canvas'
              : 'border-dashed border-berry/45 bg-canvas/75 text-berry hover:bg-blush'
            }`}
        >
          <Heart
            size={13}
            strokeWidth={2}
            fill={isFavorite ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
          {isFavorite ? 'Tu favorita' : 'Marcar favorita'}
        </button>
      </div>
    </CraftCard>
  )
}

export function GiftTwentyPage() {
  const markGiftVisited = useBirthdayStore((state) => state.markGiftVisited)
  const [isFirstVisit] = useState(
    () => !useBirthdayStore.getState().openedBoxes.includes(20),
  )
  const [favoriteId, setFavoriteId] = useState<string | null>(
    getStoredFavoriteId,
  )
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    markGiftVisited(20)
  }, [markGiftVisited])

  const handleToggleFavorite = (idea: TattooIdea) => {
    const nextFavoriteId = favoriteId === idea.id ? null : idea.id
    setFavoriteId(nextFavoriteId)
    persistFavoriteId(nextFavoriteId)
  }

  const favoriteIdea =
    TATTOO_IDEAS.find((idea) => idea.id === favoriteId) ?? null

  return (
    <div className="relative px-5 pt-3 pb-12">
      <CelebrationTrigger
        active={isFirstVisit}
        options={GIFT_TWENTY_CELEBRATION_OPTIONS}
      />

      <p className="mt-5 inline-flex items-center gap-2 font-hand text-2xl leading-none text-berry">
        Casilla 20 • Tatuajes con Historia
      </p>
      <h1 className="mt-1 font-serif text-[2.35rem] leading-[1.05] text-plum sm:text-5xl">
        Ideas de Tatuajes Basadas en Tus Gatitos
      </h1>
      <p className="mt-3 text-[15px] leading-relaxed text-plum/75">
        Tres ideas de tatuajes no tribales, de línea ultra fina y trazo abierto.
        Nacen de un pequeño detalle de la silueta de tus gatitos y se prolongan
        de forma sutil y orgánica hacia otros elementos, sin cerrar el dibujo.
        Cada opción tiene dos fotos: desliza hacia la izquierda para ver la
        segunda y hacia la derecha para regresar a la primera.
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[10px] font-bold tracking-[0.1em] text-berry uppercase">
        <span className="rounded-full border border-dashed border-berry/40 bg-canvas/80 px-2.5 py-1">
          3 opciones
        </span>
        <span className="rounded-full border border-dashed border-berry/40 bg-canvas/80 px-2.5 py-1">
          2 fotos por opción
        </span>
        <span className="rounded-full border border-dashed border-berry/40 bg-canvas/80 px-2.5 py-1">
          Desliza la primera
        </span>
      </div>

      <section aria-label="Las tres ideas de tatuajes" className="mt-6">
        <div className="space-y-5">
          {TATTOO_IDEAS.map((idea, index) => (
            <motion.article
              key={idea.id}
              aria-labelledby={`tattoo-title-${idea.id}`}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: reduceMotion ? 0 : 0.08 + index * 0.08,
                duration: 0.4,
                ease: 'easeOut',
              }}
            >
              <TattooCard
                idea={idea}
                isFavorite={favoriteId === idea.id}
                onToggleFavorite={handleToggleFavorite}
              />
            </motion.article>
          ))}
        </div>
      </section>

      {favoriteIdea && (
        <p className="mt-4 rounded-2xl border border-dashed border-petal bg-blush/60 px-4 py-3 text-center font-hand text-xl leading-snug text-plum/70">
          Tu favorita quedó guardada: {favoriteIdea.title}.
        </p>
      )}

      <p className="mt-6 text-center font-hand text-xl leading-snug text-plum/55">
        Para Anahí, que convierte cualquier trazo pequeño en un recuerdo
        enorme. Y sí, tus gatitos siguen siendo los verdaderos artistas.
      </p>

      <Link
        to="/calendario"
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-full border border-dashed border-petal bg-canvas/70 px-6 py-3 text-sm font-semibold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
      >
        <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
        Volver al calendario
      </Link>
    </div>
  )
}
