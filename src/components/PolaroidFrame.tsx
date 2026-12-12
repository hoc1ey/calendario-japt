import { useEffect, useRef, useState } from 'react'
import { ImagePlus, Maximize2, Sparkles, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

type PolaroidFrameProps = {
  imageUrl?: string
  alt?: string
  caption?: string
  giftNumber?: number
  className?: string
}

type ImageStatus = 'loading' | 'loaded' | 'error'

export function PolaroidFrame({
  imageUrl,
  alt = 'Retrato ilustrado de Joss',
  caption = 'Así te veo: en casa, con tus gatos y Sherlock de guardia.',
  giftNumber = 10,
  className = '',
}: PolaroidFrameProps) {
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null)
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const reduceMotion = useReducedMotion()

  const imageStatus: ImageStatus = !imageUrl
    ? 'error'
    : failedSrc === imageUrl
      ? 'error'
      : loadedSrc === imageUrl
        ? 'loaded'
        : 'loading'
  const isLoaded = imageStatus === 'loaded'

  console.log(imageStatus);

  useEffect(() => {
    if (!isLightboxOpen) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsLightboxOpen(false)
      }
    }

    const previousOverflow = document.body.style.overflow
    const trigger = triggerRef.current
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus()
    }, 60)

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      trigger?.focus()
    }
  }, [isLightboxOpen])

  return (
    <>
      <figure className={`relative mx-auto w-full max-w-[300px] ${className}`}>
        <div className="relative -rotate-1 rounded-2xl border border-blush bg-white p-3 pb-2.5 shadow-[0_18px_38px_-24px_rgba(74,37,44,0.55)]">
          <span
            aria-hidden="true"
            className="absolute -top-3 left-1/2 z-20 h-6 w-24 -translate-x-1/2 -rotate-2 rounded-[2px] border border-petal/30 bg-petal/60 shadow-sm"
          />
          <span
            aria-hidden="true"
            className="absolute -top-2.5 left-1/2 z-10 h-6 w-24 -translate-x-1/2 rotate-1 rounded-[2px] bg-canvas/35"
          />

          {/* Espacio vertical fijo para el retrato: 3 de ancho por 4 de alto. */}
          <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-canvas">
            <div
              aria-hidden={isLoaded}
              className={`flex h-full w-full flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-petal bg-[linear-gradient(160deg,#FAF5F6_0%,#F7E8EA_58%,#EED6D8_100%)] px-6 text-center transition-opacity duration-500 ${isLoaded ? 'pointer-events-none opacity-0' : 'opacity-100'
                }`}
            >
              <span className="relative grid h-14 w-14 place-items-center rounded-full bg-canvas text-berry shadow-sm">
                <ImagePlus size={24} strokeWidth={1.7} aria-hidden="true" />
                <span className="absolute -right-1 -bottom-1 grid h-6 w-6 place-items-center rounded-full bg-berry text-canvas">
                  <Sparkles size={12} strokeWidth={2} aria-hidden="true" />
                </span>
              </span>
              <div>
                <p className="font-hand text-2xl leading-none text-berry">
                  Espacio reservado
                </p>
                <p className="mt-1.5 text-[12px] leading-relaxed font-semibold text-plum/65">
                  Aquí irá la fotografía vertical del Regalo {giftNumber}: tus
                  gatos, tus plantas y el detective Sherlock.
                </p>
              </div>
              <span className="rounded-full border border-dashed border-berry/40 bg-canvas/75 px-3 py-1 text-[9px] font-bold tracking-[0.14em] text-berry uppercase">
                Retrato en preparación
              </span>
            </div>

            {imageUrl && imageStatus !== 'error' && (
              <img
                src={imageUrl}
                alt={alt}
                onLoad={() => setLoadedSrc(imageUrl)}
                onError={() => setFailedSrc(imageUrl)}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
              />
            )}

            {isLoaded && (
              <button
                ref={triggerRef}
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                aria-label={`Ver ${alt} en grande`}
                className="group absolute inset-0 z-10 flex cursor-zoom-in items-end justify-end p-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-berry"
              >
                <span className="inline-flex items-center gap-1.5 rounded-full border border-canvas/40 bg-plum/55 px-2.5 py-1 text-[10px] font-bold text-canvas backdrop-blur-sm transition-colors group-hover:bg-berry">
                  <Maximize2 size={12} strokeWidth={2} aria-hidden="true" />
                  Ver en grande
                </span>
              </button>
            )}
          </div>

          <figcaption className="px-1 pt-2.5 pb-1 text-center">
            <p className="font-hand text-xl leading-tight text-plum/85">
              {caption}
            </p>
            <p className="mt-0.5 text-[8px] font-bold tracking-[0.18em] text-plum/40 uppercase">
              Retrato {giftNumber} · Edición 24 años
            </p>
          </figcaption>
        </div>
      </figure>

      <AnimatePresence>
        {isLightboxOpen && imageUrl && (
          <motion.div
            key="polaroid-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`Retrato en grande: ${alt}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
            onClick={() => setIsLightboxOpen(false)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-plum/70 p-5 backdrop-blur-sm"
          >
            <motion.div
              initial={
                reduceMotion ? false : { opacity: 0, y: 16, scale: 0.94 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 240, damping: 24 }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-sm rounded-3xl border-2 border-dashed border-petal bg-canvas p-3 shadow-2xl"
            >
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                aria-label="Cerrar retrato"
                className="absolute -top-3 -right-3 z-20 grid h-10 w-10 place-items-center rounded-full bg-berry text-canvas shadow-md transition-colors hover:bg-plum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
              >
                <X size={19} strokeWidth={2} aria-hidden="true" />
              </button>

              <div className="overflow-hidden rounded-2xl bg-blush/40">
                <img
                  src={imageUrl}
                  alt={alt}
                  className="max-h-[68vh] w-full object-contain"
                />
              </div>

              <p className="mt-2.5 px-2 text-center font-hand text-xl leading-tight text-plum">
                {caption}
              </p>
              <p className="mt-1 text-center text-[9px] font-bold tracking-[0.16em] text-plum/40 uppercase">
                Toca fuera o presiona Esc para cerrar
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
