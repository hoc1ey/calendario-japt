import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Heart,
  Sparkles,
  Unlock,
} from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { CelebrationTrigger } from '../components/CelebrationTrigger'
import { CraftCard } from '../components/CraftCard'
import { PolaroidFrame } from '../components/PolaroidFrame'
import { useBirthdayStore } from '../store/useBirthdayStore'

// Coloca el retrato vertical definitivo en public/assets/regalo-10.png.
// Mientras no exista, PolaroidFrame conserva el espacio reservado.
const GIFT_TEN_IMAGE_URL = '../../public/assets/gift_ten.jpg'

const PORTRAIT_CELEBRATION_OPTIONS = {
  particleCount: 110,
  spread: 85,
  startVelocity: 34,
  origin: { x: 0.5, y: 0.32 },
}

export function GiftTenPage() {
  const markGiftVisited = useBirthdayStore((state) => state.markGiftVisited)
  const [isFirstVisit] = useState(
    () => !useBirthdayStore.getState().openedBoxes.includes(10),
  )
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    markGiftVisited(10)
  }, [markGiftVisited])

  return (
    <div className="relative px-5 pt-3 pb-12">
      <CelebrationTrigger
        active={isFirstVisit}
        options={PORTRAIT_CELEBRATION_OPTIONS}
      />

      <Link
        to="/calendario"
        className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-semibold text-plum/60 transition-colors hover:text-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
      >
        <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
        Volver al calendario
      </Link>

      <motion.header
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="relative mt-4 overflow-hidden rounded-3xl border border-dashed border-petal bg-blush/75 p-5 pt-7 shadow-craft"
      >
        <span
          aria-hidden="true"
          className="absolute -top-1.5 left-7 h-4 w-16 -rotate-6 rounded-[2px] border border-petal/25 bg-canvas/85"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 rounded-[1.25rem] border border-dashed border-petal/50"
        />

        <div className="relative flex items-start justify-between gap-3">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-berry/10 px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-berry uppercase">
            <Sparkles size={13} strokeWidth={1.9} aria-hidden="true" />
            Casilla 10 • Retrato con Cariño
          </p>
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-canvas text-berry shadow-sm">
            <Camera size={22} strokeWidth={1.6} aria-hidden="true" />
          </span>
        </div>

        <h1 className="relative mt-3 font-serif text-[2.35rem] leading-[1.02] text-plum sm:text-5xl">
          Así Te Veo, Joss
        </h1>

        <p className="relative mt-3 text-[15px] leading-relaxed text-plum/75">
          Una ilustración hecha pensando en tu mundo: tus gatos, el calor de
          casa, las plantas que riegas con fe y esos pequeños detalles que te
          hacen inconfundible.
        </p>
      </motion.header>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08, duration: 0.5, ease: 'easeOut' }}
        className="mt-7"
      >
        <p className="mb-3 text-center text-[10px] font-bold tracking-[0.18em] text-plum/45 uppercase">
          Retrato #10 · Ilustración con cariño
        </p>
        <PolaroidFrame
          imageUrl={GIFT_TEN_IMAGE_URL}
          alt="Retrato ilustrado de Joss con sus gatos, sus plantas y Sherlock el hámster detective"
          caption="Así te veo: en casa, con tus gatos y Sherlock de guardia."
        />
      </motion.div>

      <CraftCard className="mt-8" ornament="rose">
        <div className="flex items-start gap-3 pr-8">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-canvas text-berry">
            <Heart size={20} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <div>
            <p className="font-hand text-xl leading-none text-berry">
              La escena, en palabras
            </p>
            <h2 className="mt-1 font-serif text-2xl leading-tight text-plum">
              Un pedacito de tu mundo
            </h2>
          </div>
        </div>

        <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-plum">
          <p>
            Quise hacerte un retrato que no fuera de pose, sino de esos momentos
            en los que estás en casa, con la guardia baja y el corazón
            tranquilo.
          </p>
          <p>
            Ahí están tus gatitos, acomodados donde mejor les parece aunque
            estorben el paso; las plantas que riegas con fe (y que a veces solo
            sobreviven por dignidad), la luz suave de la tarde y una taza de café
            que ya se enfrió porque te pusiste a hablar.
          </p>
          <p>
            También escondí un par de guiños a nuestras conversaciones: detalles
            pequeños que solo tú y yo vamos a reconocer, y que me hacen sonreír
            cuando los recuerdo.
          </p>
          <p>
            Y, por supuesto, en una esquina está Sherlock: hámster, detective y
            jefe de seguridad de la escena. Con su sombrerito y su lupa,
            vigilando que nadie interrumpa tu siesta. Cobra en semillas, pero
            cumple.
          </p>
        </div>

        <div className="mt-4 rounded-2xl border border-dashed border-berry/40 bg-canvas/80 p-4">
          <p className="font-hand text-2xl leading-snug text-berry">
            No dibujé a la Joss de las fotos perfectas. Dibujé a la de las
            tardes normales: la que ríe fuerte, cuida a todos y aun así pregunta
            si no incomodó.
          </p>
          <p className="mt-2 text-[13px] leading-relaxed text-plum/65">
            Esa es la que se merece un retrato. Y sí, Sherlock quedó con más
            presencia que varios humanos.
          </p>

          <div className="mt-3 flex items-center justify-end gap-2 border-t border-dashed border-petal/70 pt-2.5">
            <Heart
              size={14}
              strokeWidth={2}
              fill="currentColor"
              className="text-berry"
              aria-hidden="true"
            />
            <span className="text-[9px] font-bold tracking-[0.16em] text-plum/45 uppercase">
              Con cariño, tu favorito autoproclamado
            </span>
          </div>
        </div>
      </CraftCard>

      <section aria-label="Estado del Regalo 10" className="mt-6">
        <div className="relative overflow-hidden rounded-3xl border border-dashed border-petal bg-blush/60 p-5 text-center">
          <span
            aria-hidden="true"
            className="absolute -top-1.5 left-7 h-4 w-14 -rotate-6 rounded-[2px] border border-berry/20 bg-canvas/85"
          />
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-canvas text-berry">
            <Unlock size={21} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <p className="mt-3 font-hand text-2xl leading-none text-berry">
            El retrato ya es tuyo
          </p>
          <h2 className="mt-1 font-serif text-2xl leading-tight text-plum">
            Casilla 11 desbloqueada
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-plum/75">
            La Casilla 11 sigue en el taller. Mientras tanto, este retrato se
            queda aquí para que vuelvas a mirarlo cuando quieras.
          </p>

          <Link
            to="/calendario"
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-berry px-5 py-3.5 text-sm font-bold text-canvas shadow-[0_14px_30px_-16px_rgba(200,109,124,0.9)] transition-colors hover:bg-plum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            Volver al calendario
            <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
          </Link>

        </div>
      </section>

      <p className="mt-6 text-center font-hand text-xl leading-snug text-plum/55">
        Si algún día dudas de cómo te veo, vuelve a este retrato: ahí estás
        tranquila, querida y con un hámster detective cuidándote la espalda.
      </p>
    </div>
  )
}
