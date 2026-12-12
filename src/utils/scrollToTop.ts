/**
 * Desplaza la ventana al inicio de la página. Usa un desplazamiento suave
 * salvo que la persona haya pedido reducir el movimiento.
 */
export function scrollPageToTop() {
  if (typeof window === 'undefined') {
    return
  }

  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  window.scrollTo({
    top: 0,
    left: 0,
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
  })
}
