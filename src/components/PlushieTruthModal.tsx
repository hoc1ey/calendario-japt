import { useCallback, useEffect, useState } from 'react'
import { Camera, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'

type PlushieTruthModalProps = {
  open: boolean
  onClose: () => void
  imageUrl?: string
}

function CatSticker() {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      className="absolute -right-2 -bottom-2 h-10 w-10 rotate-6 drop-shadow-sm"
    >
      <circle
        cx="20"
        cy="21"
        r="13"
        fill="#FAF5F6"
        stroke="#C86D7C"
        strokeWidth="1.8"
      />
      <path
        d="m9 13 1.5 8 7-3M31 13l-1.5 8-7-3"
        fill="#EED6D8"
        stroke="#C86D7C"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M15 20c.8-.8 2.2-.8 3 0M22 20c.8-.8 2.2-.8 3 0"
        stroke="#4A252C"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M20 23v2M17.5 26.5c1 1 4 1 5 0"
        stroke="#C86D7C"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M12.5 24h-4M13 27l-3.5 1.5M27.5 24h4M27 27l3.5 1.5"
        stroke="#4A252C"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function PlushieTruthModal({
  open,
  onClose,
  imageUrl,
}: PlushieTruthModalProps) {
  const reduceMotion = useReducedMotion()
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageFailed, setImageFailed] = useState(false)

  const handleClose = useCallback(() => {
    setImageLoaded(false)
    setImageFailed(false)
    onClose()
  }, [onClose])

  useEffect(() => {
    if (!open) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [open, handleClose])

  const showPlaceholder = !imageUrl || imageFailed || !imageLoaded

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="plushie-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={handleClose}
          className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-plum/40 p-4 backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="plushie-truth-title"
            onClick={(event) => event.stopPropagation()}
            initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.26, ease: 'easeOut' }}
            className="relative my-auto w-full max-w-sm rounded-3xl bg-canvas p-5 shadow-craft"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Cerrar resultado más certero"
              className="absolute top-4 right-4 grid h-9 w-9 place-items-center rounded-full border border-petal/40 bg-canvas text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
            >
              <X size={18} strokeWidth={1.75} aria-hidden="true" />
            </button>

            <p className="pr-10 text-[10px] font-bold tracking-[0.2em] text-berry uppercase">
              Resultado más certero
            </p>
            <h2
              id="plushie-truth-title"
              className="mt-1 font-serif text-3xl leading-tight text-plum"
            >
              Seamos honestos...
            </h2>

            <div className="mt-4 rounded-3xl border-2 border-dashed border-petal bg-blush p-4">
              <p className="text-sm leading-relaxed text-plum">
                ¿Por qué te esfuerzas tanto por tratar de convencerte de que no
                eres malcriada y caprichosa? No tiene caso negarlo... para mí
                literalmente te ves así, tal cual como el peluche que te
                regalé.
              </p>

              <figure className="relative mx-auto mt-4 aspect-square w-full max-w-[230px] -rotate-1 rounded-2xl bg-white p-3 pb-7 shadow-md">
                <span
                  aria-hidden="true"
                  className="absolute -top-2 left-1/2 h-4 w-16 -translate-x-1/2 -rotate-3 rounded-[2px] border border-petal/20 bg-petal/50"
                />
                <div className="relative h-full w-full overflow-hidden rounded-xl border-2 border-dashed border-petal bg-canvas">
                  {showPlaceholder && (
                    <div className="absolute inset-0 grid place-items-center px-4 text-center">
                      <div>
                        <Camera
                          size={28}
                          strokeWidth={1.5}
                          aria-hidden="true"
                          className="mx-auto text-berry"
                        />
                        <p className="mt-1.5 text-[11px] font-semibold leading-snug text-plum/60">
                          Foto del peluche (evidencia irrefutable)
                        </p>
                      </div>
                    </div>
                  )}
                  {imageUrl && !imageFailed && (
                    <img
                      src={imageUrl}
                      alt="Peluche que se parece a Anahí"
                      onLoad={() => setImageLoaded(true)}
                      onError={() => setImageFailed(true)}
                      className={`h-full w-full rounded-xl object-cover transition-opacity duration-300 ${
                        imageLoaded ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  )}
                </div>
                <figcaption className="absolute inset-x-0 bottom-1 text-center font-hand text-xl leading-none text-berry">
                  Tu retrato oficial, sin filtros
                </figcaption>
                <CatSticker />
              </figure>
            </div>

            <Link
              to="/calendario"
              onClick={handleClose}
              className="mt-5 flex w-full items-center justify-center rounded-full bg-petal px-6 py-3.5 text-center text-sm font-bold text-canvas shadow-[0_14px_30px_-16px_rgba(200,109,124,0.9)] transition-colors hover:bg-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
            >
              Aceptar mi destino y volver al calendario
            </Link>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
