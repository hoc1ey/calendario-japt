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

function createImage(source: string) {
  const image = new Image()
  image.src = source
  return image
}

/**
 * Pétalos y hojas doradas que caen suavemente sobre la app.
 * No captura clics: la vista que lo usa sigue siendo totalmente interactiva.
 */
export function AutumnLeavesOverlay() {
  const images = useMemo(
    () =>
      typeof Image === 'undefined'
        ? undefined
        : [createImage(PETAL_ROSE), createImage(PETAL_BLUSH), createImage(LEAF_GOLD)],
    [],
  )

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-y-0 left-1/2 z-0 w-full max-w-md -translate-x-1/2 overflow-hidden"
    >
      <Snowfall
        images={images}
        snowflakeCount={22}
        speed={[0.35, 1.1]}
        wind={[-0.35, 0.65]}
        rotationSpeed={[-0.7, 0.7]}
        opacity={[0.45, 0.9]}
        enable3DRotation
        style={{ position: 'absolute' }}
      />
    </div>
  )
}
