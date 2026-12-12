export type TattooImage = {
  src: string
  alt: string
}

export type TattooIdea = {
  id: string
  number: number
  title: string
  images: readonly [TattooImage, TattooImage]
  reference: string
  description: string
  detail: string
}

/**
 * Las rutas se dejan como texto literal a propósito: el navegador las resuelve
 * desde /regalo/20 hacia /assets/gift-twenty, sin pasar por el bundler.
 * Cada opción se divide en dos fotos cuadradas: la primera es la portada y la
 * segunda se descubre al deslizar.
 */
export const TATTOO_IDEAS: readonly TattooIdea[] = [
  {
    id: 'curva-siesta',
    number: 1,
    title: 'La Curva de la Siesta',
    images: [
      {
        src: '../assets/gift-twenty/option-1/image_1.jpg',
        alt: 'Idea de tatuaje 1 inspirada en los gatitos, foto 1 de 2',
      },
      {
        src: '../assets/gift-twenty/option-1/image_2.jpg',
        alt: 'Idea de tatuaje 1 inspirada en los gatitos, foto 2 de 2',
      },
    ],
    reference: 'El contorno de la gatita gris en la manta roja',
    description:
      'Del lomo y la cabeza de una gatita dormida sale una línea continua que no se cierra. La imagen la prolonga en cuatro salidas abiertas —montaña, ola, hoja y luna— para que elijas hasta dónde sigue soñando el trazo.',
    detail: 'Línea ultrafina · Cuatro variaciones abiertas · Sin relleno',
  },
  {
    id: 'oreja-mesa',
    number: 2,
    title: 'La Oreja Bajo la Mesa',
    images: [
      {
        src: '../assets/gift-twenty/option-2/image_1.jpg',
        alt: 'Idea de tatuaje 2 inspirada en los gatitos, foto 1 de 2',
      },
      {
        src: '../assets/gift-twenty/option-2/image_2.jpg',
        alt: 'Idea de tatuaje 2 inspirada en los gatitos, foto 2 de 2',
      },
    ],
    reference: 'La oreja atenta de la gatita que espía',
    description:
      'La silueta de una oreja y el borde de la carita se escapan hacia afuera. Las cuatro variaciones comparten la misma línea fina y abierta: ninguna forma se cierra, solo se insinúa.',
    detail: 'Línea ultrafina · Cuatro variaciones abiertas · Sin relleno',
  },
  {
    id: 'mirada-luna',
    number: 3,
    title: 'La Mirada de la Luna',
    images: [
      {
        src: '../assets/gift-twenty/option-3/image_1.jpg',
        alt: 'Idea de tatuaje 3 inspirada en los gatitos, foto 1 de 2',
      },
      {
        src: '../assets/gift-twenty/option-3/image_2.jpg',
        alt: 'Idea de tatuaje 3 inspirada en los gatitos, foto 2 de 2',
      },
    ],
    reference: 'La carita curiosa de la gatita del escritorio',
    description:
      'El contorno de la carita se dibuja con una sola línea y se prolonga en una luna, una ola, una hoja o una montaña. Todas las versiones respiran igual: trazo abierto, sin relleno y sin bordes que encierren.',
    detail: 'Línea ultrafina · Cuatro variaciones abiertas · Sin relleno',
  },
]

export const GIFT_TWENTY_FAVORITE_KEY =
  'anahi-birthday-tattoo-favorite-v1'
