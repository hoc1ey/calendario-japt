export type SuperheroProfile = 'estratega' | 'detectora' | 'estilo'

export type SuperheroOption = {
  letter: 'A' | 'B' | 'C'
  title: string
  description: string
  profile: SuperheroProfile
}

export type SuperheroQuestion = {
  id: number
  prompt: string
  options: readonly [SuperheroOption, SuperheroOption, SuperheroOption]
}

export type SuperheroResult = {
  profile: SuperheroProfile
  name: string
  subtitle: string
  power: string
  description: string
  imageUrl: string
  imageAlt: string
  caption: string
  handwrittenNote: string
}

export const SUPERHERO_QUESTIONS: readonly SuperheroQuestion[] = [
  {
    id: 1,
    prompt: '¿Qué superpoder te gustaría tener?',
    options: [
      {
        letter: 'A',
        title: 'Super-eficiencia práctica',
        description:
          'Resolver rutas, imprevistos y supervivencia al instante (como elegir coco porque tiene agüita y se come).',
        profile: 'estratega',
      },
      {
        letter: 'B',
        title: 'Detector de excusas y promesas',
        description:
          'Escuchar cualquier "desde hoy voy a ser amable" y saber al instante si es verdad o puro cuento.',
        profile: 'detectora',
      },
      {
        letter: 'C',
        title: 'Cambio de look relámpago',
        description:
          'Aparecer lista, impecable y con el accesorio perfecto (como unos aretes de araña) en un segundo.',
        profile: 'estilo',
      },
    ],
  },
  {
    id: 2,
    prompt:
      'Si estás en medio de una jornada intensa y alguien te distrae con tonterías, ¿cómo actúas?',
    options: [
      {
        letter: 'A',
        title: 'Optimizas el tiempo',
        description:
          'Respondes directo al grano sin perder el ritmo de lo que estás haciendo.',
        profile: 'estratega',
      },
      {
        letter: 'B',
        title: 'Lo desarmas con humor',
        description:
          'Sueltas un comentario certero y divertido que deja al otro pensando ("estoy laborando").',
        profile: 'detectora',
      },
      {
        letter: 'C',
        title: 'Mantienes la postura',
        description:
          'Conservas tu calma y elegancia como si nada pudiera sacarte de tu eje.',
        profile: 'estilo',
      },
    ],
  },
  {
    id: 3,
    prompt: '¿Cuál sería tu arma o gadget secreto de heroína?',
    options: [
      {
        letter: 'A',
        title: 'La navaja suiza del sentido común',
        description:
          'Siempre tiene la solución lógica para ahorrar camino o salir del apuro.',
        profile: 'estratega',
      },
      {
        letter: 'B',
        title: 'El archivo de recibos mentales',
        description:
          'Recuerda exactamente qué dijiste hace dos meses y cuándo te toca cobrar.',
        profile: 'detectora',
      },
      {
        letter: 'C',
        title: 'El cinturón de accesorios legendarios',
        description:
          'Piezas únicas reservadas para momentos especiales y entradas triunfales.',
        profile: 'estilo',
      },
    ],
  },
  {
    id: 4,
    prompt:
      'En una misión en equipo donde todo se complica, ¿cuál es tu rol natural?',
    options: [
      {
        letter: 'A',
        title: 'La mente que calcula',
        description:
          'Evalúa qué conviene más, qué rinde mejor y cómo cerrar el objetivo.',
        profile: 'estratega',
      },
      {
        letter: 'B',
        title: 'La voz de la realidad',
        description:
          'Pone los pies en la tierra con un chiste o una pregunta incómoda en el momento exacto.',
        profile: 'detectora',
      },
      {
        letter: 'C',
        title: 'El emblema del grupo',
        description:
          'Aporta presencia, carisma y ese toque distintivo que hace memorable la misión.',
        profile: 'estilo',
      },
    ],
  },
  {
    id: 5,
    prompt:
      'Cuando termina el día y toca celebrar o descansar, ¿qué te recarga más?',
    options: [
      {
        letter: 'A',
        title: 'Ver que todo salió bien y quedó resuelto',
        description:
          'Tranquilidad de misión cumplida y buen balance.',
        profile: 'estratega',
      },
      {
        letter: 'B',
        title: 'Reírte de las ocurrencias del día',
        description:
          'Comentar lo gracioso o absurdo que pasó sin tomárselo demasiado en serio.',
        profile: 'detectora',
      },
      {
        letter: 'C',
        title: 'Un plan especial con buena vibra',
        description:
          'Disfrutar el momento, arreglarte a tu gusto y pasarla bacán.',
        profile: 'estilo',
      },
    ],
  },
] as const

