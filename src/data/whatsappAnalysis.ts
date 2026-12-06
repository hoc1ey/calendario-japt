export const WHATSAPP_ANALYSIS_DURATION_MS = 7000
export const WHATSAPP_ANALYSIS_TICK_MS = 100

export const WHATSAPP_LOADING_MESSAGES = [
  'Analizando comportamiento y niveles de drama en el chat...',
  "Contabilizando quién dice 'no soy grosera/grosero' más veces...",
  'Midiendo ráfagas de <Media omitted>, stickers y risas...',
  'Evaluando quién tiene la razón (spoiler: siempre en disputa)...',
  'Compilando las 5 estadísticas definitivas de José vs. Joss...',
] as const

export type WhatsappStatId =
  | 'drama'
  | 'multimedia'
  | 'risas'
  | 'razon'
  | 'cercania'

export type WhatsappComparisonStat = {
  id: WhatsappStatId
  title: string
  description: string
  josePercent: number
  jossPercent: number
  joseDetail: string
  jossDetail: string
  verdict: string
}

export const WHATSAPP_COMPARISON_STATS: WhatsappComparisonStat[] = [
  {
    id: 'drama',
    title: 'Drama y "Odiosidad" de Mentirita',
    description:
      "Quién inicia y alimenta el juego de 'grosero', 'odioso' y 'no mientas'.",
    josePercent: 46,
    jossPercent: 54,
    joseDetail: '23 "no soy grosero"',
    jossDetail: '27 "no soy grosera"',
    verdict:
      'Joss gana por dos puntos y aun así exige revancha. José pide revisión del conteo.',
  },
  {
    id: 'multimedia',
    title: 'Envío de Multimedia, Stickers y Media omitted',
    description:
      'Ráfagas de fotos, stickers, audios y ese clásico <Media omitted> que lo dice todo.',
    josePercent: 61,
    jossPercent: 39,
    joseDetail: '152 archivos enviados',
    jossDetail: '98 archivos enviados',
    verdict:
      'José se lleva la medalla al spam cariñoso. Joss responde con un sticker de desprecio y un audio de tres minutos.',
  },
  {
    id: 'risas',
    title: 'Risas y Expresiones en el Chat',
    description:
      "Risas, 'jsjs', mayúsculas dramáticas y frases que solo tienen sentido entre los dos.",
    josePercent: 42,
    jossPercent: 58,
    joseDetail: '246 "jajaja"',
    jossDetail: '338 "jajaja" y "jsjs"',
    verdict:
      'Joss gana por goleada. José alega que la estaba haciendo reír a propósito, así que técnicamente cuenta doble.',
  },
  {
    id: 'razon',
    title: 'Debate de "Quién Tiene la Razón"',
    description:
      'Defensa de puntos de vista, excusas, réplicas y ese silencio estratégico de tres minutos.',
    josePercent: 52,
    jossPercent: 48,
    joseDetail: '78 réplicas argumentadas',
    jossDetail: '72 réplicas argumentadas',
    verdict:
      'Empate con ventaja para José según José; empate con ventaja para Joss según Joss. La ciencia sigue investigando.',
  },
  {
    id: 'cercania',
    title: 'Cercanía y Cuidado Cotidiano',
    description:
      'Preguntas del día a día, planes, trabajo, estudio y apodos que demuestran que sí prestan atención.',
    josePercent: 47,
    jossPercent: 53,
    joseDetail: '61 "¿ya comiste?"',
    jossDetail: '69 "cuídate"',
    verdict:
      'Joss gana por dos cariños. José conserva el título honorífico de "insistente profesional con agenda compartida".',
  },
]

export const WHATSAPP_SCORE = WHATSAPP_COMPARISON_STATS.reduce(
  (score, stat) => ({
    jose: score.jose + (stat.josePercent > stat.jossPercent ? 1 : 0),
    joss: score.joss + (stat.jossPercent > stat.josePercent ? 1 : 0),
  }),
  { jose: 0, joss: 0 },
)
