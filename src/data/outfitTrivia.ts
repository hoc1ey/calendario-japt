export type OutfitTriviaRound = {
  id: number
  imageSrc: string
  outfitTitle: string
  question: string
  options: readonly [string, string, string]
  correctIndex: 0 | 1 | 2
  feedbackMessage: string
}

export const OUTFIT_TRIVIA_ROUNDS: readonly OutfitTriviaRound[] = [
  {
    id: 1,
    imageSrc: '../assets/gift-thirteen/outfit_1.jpg',
    outfitTitle: 'Outfit #1',
    question:
      '¿En qué día o momento especial estabas usando este primer outfit? [COMPLETAR: pregunta del Outfit 1]',
    options: [
      '[COMPLETAR: Opción A — ej. Salida por un café después de la oficina]',
      '[COMPLETAR: Opción B — ej. Tarde de lluvia caminando sin paraguas]',
      '[COMPLETAR: Opción C — ej. Día de reunión importante en RIDETEL]',
    ],
    correctIndex: 0,
    feedbackMessage:
      '[COMPLETAR: Comentario real del Outfit 1 — ej. ¡Ese día te veías increíble y no parabas de reír mientras pedías tu bebida favorita!]',
  },
  {
    id: 2,
    imageSrc: '../assets/gift-thirteen/outfit_2.jpg',
    outfitTitle: 'Outfit #2',
    question:
      '¿Recuerdas exactamente qué estábamos haciendo cuando llevabas este segundo look? [COMPLETAR: pregunta del Outfit 2]',
    options: [
      '[COMPLETAR: Opción A — ej. Buscando un postre de emergencia]',
      '[COMPLETAR: Opción B — ej. Paseo improvisado de fin de semana]',
      '[COMPLETAR: Opción C — ej. Celebración sorpresa con fotos en el espejo]',
    ],
    correctIndex: 1,
    feedbackMessage:
      '[COMPLETAR: Comentario real del Outfit 2 — ej. Todo el mundo volteaba a ver el estilo de la Licenciada, aunque tú dijeras que "solo te pusiste lo primero que encontraste".]',
  },
  {
    id: 3,
    imageSrc: '../assets/gift-thirteen/outfit_3.jpg',
    outfitTitle: 'Outfit #3',
    question:
      '¿Cuál es la historia detrás de este tercer outfit? [COMPLETAR: pregunta del Outfit 3]',
    options: [
      '[COMPLETAR: Opción A — ej. Viernes casual con plan secreto]',
      '[COMPLETAR: Opción B — ej. Día de lluvia y chocolates pendientes]',
      '[COMPLETAR: Opción C — ej. Salida especial donde estrenaste este look]',
    ],
    correctIndex: 2,
    feedbackMessage:
      '[COMPLETAR: Comentario real del Outfit 3 — ej. Uno de mis looks favoritos tuyos: elegante, cómodo y 100% esencia Joss.]',
  },
] as const

export function getOutfitTriviaSummaryMessage(score: number, total: number): string {
  if (score === total) {
    return '¡Memoria fotográfica de fashionista! Te sabes cada momento y cada look de memoria, Licenciada.'
  }
  if (score >= 2) {
    return '¡Casi perfecto! Tienes muy buen ojo para recordar nuestros días favoritos (y tus mejores outfits).'
  }
  if (score === 1) {
    return '¡Uno al menos sí cayó! Igual todos esos looks se ven espectaculares sin importar la fecha.'
  }
  return 'Cero en la trivia, pero diez de diez en estilo. Tocará repetir las fotos para refrescar la memoria.'
}

