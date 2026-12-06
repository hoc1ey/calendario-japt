export const DICTIONARY_CATEGORIES = [
  'Todas',
  'Cariño Inverso',
  'Drama y Sarcasmo',
  'Modo Oficina',
  'Leyes y Antojos',
] as const

export type DictionaryFilter = (typeof DICTIONARY_CATEGORIES)[number]
export type DictionaryCategory = Exclude<DictionaryFilter, 'Todas'>
export type DangerLevel = 1 | 2 | 3 | 4 | 5

export type DictionaryEntry = {
  id: string
  expression: string
  category: DictionaryCategory
  phonetic: string
  literal: string
  realMeaning: string
  example: string
  danger: DangerLevel
}

export const josselynDictionary: DictionaryEntry[] = [
  {
    id: 'me-caes-mal',
    expression: 'Me caes mal / Te caigo re mal',
    category: 'Cariño Inverso',
    phonetic: '/me ká-es mál/',
    literal:
      'Una declaración formal de enemistad, digna de radicarse ante un juez y con copia a los testigos.',
    realMeaning:
      'Me caes súper bien y me divierte mucho hablar contigo, pero jamás lo voy a admitir en voz alta.',
    example:
      'Estoy en mis clases de inglés, pero me tomo un poquito de mi tiempo para decirte que me caes mal.',
    danger: 2,
  },
  {
    id: 'odioso',
    expression: 'Odioso / Groserote',
    category: 'Cariño Inverso',
    phonetic: '/o-dió-so/',
    literal:
      'Adjetivo reservado para villanos de telenovela y personas que no saludan al entrar a la oficina.',
    realMeaning:
      'Alguien que la hace reír mientras le genera un poquito de coraje al mismo tiempo (definición oficial propuesta a la RAE).',
    example: 'Sacas tu verdadera personalidad de groserote jajaja.',
    danger: 2,
  },
  {
    id: 'es-bromita',
    expression: 'Es bromita / Bromita de confianza',
    category: 'Cariño Inverso',
    phonetic: '/es bro-mí-ta/',
    literal:
      'Sello notarial que convierte cualquier comentario en una inocente travesura sin consecuencias.',
    realMeaning:
      'Acabo de decir una verdad gigante (o algo que sí sentí), pero le pongo este sello al final para suavizarlo.',
    example: 'Jaja perdón, es bromita de confianza.',
    danger: 3,
  },
  {
    id: 'estimado',
    expression: 'Estimado / Estimado amiguito',
    category: 'Modo Oficina',
    phonetic: '/es-ti-má-do/',
    literal:
      'Tratamiento diplomático reservado para embajadores, proveedores y correos con copia a gerencia.',
    realMeaning:
      'Modo formalidad extrema activado. Significa que está siendo sarcástica tras una pelea de mentirita o que necesita pedirte un favor.',
    example: 'Buen día estimado amiguito.',
    danger: 3,
  },
  {
    id: 'ya-nada',
    expression: 'Ya nada / Ya nada, olvídalo',
    category: 'Drama y Sarcasmo',
    phonetic: '/yá ná-da/',
    literal:
      'Cierre definitivo del tema, con acta firmada, silencio incómodo y cero posibilidades de apelación.',
    realMeaning:
      'Sí importa (y mucho), pero ya no voy a insistir para mantener mi postura digna.',
    example: 'Jajajaja ya nada.',
    danger: 4,
  },
  {
    id: 'asshh',
    expression: 'Asshh / Ashhh',
    category: 'Drama y Sarcasmo',
    phonetic: '/áshhh/',
    literal:
      'Sonido producido por un volcán a punto de erupcionar o por una persona profundamente ofendida.',
    realMeaning:
      'Suspiro universal de fastidio tierno cuando le ganas un argumento o la haces reír sin que quiera admitirlo.',
    example: 'Asshhhh, no te vuelvo a preguntar.',
    danger: 2,
  },
  {
    id: 'yaaamm',
    expression: 'Yaaamm / Sipi / Okiii',
    category: 'Cariño Inverso',
    phonetic: '/yáaam/',
    literal:
      'Respuesta ambigua que puede significar desde “recibido” hasta “me acabas de alegrar el día”.',
    realMeaning:
      'Escala oficial de entusiasmo. Si dice “Ok” está seria; si alarga las letras con “Yaaamm” o “Sipiii” está de súper buen humor.',
    example: 'Sipi José, muchas gracias :3',
    danger: 1,
  },
  {
    id: 'solo-por-existir',
    expression: 'Solo por existir y alegrar tu vida. De nada.',
    category: 'Leyes y Antojos',
    phonetic: '/ley su-pré-ma/',
    literal:
      'Artículo premium de la Constitución emocional que exige recompensas por el simple hecho de estar presente.',
    realMeaning:
      'Justificación legal por la cual le debes gomitas, un helado o un cascanueces sin que ella tenga que comprarlo.',
    example:
      'El cascanueces no me lo compro pq tu me vas a dar de regalo solo por existir y alegrar tu vida. De nada.',
    danger: 5,
  },
  {
    id: 'no-te-ignoro',
    expression: 'No te ignoro, solo...',
    category: 'Drama y Sarcasmo',
    phonetic: '/no te ig-nó-ro/',
    literal:
      'Declaración solemne de disponibilidad absoluta, respaldada por un tiempo de respuesta de cuatro segundos.',
    realMeaning:
      'Sí me demoré horas en responder, pero tengo una excusa creativa (tenía pendientes de chica, amanecí con ganas de laborar o evito verte porque me da risa).',
    example: 'No te ignoro, solo evito verte pq me da risa.',
    danger: 3,
  },
  {
    id: 'segurisimo',
    expression: 'Segurísimo?? / ¿Sabes?',
    category: 'Drama y Sarcasmo',
    phonetic: '/se-gu-rí-si-mo/',
    literal:
      'Pregunta retórica que invita a revisar la propia versión de los hechos con lupa y abogado presente.',
    realMeaning:
      'Detector de mentiras activado. Cuando agrega “¿sabes?” al final, está defendiendo su versión a muerte.',
    example: 'Pero no es lo mismo, sabes? :)',
    danger: 4,
  },
  {
    id: 'rico-rico',
    expression: 'Rico rico (repetir palabras dos veces)',
    category: 'Leyes y Antojos',
    phonetic: '/rí-co rí-co/',
    literal:
      'Figura retórica avanzada que duplica una palabra para aumentar su potencia expresiva en un doscientos por ciento.',
    realMeaning:
      'Según su propia declaración oficial, repetir cualquier palabra dos veces la vuelve automáticamente más cool.',
    example: 'Pq es más cool.',
    danger: 1,
  },
  {
    id: 'juego-del-impostor',
    expression: 'El juego del impostor',
    category: 'Leyes y Antojos',
    phonetic: '/im-pos-tór/',
    literal:
      'Título oficial e irremplazable de cualquier juego de deducción, sin importar caja, reglamento ni plataforma.',
    realMeaning:
      'En su diccionario personal, cualquier juego donde haya que adivinar o descubrir a alguien se llama “el impostor”, sin importar su nombre real.',
    example:
      'Es como el impostor pero de asesinos... esque yo le digo el juego del impostor.',
    danger: 2,
  },
  {
    id: 'ayyy-no',
    expression: 'Ayyy no, qué vergüenza',
    category: 'Drama y Sarcasmo',
    phonetic: '/qué ver-güén-za/',
    literal:
      'Estado de emergencia emocional que requiere esconderse detrás de una almohada hasta que pase el momento.',
    realMeaning:
      'Reacción automática cuando le propones algo llamativo, le hacen un cumplido o recuerda alguna anécdota graciosa.',
    example: 'Jajaja no que vergüenza.',
    danger: 2,
  },
  {
    id: 'ing-que-procede',
    expression: 'Ing, ¿qué procede?',
    category: 'Modo Oficina',
    phonetic: '/ing qué pro-cé-de/',
    literal:
      'Consulta técnica de alto nivel que exige un análisis de riesgos, un cronograma y tres cotizaciones.',
    realMeaning:
      'Llamado oficial en horario laboral para resolver dudas o simplemente romper el hielo y molestar un rato.',
    example: 'Ing que procede.',
    danger: 3,
  },
  {
    id: 'cambio-y-fuera',
    expression:
      'Si quiero, cambio y fuera. Y si me muero, es tu culpa.',
    category: 'Drama y Sarcasmo',
    phonetic: '/cám-bio y fué-ra/',
    literal:
      'Cierre de discusión con nivel de intensidad equiparable al final de una temporada de dorama.',
    realMeaning:
      'Dramatismo nivel dorama coreano al 100% para cerrar una discusión cuando ya no quiere dar su brazo a torcer.',
    example:
      'Si quiero, cambio y fuera. Y si me muero, es tu culpa.',
    danger: 5,
  },
]

export function normalizeDictionaryText(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}
