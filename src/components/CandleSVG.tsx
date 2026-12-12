import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

type CandleSVGProps = {
  /** Color artesanal del cuerpo de la vela. */
  color: string
  /** La llama se enciende solo después de guardar el deseo. */
  isLit?: boolean
  /** Cuando se soplan las velas, queda una pequeña voluta de humo. */
  isBlown?: boolean
  /** Número de vela: se usa para variar el ritmo de la llama. */
  seed: number
  className?: string
}

/**
 * Vela artesanal con llama orgánica.
 *
 * La oscilación, el parpadeo y las microchispas se animan con `motion/react`
 * sobre SVG. Así las 24 velitas comparten una animación ligera y no hace falta
 * montar un canvas de partículas por cada llama.
 */
export function CandleSVG({
  color,
  isLit = false,
  isBlown = false,
  seed,
  className = '',
}: CandleSVGProps) {
  const reduceMotion = useReducedMotion()
  const flickerDuration = 1.35 + (seed % 4) * 0.16
  const delay = (seed % 7) * 0.09

  return (
    <svg
      viewBox="0 0 22 55"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {/* Base de cera y plato diminuto */}
      <ellipse cx="11" cy="53.5" rx="7.2" ry="2.4" fill="#4A252C" opacity=".12" />
      <ellipse cx="11" cy="52" rx="5.4" ry="1.7" fill="#FAF5F6" opacity=".8" />

      {/* Cuerpo de la vela */}
      <rect x="7" y="16" width="8" height="36" rx="3.2" fill={color} />
      <rect
        x="7.8"
        y="17"
        width="2.4"
        height="33.4"
        rx="1.2"
        fill="#FAF5F6"
        opacity=".28"
      />
      <path
        d="M7 23.5h8M7 30.5h8M7 37.5h8M7 44.5h8"
        stroke="#FAF5F6"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity=".42"
      />
      <ellipse cx="11" cy="16.4" rx="4" ry="1.6" fill="#FAF5F6" opacity=".85" />
      <path
        d="M8.6 16.1c.4-1.5 4.4-1.5 4.8 0"
        stroke="#4A252C"
        strokeWidth=".8"
        strokeLinecap="round"
        opacity=".28"
        fill="none"
      />

      {/* Pabilo */}
      <path
        d="M11 16v-5.2"
        stroke="#4A252C"
        strokeWidth="1.15"
        strokeLinecap="round"
      />

      {isLit ? (
        <AnimatePresence initial={false}>
          <motion.g
            key="flame"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.7, y: 2 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scaleY: 0.16, y: -3 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            style={{
              transformBox: 'fill-box',
              transformOrigin: 'center bottom',
            }}
          >
            {/* Halo cálido */}
            <motion.circle
              cx="11"
              cy="8.8"
              r="8.4"
              fill="#F3C27C"
              animate={
                reduceMotion
                  ? { opacity: 0.18 }
                  : { opacity: [0.14, 0.3, 0.18, 0.26, 0.14] }
              }
              transition={{
                duration: flickerDuration,
                repeat: Infinity,
                ease: 'easeInOut',
                delay,
              }}
            />

            {/* Llama viva */}
            <motion.g
              style={{
                transformBox: 'fill-box',
                transformOrigin: 'center bottom',
              }}
              animate={
                reduceMotion
                  ? undefined
                  : {
                      rotate: [-3.5, 3, -1.5, 4, -3.5],
                      scaleY: [1, 1.1, 0.94, 1.06, 1],
                      scaleX: [1, 0.94, 1.04, 0.96, 1],
                    }
              }
              transition={{
                duration: flickerDuration,
                repeat: Infinity,
                ease: 'easeInOut',
                delay,
              }}
            >
              <path
                d="M11 1.6c2.9 3.4 4.5 5.8 4.5 8.3a4.5 4.5 0 0 1-9 0c0-2.5 1.6-4.9 4.5-8.3Z"
                fill="#E8A45B"
              />
              <path
                d="M11 4.9c1.5 1.9 2.3 3.3 2.3 4.7a2.3 2.3 0 0 1-4.6 0c0-1.4.8-2.8 2.3-4.7Z"
                fill="#F7D27D"
              />
              <path
                d="M11 7.6c.6.9.9 1.6.9 2.2a.9.9 0 0 1-1.8 0c0-.6.3-1.3.9-2.2Z"
                fill="#FFF8E6"
              />
            </motion.g>

            {/* Microchispas: solo en algunas velitas para no recargar el SVG */}
            {!reduceMotion && seed % 3 === 0 && (
              <>
                <motion.circle
                  cx="8.4"
                  cy="6.4"
                  r=".75"
                  fill="#F7D27D"
                  animate={{ y: [2, -8], opacity: [0, 0.9, 0] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: 'easeOut',
                    delay: delay + 0.2,
                  }}
                />
                <motion.circle
                  cx="13.8"
                  cy="8.2"
                  r=".55"
                  fill="#F6C77A"
                  animate={{ y: [1, -10], opacity: [0, 0.75, 0] }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: 'easeOut',
                    delay: delay + 0.75,
                  }}
                />
              </>
            )}
          </motion.g>
        </AnimatePresence>
      ) : isBlown ? (
        <motion.path
          d="M11 10.5c-1.8-2.1 2-3.2 0-5.3"
          fill="none"
          stroke="#9C878A"
          strokeWidth="1.1"
          strokeLinecap="round"
          animate={
            reduceMotion
              ? { opacity: 0.3 }
              : { y: [-1, -7], opacity: [0.55, 0] }
          }
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: 'easeOut',
            delay,
          }}
        />
      ) : (
        <circle cx="11" cy="10.4" r=".9" fill="#4A252C" opacity=".35" />
      )}
    </svg>
  )
}
