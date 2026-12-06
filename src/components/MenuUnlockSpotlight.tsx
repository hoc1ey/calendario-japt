import { useEffect, useRef, useState } from 'react'
import { Menu, type LucideIcon } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

type MenuUnlockSpotlightProps = {
  open: boolean
  Icon: LucideIcon
  message: string
  menuActionLabel: string
  onDismiss: () => void
  onMenuActivate: () => void
}

type SpotGeometry = {
  top: number
  left: number
  width: number
  height: number
  viewportWidth: number
}

const RING_PADDING = 6

/**
 * Resalta el botón del menú hamburguesa con un anillo iluminado y una tarjeta
 * artesanal. Se usa para anunciar coleccionables nuevos sin sacar a Anahí de
 * la vista en la que está.
 */
export function MenuUnlockSpotlight({
  open,
  Icon,
  message,
  menuActionLabel,
  onDismiss,
  onMenuActivate,
}: MenuUnlockSpotlightProps) {
  const [geometry, setGeometry] = useState<SpotGeometry | null>(null)
  const reduceMotion = useReducedMotion()
  const dismissRef = useRef(onDismiss)

  useEffect(() => {
    dismissRef.current = onDismiss
  }, [onDismiss])

  useEffect(() => {
    if (!open) {
      return
    }

    const measure = () => {
      const trigger = document.getElementById('menu-trigger')

      if (!trigger) {
        return
      }

      const rect = trigger.getBoundingClientRect()

      setGeometry({
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height,
        viewportWidth: window.innerWidth,
      })
    }

    measure()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        dismissRef.current()
      }
    }

    window.addEventListener('resize', measure)
    window.addEventListener('scroll', measure, true)
    window.addEventListener('keydown', handleKeyDown)

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', measure, true)
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  const tooltipWidth = geometry
    ? Math.min(320, Math.max(0, geometry.viewportWidth - 32))
    : 320
  const spotCenterX = geometry ? geometry.left + geometry.width / 2 : 0
  const tooltipLeft = geometry
    ? Math.max(
        16,
        Math.min(spotCenterX - 40, geometry.viewportWidth - tooltipWidth - 16),
      )
    : 16
  const arrowLeft = Math.max(
    18,
    Math.min(spotCenterX - tooltipLeft - 12, tooltipWidth - 42),
  )

  const handleMenuActivate = () => {
    onDismiss()
    onMenuActivate()
  }

  return (
    <AnimatePresence>
      {open && geometry && (
        <motion.div
          key="menu-unlock-spotlight"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70]"
        >
          <div
            aria-hidden="true"
            onClick={onDismiss}
            className="absolute inset-0 bg-plum/65 backdrop-blur-[2px]"
          />

          <motion.button
            type="button"
            onClick={handleMenuActivate}
            aria-label={menuActionLabel}
            aria-describedby="menu-unlock-spotlight-copy"
            initial={false}
            whileTap={reduceMotion ? undefined : { scale: 0.94 }}
            className="absolute z-10 grid cursor-pointer place-items-center rounded-full border-2 border-petal bg-canvas text-plum ring-4 ring-canvas shadow-[0_0_30px_rgba(250,245,246,0.9)] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-berry"
            style={{
              top: geometry.top - RING_PADDING,
              left: geometry.left - RING_PADDING,
              width: geometry.width + RING_PADDING * 2,
              height: geometry.height + RING_PADDING * 2,
            }}
          >
            <Menu size={23} strokeWidth={1.75} aria-hidden="true" />

            {!reduceMotion && (
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full border-2 border-canvas"
                animate={{ opacity: [0.9, 0.15, 0.9], scale: [1, 1.35, 1] }}
                transition={{
                  duration: 1.9,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            )}
          </motion.button>

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Nuevo menú desbloqueado"
            initial={reduceMotion ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            style={{
              top: geometry.top + geometry.height + 18,
              left: tooltipLeft,
              width: tooltipWidth,
            }}
            onClick={(event) => event.stopPropagation()}
            className="absolute z-20 rounded-2xl border-2 border-petal bg-canvas p-4 shadow-xl"
          >
            <svg
              viewBox="0 0 24 12"
              aria-hidden="true"
              className="absolute -top-[11px] h-3 w-6"
              style={{ left: arrowLeft }}
            >
              <path
                d="M1 11 12 1l11 10"
                fill="#FAF5F6"
                stroke="#D49A9E"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>

            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-blush text-berry">
                <Icon size={19} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <div>
                <p className="font-hand text-xl leading-none text-berry">
                  Nuevo en tu menú
                </p>
                <p
                  id="menu-unlock-spotlight-copy"
                  className="mt-1.5 text-[13px] leading-relaxed font-semibold text-plum"
                >
                  {message}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onDismiss}
              className="mt-3 flex w-full items-center justify-center rounded-full bg-berry px-4 py-2.5 text-xs font-bold text-canvas shadow-md transition-colors hover:bg-plum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
            >
              Entendido
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
