import confetti from 'canvas-confetti'

export const BIRTHDAY_CONFETTI_COLORS = [
  '#D49A9E',
  '#EED6D8',
  '#C86D7C',
  '#FAF5F6',
] as const

type ConfettiOptions = NonNullable<Parameters<typeof confetti>[0]>

export function celebrate(options: ConfettiOptions = {}) {
  return confetti({
    particleCount: 70,
    spread: 70,
    startVelocity: 34,
    gravity: 0.9,
    scalar: 0.9,
    ticks: 220,
    ...options,
    colors: [...BIRTHDAY_CONFETTI_COLORS],
    disableForReducedMotion: true,
  })
}
