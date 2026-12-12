import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollPageToTop } from '../utils/scrollToTop'

/**
 * Lleva la ventana al inicio en cada navegación para que toda página que se
 * abre empiece desde arriba.
 */
export function ScrollToTop() {
  const { key } = useLocation()

  useEffect(() => {
    scrollPageToTop()
  }, [key])

  return null
}
