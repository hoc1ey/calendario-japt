export const GIFT_22_WARNING = {
  eyebrow:
    'ADVERTENCIA DE NIVEL CRÍTICO • PROTOCOLO ANTI-VERGÜENZA',
  title: 'Precaución: Exceso de cursilería detectado',
  message:
    "Estás a punto de entrar en una zona donde el autor rompe por completo su personaje serio y sarcástico. El contenido de esta casilla contiene altos niveles de sinceridad, cariño acumulado y cero bromas de 'me caes mal'. Se recomienda leer en un lugar tranquilo, sin público alrededor y con gomitas o chocolate a la mano para regular el azúcar.",
  promise:
    "Prometo no decir 'ay qué vergüenza' ni fingir que me cae mal después de leer esto.",
  actionLabel: 'Entiendo el riesgo, abrir la carta',
} as const

export const GIFT_22_LETTER = {
  greeting:
    'Para Josselyn Anahí (a.k.a. la persona más increíble que me tocó conocer por casualidad):',
  paragraphs: [
    'Si llegaste hasta aquí y aceptaste la advertencia, ya no hay vuelta atrás. Hoy quiero dejar completamente de lado el sarcasmo, las peleas de bromita y el personaje de "odioso" para decirte unas cuantas verdades que a veces no digo en voz alta porque siempre terminamos riéndonos de cualquier cosa.',
    'Desde que coincidimos en RIDETEL y empezamos a compartir esos viajes eternos de regreso al sur, sin darme cuenta te fuiste convirtiendo en una de las partes favoritas de mi rutina. Lo que empezó con conversaciones para matar el tiempo en el bus se transformó en una amistad que valoro muchísimo más de lo que imaginas.',
    'Hay muchas cosas que admiro de ti y que quería que quedaran escritas aquí. Admiro tu dedicación y paciencia infinita —esa misma que pones en cada puntada cuando tejes algo con tus manos y que también aplicas en tu trabajo y en tus metas—. Admiro cómo siempre estás pendiente de los detalles, cómo te preocupas genuinamente por las personas que quieres y esa sensibilidad tan bonita que intentas esconder detrás de una cara seria.',
    'Gracias por cada conversación diaria, por los audios largos contando tu día, por hacerme reír incluso cuando estoy cansado o estresado, y por permitirme ser completamente yo mismo contigo. Aunque digas mil veces al día que te caigo mal, sabes perfectamente que el cariño es mutuo y que siempre voy a estar ahí para escucharte, acompañarte a despejar la mente o llevarte un dulce cuando tu mente esté sobrepensando todo.',
    'Feliz cumpleaños número 24, Joss. Me alegra muchísimo estar presente en esta etapa de tu vida y poder celebrar la gran persona que eres.',
  ],
  signOff:
    'Con todo el cariño del mundo (y sin ninguna bromita esta vez),',
  signature: 'José Emanuel',
} as const

export const GIFT_22_REACTIONS = [
  {
    id: 'verguenza',
    label: 'Me dio vergüenza, pero qué lindo',
    response: 'Lo sabía. Promesa cumplida, nada de arrepentimientos.',
  },
  {
    id: 'no-me-caes-mal',
    label: 'Acepto que no me caes tan mal',
    response:
      'Captura de pantalla mental guardada como evidencia oficial.',
  },
  {
    id: 'dulce',
    label: 'Necesito un dulce para procesarlo',
    response: 'Deuda registrada automáticamente en el sistema.',
  },
] as const

export type Gift22Reaction = (typeof GIFT_22_REACTIONS)[number]
export type Gift22ReactionId = Gift22Reaction['id']
