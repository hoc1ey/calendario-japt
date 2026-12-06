import { useEffect, useRef } from 'react'
import { celebrate } from '../utils/confetti'

type CelebrationOptions = NonNullable<Parameters<typeof celebrate>[0]>

type CelebrationTriggerProps = {
  active: boolean
  options?: CelebrationOptions
}

/**
 * Dispara el confeti cuando `active` pasa de false a true. No renderiza nada.
 * Si el componente monta ya activo (por ejemplo, al recargar una vista
 * completada), celebra una vez.
 */
export function CelebrationTrigger({
  active,
  options,
}: CelebrationTriggerProps) {
  const wasActiveRef = useRef(false)

  useEffect(() => {
    if (active && !wasActiveRef.current) {
      celebrate(options)
    }

    wasActiveRef.current = active
  }, [active, options])

  return null
}
