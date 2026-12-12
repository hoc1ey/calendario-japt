import { useMemo } from 'react'
import Snowfall from 'react-snowfall'

const PETAL_ROSE = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28"><path d="M14 2c5.8 3.2 9.4 7.8 9.4 12.8 0 5.6-4.2 10.2-9.4 10.2s-9.4-4.6-9.4-10.2C4.6 9.8 8.2 5.2 14 2Z" fill="#D49A9E"/><path d="M14 6.5c2.4 4 3.4 8.2 2.8 13.6" stroke="#FAF5F6" stroke-width="1" stroke-linecap="round" opacity=".65" fill="none"/></svg>',
)}`

const PETAL_BLUSH = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M12 1.8c5 2.7 8 6.6 8 10.8 0 4.8-3.6 8.6-8 8.6s-8-3.8-8-8.6c0-4.2 3-8.1 8-10.8Z" fill="#EED6D8"/><path d="M12 5.4c2 3.4 2.8 7 2.2 11.3" stroke="#C86D7C" stroke-width=".8" stroke-linecap="round" opacity=".55" fill="none"/></svg>',
)}`

const LEAF_GOLD = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28"><path d="M24.4 3.6C13 3.2 4.4 10.6 4.4 21.2c0 .8.6 1.4 1.4 1.4 10.6 0 18-8.6 17.6-20 0-.4-.6-1-1-1Z" fill="#E2BF91"/><path d="M8 22C12 16 17 11 23.4 6.6" stroke="#FAF5F6" stroke-width="1" stroke-linecap="round" opacity=".7" fill="none"/></svg>',
)}`

const LEAF_ORANGE = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18"><path d="M15.8 2.3C8.5 2 2.9 6.8 2.9 13.6c0 .5.4.9.9.9 6.8 0 11.6-5.6 12-12.2Z" fill="#D98A5F"/><path d="M5.1 14.2C7.7 10.4 10.9 7.3 15.2 4.2" stroke="#FAF5F6" stroke-width=".8" stroke-linecap="round" opacity=".65" fill="none"/></svg>',
)}`

const LEAF_YELLOW = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16"><path d="M14.1 2.1C7.6 1.9 2.6 6.1 2.6 12.1c0 .5.4.9.9.9 6 0 10.2-5 10.6-10.9Z" fill="#E6B980"/><path d="M4.4 12.7C6.8 9.3 9.7 6.5 13.6 3.8" stroke="#FFF9F4" stroke-width=".7" stroke-linecap="round" opacity=".7" fill="none"/></svg>',
)}`

const LEAF_GREEN = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 17 17"><path d="M14.9 2.2C8 1.9 2.8 6.4 2.8 12.7c0 .5.4.9.9.9 6.3 0 10.8-5.2 11.2-11.4Z" fill="#9DAF89"/><path d="M4.7 13.4C7.2 9.8 10.3 6.9 14.4 4" stroke="#FAF5F6" stroke-width=".75" stroke-linecap="round" opacity=".7" fill="none"/></svg>',
)}`

const PETAL_IMAGES = [PETAL_ROSE, PETAL_BLUSH, LEAF_GOLD]
const LEAF_IMAGES = [LEAF_ORANGE, LEAF_YELLOW, LEAF_GREEN]

function createImage(source: string) {
  const image = new Image()
  image.src = source
  return image
}

type AutumnLeavesOverlayProps = {
  /** Variante visual: pétalos rosados o pequeñas hojas de otoño. */
  variant?: 'petals' | 'leaves'
  /** Cantidad de pétalos u hojas visibles. */
  count?: number
  /** Rango de velocidad de caída. */
  speed?: [number, number]
  /** Rango de opacidad de cada pétalo u hoja. */
  opacity?: [number, number]
  /** Clase de capa para situar las hojas delante o detrás del contenido. */
  className?: string
  /**
   * Tamaño en píxeles de cada imagen. Sin este prop, las hojas de la variante
   * `leaves` se dibujan pequeñas y los pétalos un poco más grandes.
   */
  radius?: [number, number]
}

/**
 * Pétalos y hojas que caen suavemente sobre la app.
 * No captura clics: la vista que lo usa sigue siendo totalmente interactiva.
 * La variante `leaves` usa hojas pequeñas naranjas, amarillas y verdes, pensada
 * para acompañar sin tapar el contenido (por ejemplo, el poema de la 19).
 */
export function AutumnLeavesOverlay({
  variant = 'petals',
  count = 22,
  speed = [0.35, 1.1],
  opacity = [0.45, 0.9],
  radius,
  className = 'z-0',
}: AutumnLeavesOverlayProps = {}) {
  const images = useMemo(
    () =>
      typeof Image === 'undefined'
        ? undefined
        : (variant === 'leaves' ? LEAF_IMAGES : PETAL_IMAGES).map(createImage),
    [variant],
  )

  return (
    <div
      aria-hidden="true"
      data-testid="autumn-leaves-overlay"
      data-variant={variant}
      className={`pointer-events-none fixed inset-y-0 left-1/2 ${className} w-full max-w-md -translate-x-1/2 overflow-hidden`}
    >
      <Snowfall
        images={images}
        snowflakeCount={count}
        radius={radius ?? (variant === 'leaves' ? [7, 13] : [12, 22])}
        speed={speed}
        wind={variant === 'leaves' ? [-0.25, 0.45] : [-0.35, 0.65]}
        rotationSpeed={variant === 'leaves' ? [-0.45, 0.45] : [-0.7, 0.7]}
        opacity={opacity}
        enable3DRotation
        style={{ position: 'absolute' }}
      />
    </div>
  )
}
