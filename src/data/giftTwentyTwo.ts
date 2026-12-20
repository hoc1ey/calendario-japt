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
    'Para la niña Joss:',
  paragraphs: [
    'Si llegaste hasta aquí y aceptaste la advertencia, ya no hay vuelta atrás. Hoy quiero dejar completamente de lado el sarcasmo, las peleas de bromita y el personaje de "odioso" para decirte unas cuantas verdades que a veces no digo en voz alta porque siempre terminamos riéndonos de cualquier cosa. La verdad, también me da miedo ser tan sincero contigo y abrirme de esta forma, porque sé que estoy dejando abierta la puerta al arma con la que eres capaz de llegar a mi punto más débil.',
    'Desde que coincidimos en RIDETEL y empezamos a compartir esos viajes eternos de regreso a casa, sin darme cuenta te fuiste convirtiendo en una de las partes favoritas de mi rutina. Lo que empezó con conversaciones para matar el tiempo en el bus se transformó en una amistad que valoro muchísimo más de lo que imaginas. Es increíble cómo, en tan poco tiempo, te ganaste un lugar tan profundo y tan difícil de sacar en el corazón de todos, y en especial en el mío.',
    'Hay muchas cosas que admiro de ti y que quería que quedaran escritas aquí. Admiro tu dedicación y paciencia infinita —esa misma que pones en cada puntada cuando tejes algo con tus manos y que también aplicas en tu trabajo y en tus metas—. Admiro cómo siempre estás pendiente de los detalles, cómo te preocupas genuinamente por las personas que quieres y esa sensibilidad tan bonita que intentas esconder detrás de una cara seria.',
    'Gracias por cada conversación diaria, por los audios largos contando tu día, por hacerme reír incluso cuando estoy cansado o estresado, y por permitirme ser completamente yo mismo contigo. He conectado contigo de una manera que para mí resulta inexplicable y, aunque digas mil veces al día que te caigo mal, sabes perfectamente que el cariño es mutuo —y si en algún momento no lo sintieras igual, tampoco pasa nada, no me debes nada: a mí me basta con saber que estás bien—.',
    'Siendo totalmente sincero, a veces me da miedo que algún día se terminen los cien temas de conversación que llevamos al mismo tiempo y que tengamos que despedirnos. Sé que jamás estaré preparado para ese día porque ya viví algo parecido, y me atrevo a decir que fue uno de los peores días de mi vida; aun así, agradezco que haya pasado, porque ahí sentí de verdad eso de que "uno no sabe lo que tiene hasta que lo pierde" y me prometí no volver a reprimir lo que siento por el qué dirán.',
    'Quiero que sepas que eres una de las personas que más quiero en la vida. De todo corazón espero que triunfes en todo lo que te propongas, y ojalá pueda seguir ahí para disfrutar contigo cada uno de los escalones que subas, escucharte, acompañarte a despejar la mente o llevarte un dulce cuando tu mente esté sobrepensando todo.',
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
