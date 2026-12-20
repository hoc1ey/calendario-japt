/**
 * EDITABLE: cada deseo corresponde a una vela (del 1 al 24).
 * Cambia libremente el texto de `wish` para personalizar la torta.
 */
export type Gift23Wish = {
  id: number
  wish: string
}

export const GIFT_23_WISHES: Gift23Wish[] = [
  {
    id: 1,
    wish: 'Con esta velita, te deseo amor, felicidad y salud.',
  },
  {
    id: 2,
    wish: 'Con esta velita, deseo que nunca te falten abrazos que duren lo suficiente para arreglar un día entero.',
  },
  {
    id: 3,
    wish: 'Con esta velita, deseo que tus días grises encuentren siempre una canción que les cambie el ánimo.',
  },
  {
    id: 4,
    wish: 'Con esta velita, deseo que todo lo que sueñas despierta tenga un pedacito de realidad este año.',
  },
  {
    id: 5,
    wish: 'Con esta velita, deseo que el universo te devuelva toda la ternura que regalas sin darte cuenta.',
  },
  {
    id: 6,
    wish: 'Con esta velita, deseo que este año sea de muchas bendiciones, amor y trabajo.',
  },
  {
    id: 7,
    wish: 'Con esta velita, deseo que siempre tengas paz mental.',
  },
  {
    id: 8,
    wish: 'Con esta velita, deseo que nunca te sientas sola, ni siquiera en esos silencios que a veces pesan.',
  },
  {
    id: 9,
    wish: 'Con esta velita, deseo que las personas que quieres te quieran con la misma locura con la que tú las quieres.',
  },
  {
    id: 10,
    wish: 'Con esta velita, deseo que encuentres el amor.',
  },
  {
    id: 11,
    wish: 'Con esta velita, deseo que este año esté lleno de momentos inolvidables.',
  },
  {
    id: 12,
    wish: 'Con esta velita, deseo que los errores te enseñen sin hacerte dudar de lo capaz que eres.',
  },
  {
    id: 13,
    wish: 'Con esta velita, deseo que tengas el valor de elegirte primero cada vez que haga falta.',
  },
  {
    id: 14,
    wish: 'Con esta velita, deseo que tengas éxito en todo lo que te propongas.',
  },
  {
    id: 15,
    wish: 'Con esta velita, deseo que nunca te falte una mano amiga en los días raros.',
  },
  {
    id: 16,
    wish: 'Con esta velita, deseo que encuentres el trabajo de tus sueños.',
  },
  {
    id: 17,
    wish: 'Con esta velita, deseo que el amor te llegue sin ruido, sin prisa y sin tener que dejar de ser tú.',
  },
  {
    id: 18,
    wish: 'Con esta velita, deseo que puedas decir que no sin culpa y que sí sin miedo.',
  },
  {
    id: 19,
    wish: 'Con esta velita, deseo que cada día tengas un motivo pequeño y real para sonreír.',
  },
  {
    id: 20,
    wish: 'Con esta velita, deseo que tus seres queridos estén cerca, sanos y con tiempo para los abrazos largos.',
  },
  {
    id: 21,
    wish: 'Con esta velita, deseo que la paz te encuentre en los lugares más inesperados, incluso en ti misma.',
  },
  {
    id: 22,
    wish: 'Con esta velita, deseo que encuentres alguien que te ame, te respete y te valore.',
  },
  {
    id: 23,
    wish: 'Con esta velita, deseo que jamás te falten ganas de cantar, bailar y hacer planes absurdos conmigo.',
  },
  {
    id: 24,
    wish: 'Con esta velita, deseo que todos estos deseos se cumplan, y que yo pueda verte celebrarlos uno por uno.',
  },
]

export const GIFT_23_CANDLE_COLORS = [
  '#C86D7C',
  '#D98C7F',
  '#B89BD4',
  '#9DC7B0',
  '#93BDD9',
  '#E8C86B',
  '#E8A87C',
  '#C6A6D8',
  '#A9C9A4',
  '#E79AA8',
  '#D8B48C',
  '#B9A6C9',
  '#E7B3C1',
  '#CE8FB8',
  '#8FB6C9',
  '#B7CFA0',
  '#F0B48A',
  '#D9A7A0',
  '#B3A6D9',
  '#E3C08A',
  '#9FC7C2',
  '#E09BAE',
  '#C9B38F',
  '#A8A6C4',
] as const

export const GIFT_23_FINAL_MESSAGE =
  'Espero que haya tenido un muy lindo cumpleaños 24 y espero que todos los deseos se cumplan el próximo año.'

export const GIFT_23_COPY = {
  eyebrow: 'Regalo #23 • Torta y 24 Velitas',
  title: 'Torta y 24 velitas',
  subtitle:
    'Ya casi finalizamos, así que ¡es hora de soplar el pastel! Cada velita contiene un deseo especial para ti.',
  handNote: 'Hecha con harina, cariño y un poquito de azúcar de más.',
  cakeEyebrow: 'El pastel de tus 24',
  cakeTitle: 'La torta de los deseos',
  cakeHint:
    'Arrastra una vela desde la caja o toca su número para colocarla en la torta.',
  trayEyebrow: 'Caja artesanal',
  trayTitle: '24 velitas, una por deseo',
  trayHint:
    'Cada vela guarda un deseo distinto. Toca el número si prefieres colocarla sin arrastrar.',
  wishEyebrow: 'Deseo número',
  wishAction: 'Guardar deseo y encender vela',
  wishOutsideHint: 'También puedes tocar fuera de la tarjeta para guardarlo.',
  blowAction: 'Soplar velas',
  blownAction: 'Velas sopladas',
  finalEyebrow: 'Deseo concedido',
  finalTitle: 'Que se cumplan los 24',
  finalNote:
    'Las 24 velitas quedaron sopladas. La Casilla 24 ya está desbloqueada y te espera cuando quieras.',
  continueAction: 'Continuar al calendario',
  backAction: 'Volver al calendario',
} as const
