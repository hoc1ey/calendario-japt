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
      '¿Qué día ocupaste este outfit?',
    options: [
      'Primer día de trabajo en RIDETEL',
      'Salida por cumpleaños de Melita',
      'Día de compras navideñas, maquillaje y hamburguesas con Mabecita y José',
    ],
    correctIndex: 2,
    feedbackMessage:
      '¡Fue un día espectacular, te veías increíble!',
  },
  {
    id: 2,
    imageSrc: '../assets/gift-thirteen/outfit_2.jpg',
    outfitTitle: 'Outfit #2',
    question:
      '¿Recuerdas exactamente qué estábamos haciendo cuando llevabas este segundo look?',
    options: [
      'Primera tarde deportiva en RIDETEL',
      'Visitando Baños',
      'Segunda tarde deportiva en RIDETEL',
    ],
    correctIndex: 0,
    feedbackMessage:
      'Dejaste impresionado a todo el mundo, ¡juegas muy bien! Psdt: Perdón por botarte y no ayudarte a levantarte en ese instante jeje',
  },
  {
    id: 3,
    imageSrc: '../assets/gift-thirteen/outfit_3.jpg',
    outfitTitle: 'Outfit #3',
    question:
      '¿Cuál es la historia detrás de este tercer outfit?',
    options: [
      'Fiesta de grado de la Licenciada Josselyn',
      'Viernes de Halloween en RIDETEL',
      'Salida especial donde estrenaste este look',
    ],
    correctIndex: 0,
    feedbackMessage:
      'Sin duda entra en un top 3 de mis outfits favoritos: elegante y 100% esencia Joss.',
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