export const SUPERHERO_RESULTS: Record<SuperheroProfile, SuperheroResult> = {
  estratega: {
    profile: 'estratega',
    name: 'Coco-Radar',
    subtitle: 'La Estratega Imparable',
    power: 'Superpoder de supervivencia y cálculo práctico',
    description:
      'Siempre encuentra la mejor ruta y el recurso exacto para salir adelante. Donde otros ven un problema, tú ya calculaste el plan A, el B y hasta qué conviene llevar en la mochila.',
    imageUrl: '../assets/gift-fifteen/superhero_1.jpg',
    imageAlt: 'Ilustración de Coco-Radar, La Estratega Imparable',
    caption: 'Identidad secreta: Coco-Radar en modo misión.',
    handwrittenNote:
      'Con tu mente práctica resuelves cualquier caos antes de que los demás terminen de leer las instrucciones.',
  },
  detectora: {
    profile: 'detectora',
    name: 'Verdad-Jaja',
    subtitle: 'La Cazadora de Excusas',
    power: 'Superpoder de lucidez e ironía afilada',
    description:
      'Nadie le vende humo sin que lo note con una risa. Escuchas una excusa a tres kilómetros y la desarmas con una frase certera que deja a todos riendo y sin coartada.',
    imageUrl: '../assets/gift-fifteen/superhero_2.jpg',
    imageAlt: 'Ilustración de Verdad-Jaja, La Cazadora de Excusas',
    caption: 'Identidad secreta: Verdad-Jaja con el archivo de recibos.',
    handwrittenNote:
      'Tu humor afilado y tus recibos mentales son patrimonio oficial de cada conversación contigo.',
  },
  estilo: {
    profile: 'estilo',
    name: 'Araña-Glam',
    subtitle: 'La Heroína del Estilo',
    power: 'Superpoder de presencia magnética y actitud única',
    description:
      'Convierte cualquier aparición en un momento icónico. Ya sea con accesorios inesperados o con tu calma impecable, llegas y automáticamente subes el nivel de la escena.',
    imageUrl: '../assets/gift-fifteen/superhero_3.jpg',
    imageAlt: 'Ilustración de Araña-Glam, La Heroína del Estilo',
    caption: 'Identidad secreta: Araña-Glam lista para la escena.',
    handwrittenNote:
      'No necesitas capa cuando ya traes actitud, estilo propio y esa vibra que se nota apenas entras.',
  },
}

const PROFILE_PRIORITY: readonly SuperheroProfile[] = [
  'estratega',
  'detectora',
  'estilo',
]

export function calculateSuperheroResult(
  answers: readonly SuperheroProfile[],
): SuperheroResult {
  const counts: Record<SuperheroProfile, number> = {
    estratega: 0,
    detectora: 0,
    estilo: 0,
  }

  for (const profile of answers) {
    counts[profile] += 1
  }

  let winningProfile: SuperheroProfile = PROFILE_PRIORITY[0]
  let bestCount = -1

  for (const profile of PROFILE_PRIORITY) {
    if (counts[profile] > bestCount) {
      bestCount = counts[profile]
      winningProfile = profile
    }
  }

  return SUPERHERO_RESULTS[winningProfile]
}
