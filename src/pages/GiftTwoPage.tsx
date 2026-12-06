import { useEffect, useRef } from 'react'
import { ArrowLeft } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { CraftCard } from '../components/CraftCard'
import { PostcardFrame } from '../components/PostcardFrame'
import { useBirthdayStore } from '../store/useBirthdayStore'
import { celebrate } from '../utils/confetti'

export function GiftTwoPage() {
  const openBox = useBirthdayStore((state) => state.openBox)
  const hasCelebrated = useRef(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const wasOpened = useBirthdayStore.getState().openedBoxes.includes(2)
    const openedNow = openBox(2)

    if (openedNow && !wasOpened && !hasCelebrated.current) {
      hasCelebrated.current = true
      celebrate({ particleCount: 55, spread: 75, startVelocity: 28 })
    }
  }, [openBox])

  return (
    <div className="px-5 pt-3 pb-12">
      <Link
        to="/calendario"
        className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-semibold text-plum/60 transition-colors hover:text-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
      >
        <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
        Volver al calendario
      </Link>

      <p className="mt-4 font-hand text-2xl text-berry">
        Recuerdo #02 • Origen de la amistad
      </p>
      <h1
        id="gift-two-title"
        className="mt-1 font-serif text-[2.35rem] leading-[1.05] text-plum sm:text-5xl"
      >
        La primera vez que te vi
      </h1>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="mt-7"
      >
        <PostcardFrame imageUrl="/assets/gift_two.jpg" />
      </motion.div>

      <CraftCard className="mt-8" ornament="rose">
        <article aria-labelledby="gift-two-title">
          <div className="space-y-4 text-[15px] leading-relaxed text-plum">
            <p className="font-hand text-2xl leading-tight text-berry">
              Querida Josselyn Anahí,
            </p>

            <p>
              Mi recuerdo de la primera vez que te vi (saqué esa línea de la
              película "De todos los chicos de los que me enamoré"; ¿la has visto? Deberías, es muy linda).
            </p>

            <p>
              Era una mañana cualquiera. Yo seguía bastante nervioso porque
              apenas empezaba mis pasantías en RIDETEL y, por puro instinto de
              supervivencia, llegaba diez minutos antes de la hora de entrada.
              Fue entonces cuando vi a dos personas sentadas en aquel desnivel
              de la vereda, ambas concentradas en sus teléfonos: un chico
              llamado Matheo —a quien todavía no terminaba de ubicar ni sabía
              qué hacía exactamente en la empresa— y una chica, quien mi
              brillante lógica dedujo que era su novia (ambos tenían el cabello chino).
            </p>

            <p>
              Por puro respeto a Matheo, me limité a un saludo cordial y un
              apretón de manos muy profesional. De haber sabido que eras la
              nueva asesora comercial de RIDETEL, seguro habría sacado
              cualquier tema para hacer conversa (aunque luego digas que soy
              todo menos frío y misterioso), pero claramente no fue el caso.
              Hubo un silencio bastante extenso hasta que se abrieron las
              puertas y entraste a la oficina; en mi mente pensé: "Vaya, en
              esta empresa sí que dan libertad para traer a las parejas al
              trabajo".
            </p>

            <p>
              Me dirigí a mi puesto y empecé mi jornada. Un rato después llegó
              Eliécer anunciando que más tarde haríamos la bienvenida oficial
              para la nueva compañera de trabajo... spoiler: ese momento jamás
              llegó.
            </p>

            <p>
              Mi siguiente recuerdo es en la mesa del comedor: David junto a mí
              y tú al frente. David inició el clásico interrogatorio
              obligatorio que se le hace a toda persona nueva para romper el
              hielo. Entre pregunta y pregunta comentaste que vivías por el
              sur, lo cual me sorprendió un poco. Luego te preguntó: "¿Qué
              parte del sur?". Dijiste, palabras más, palabras menos: "No sé si
              conozcas...", y me sorprendí todavía más. Cuando soltaste:
              "¿Conoces La Ecuatoriana?", no pude evitarlo y se me salió un
              aplauso (hoy me avergüenzo un poco de eso, la verdad). En ese
              segundo tuve dos pensamientos simultáneos:
            </p>

            <div className="rounded-2xl border-l-4 border-berry bg-canvas/80 p-4">
              <ol className="list-decimal space-y-3 pl-5 marker:font-bold marker:text-berry">
                <li>
                  ¡Al fin alguien con quien regresar a la casa!
                </li>
                <li>
                  No puede ser... ahora existe la alta probabilidad de que a la
                  salida me vea obligado a irme con esta chica que acabo de
                  conocer, y no tengo idea de qué voy a hablar durante una hora
                  entera de viaje.
                </li>
              </ol>
            </div>

            <p>
              La jornada siguió hasta que llegó la hora de salida. Recuerdo
              haberme ido primerito y subirme de una al bus, con la esperanza
              de pensar: "Bueno, si no quiere hablar, esperará otro bus".
              Claramente no fue el caso: te subiste, y yo apliqué la vieja
              confiable de hacerme el que no te vi... hasta que, de la nada, ya
              estabas parada al lado mío.
            </p>

            <p>
              Y pues... debo admitir que no fue un taaan mal viaje. Conversamos
              bastante —aunque fueran las típicas preguntas de cuando recién
              conoces a alguien—, no hubo tantos silencios incómodos y
              estuvo... bastante decente, diría yo.
            </p>

            <p>
              Lo que no sabía ese día es que, inconscientemente, acababa de
              firmar un contrato vitalicio (sin cláusula de rescisión ni pago
              en gomitas) en el que yo sería el encargado oficial de que,
              siempre que sigas trabajando en RIDETEL, llegues con bien a tu
              casa. Y siendo honesto... es un contrato que me gusta mucho
              cumplir.
            </p>
          </div>
        </article>
      </CraftCard>

      <Link
        to="/calendario"
        className="mt-6 flex w-full items-center justify-center rounded-full border border-petal bg-canvas/70 px-6 py-3.5 text-sm font-semibold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
      >
        Volver al calendario
      </Link>
    </div>
  )
}
