import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  Candy,
  Check,
  Crown,
  Heart,
  HelpCircle,
  Search,
  Sparkles,
  Theater,
  type LucideIcon,
} from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { CraftCard } from '../components/CraftCard'
import { PlushieTruthModal } from '../components/PlushieTruthModal'
import { useBirthdayStore } from '../store/useBirthdayStore'
import { celebrate } from '../utils/confetti'

const PLUSHIE_IMAGE_URL: string | undefined = '/assets/peluche-anahi.jpg'

type Trait = 'chantaje' | 'drama' | 'ternura' | 'detective'

type PersonalityOption = {
  text: string
  scores: Partial<Record<Trait, number>>
  quirk: string
}

type PersonalityQuestion = {
  title: string
  scenario: string
  options: PersonalityOption[]
}

const TRAIT_ORDER: Trait[] = ['chantaje', 'drama', 'ternura', 'detective']

const TRAIT_META: Record<
  Trait,
  { label: string; summary: string; icon: LucideIcon }
> = {
  chantaje: {
    label: 'Gestión estratégica de antojos y chocolates',
    summary:
      'Diriges un sistema impecable de recompensas, multas y chocolates pendientes. Tu gestión de antojos tiene más estrategia que una junta de oficina.',
    icon: Candy,
  },
  drama: {
    label: 'Nivel de drama digno de dorama coreano',
    summary:
      'Vives cada episodio con banda sonora y mirada intensa. Tu nivel de drama convierte cualquier tarde tranquila en final de temporada.',
    icon: Theater,
  },
  ternura: {
    label: "Dulzura oculta detrás del 'me caes mal'",
    summary:
      "Debajo de cada 'me caes mal' asoma una dulzura que aparece cuando menos lo esperas. Lo tierno te gana siempre, aunque lo niegues.",
    icon: Heart,
  },
  detective: {
    label: 'Instinto investigador de cómplices de oficina',
    summary:
      'No se te escapa una pista, un sospechoso ni un capibara desaparecido. Tienes un expediente abierto para cada misterio de la oficina.',
    icon: Search,
  },
}

const TRAIT_FALLBACK_CHARACTERISTICS: Record<Trait, string> = {
  chantaje: 'Capacidad comprobada para cobrar multas en dulces en horario laboral',
  drama: 'Talento natural para fingir seriedad mientras planea su próxima broma',
  ternura: "Dulzura secreta que aparece justo cuando dice 'me caes mal'",
  detective: 'Ojo clínico para detectar quién escondió el capibara',
}

const QUESTIONS: PersonalityQuestion[] = [
  {
    title: 'El incidente del Metro en hora pico',
    scenario:
      'Vas en el Metro por la mañana, ves que José viene corriendo y las puertas están a punto de cerrarse. ¿Qué haces?',
    options: [
      {
        text: 'Me río viéndolo perder el tren y luego le digo que ya sabía que estaba horrible a esa hora.',
        scores: { chantaje: 2, drama: 1 },
        quirk:
          'Talento natural para reírte de las desgracias ajenas y luego cobrar por ello',
      },
      {
        text: 'Tiro de la palanca de emergencia para detener el tren, pero inmediatamente le cobro un Kinder.',
        scores: { chantaje: 2, ternura: 1 },
        quirk: 'Reflejos heroicos con tarifa de rescate en Kinder incluida',
      },
      {
        text: 'Me siento mal por dentro, pero disimulo diciendo que no lo vi para mantener mi postura.',
        scores: { ternura: 2, drama: 1 },
        quirk: 'Dignidad intacta aunque por dentro te gane la ternura',
      },
    ],
  },
  {
    title: 'El secuestro de Rocky (tu capibara)',
    scenario:
      'Llegas a tu escritorio en RIDETEL, notas que tu capibara desapareció y José finge no saber nada. ¿Cuál es tu movimiento?',
    options: [
      {
        text: 'Interrogo a Matheo, Geova y Melanie descartando probabilidades hasta descubrir al cómplice.',
        scores: { detective: 3 },
        quirk: 'Instinto de detective con sospechosos de oficina',
      },
      {
        text: 'Le advierto seriamente que sé dónde vive y dónde trabaja si no aparece el capibara.',
        scores: { drama: 2, chantaje: 1 },
        quirk: 'Advertencia seria con ubicación exacta incluida',
      },
      {
        text: "Le digo 'me caes mal', le tuerzo los ojos y aplico la ley del hielo hasta que confiese.",
        scores: { drama: 2, ternura: 1 },
        quirk: 'Ley del hielo certificada con mirada incluida',
      },
    ],
  },
  {
    title: 'La multa por demora en WhatsApp',
    scenario:
      'José tarda más de 30 minutos en responderte un mensaje cuando estás aburrida. ¿Cómo procede la justicia?',
    options: [
      {
        text: 'Le abro una cuenta de chocolates acumulados, exigiendo entrega estrictamente en horario laboral.',
        scores: { chantaje: 3 },
        quirk: 'Contabilidad avanzada de chocolates pendientes',
      },
      {
        text: 'Me resiento de mentirita y cancelo el llaverito o detallito que pensaba darle.',
        scores: { drama: 2, ternura: 1 },
        quirk: 'Resentimiento express y cancelación de detallitos',
      },
      {
        text: "Le digo 'odioso' o 'groserote' para atormentarlo un rato y luego le mando stickers bonitos.",
        scores: { ternura: 2, detective: 1 },
        quirk: 'Insultos de cariño con stickers de compensación',
      },
    ],
  },
  {
    title: 'El veredicto sobre José',
    scenario:
      'En la oficina algunos creen que José es serio y reservado, pero tú que lo conoces sabes la verdad:',
    options: [
      {
        text: 'Es un dramático que intenta ser frío y misterioso, pero al final siempre sale su lado risueño.',
        scores: { detective: 2, ternura: 1 },
        quirk: 'Detector de misterios falsos con sonrisa secreta',
      },
      {
        text: 'Es un adulto mayor al que me gusta molestar y reírme de sus desgracias para alegrarle el día.',
        scores: { chantaje: 2, drama: 1 },
        quirk:
          'Humor de oficina basado en el sufrimiento del adulto mayor favorito',
      },
      {
        text: 'Me cae un poquito bastante mal... aunque en el fondo acepto su forma de ser (de bromita).',
        scores: { ternura: 3 },
        quirk: "Afecto disfrazado de 'me caes mal'",
      },
    ],
  },
  {
    title: 'La ley del antojo y los regalos',
    scenario:
      'Ves algo lindo (un cascanueces, un dulce o un yogurt con confleis) y estás en confianza. ¿Cuál es tu filosofía?',
    options: [
      {
        text: 'No me lo compro porque me lo tienen que regalar solo por existir y alegrar vidas. De nada.',
        scores: { chantaje: 3 },
        quirk: 'Teoría del regalo por existir, aplicada con elegancia',
      },
      {
        text: 'Pido el favorzote con mucha amabilidad y después pregunto si aceptan transferencia o efectivo.',
        scores: { ternura: 2, detective: 1 },
        quirk: 'Negociación de antojos con opción de transferencia',
      },
      {
        text: 'Primero exijo recompensa para portarme bonito y dejo claro que no es una pregunta.',
        scores: { drama: 2, chantaje: 1 },
        quirk: 'Recompensa por portarte bonito, no negociable',
      },
    ],
  },
]

type PersonalityResult = {
  topTrait: Trait
  traits: { trait: Trait; percent: number }[]
  characteristics: string[]
  paragraph: string
}

function scoreAnswers(answers: number[]): Record<Trait, number> {
  const totals: Record<Trait, number> = {
    chantaje: 0,
    drama: 0,
    ternura: 0,
    detective: 0,
  }

  answers.forEach((optionIndex, questionIndex) => {
    const option = QUESTIONS[questionIndex]?.options[optionIndex]

    if (!option) {
      return
    }

    for (const [trait, points] of Object.entries(option.scores) as [
      Trait,
      number,
    ][]) {
      totals[trait] += points
    }
  })

  return totals
}

function rankTraits(totals: Record<Trait, number>): Trait[] {
  return [...TRAIT_ORDER].sort(
    (a, b) =>
      totals[b] - totals[a] || TRAIT_ORDER.indexOf(a) - TRAIT_ORDER.indexOf(b),
  )
}

function findCharacteristic(
  trait: Trait,
  answers: number[],
  used: Set<string>,
): string {
  for (let questionIndex = 0; questionIndex < QUESTIONS.length; questionIndex += 1) {
    const option = QUESTIONS[questionIndex].options[answers[questionIndex]]

    if (
      option &&
      (option.scores[trait] ?? 0) > 0 &&
      !used.has(option.quirk)
    ) {
      return option.quirk
    }
  }

  return TRAIT_FALLBACK_CHARACTERISTICS[trait]
}

function buildResult(answers: number[]): PersonalityResult {
  const totals = scoreAnswers(answers)
  const ranked = rankTraits(totals)
  const topTrait = ranked[0]
  const secondTrait = ranked[1]
  const topScore = Math.max(totals[topTrait], 1)

  const traits = ranked.slice(0, 3).map((trait) => ({
    trait,
    percent: Math.round(18 + (totals[trait] / topScore) * 30),
  }))

  const used = new Set<string>()
  const characteristics = [topTrait, secondTrait].map((trait) => {
    const characteristic = findCharacteristic(trait, answers, used)
    used.add(characteristic)
    return characteristic
  })

  return {
    topTrait,
    traits,
    characteristics,
    paragraph: `${TRAIT_META[topTrait].summary} ${TRAIT_META[secondTrait].summary}`,
  }
}

type StatBarProps = {
  label: string
  percent: number
  icon: LucideIcon
  highlight?: boolean
}

function StatBar({ label, percent, icon: Icon, highlight = false }: StatBarProps) {
  const reduceMotion = useReducedMotion()

  return (
    <div>
      <div className="flex items-start justify-between gap-2">
        <span className="flex items-start gap-2 text-[13px] font-semibold leading-snug text-plum">
          <Icon
            size={16}
            strokeWidth={1.75}
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-berry"
          />
          {label}
        </span>
        <span className="shrink-0 text-sm font-bold text-berry">{percent}%</span>
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-canvas"
      >
        <motion.div
          initial={reduceMotion ? false : { width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className={`h-full rounded-full ${highlight ? 'bg-berry' : 'bg-petal'}`}
        />
      </div>
    </div>
  )
}

export function GiftThreePage() {
  const storedTest = useBirthdayStore.getState().gamesProgress.personalityTest
  const hasStoredResult =
    storedTest.isCompleted && storedTest.answers.length === QUESTIONS.length

  const [answers, setAnswers] = useState<number[]>(() =>
    hasStoredResult ? storedTest.answers : [],
  )
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [showResults, setShowResults] = useState(hasStoredResult)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const completePersonalityTest = useBirthdayStore(
    (state) => state.completePersonalityTest,
  )
  const reduceMotion = useReducedMotion()

  const result = useMemo(
    () => (answers.length === QUESTIONS.length ? buildResult(answers) : null),
    [answers],
  )

  const currentQuestion = QUESTIONS[answers.length]
  const currentStep = Math.min(answers.length + 1, QUESTIONS.length)

  const handleAdvance = () => {
    if (selectedOption === null || !currentQuestion) {
      return
    }

    const nextAnswers = [...answers, selectedOption]

    if (nextAnswers.length < QUESTIONS.length) {
      setAnswers(nextAnswers)
      setSelectedOption(null)
      return
    }

    const finalResult = buildResult(nextAnswers)

    setAnswers(nextAnswers)
    completePersonalityTest(nextAnswers, finalResult.topTrait)
    celebrate({ particleCount: 90, spread: 85, startVelocity: 34 })
    setShowResults(true)
  }

  return (
    <div className="px-5 pt-3 pb-12">
      <Link
        to="/calendario"
        className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-semibold text-plum/60 transition-colors hover:text-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
      >
        <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
        Volver al calendario
      </Link>

      <p className="mt-4 text-[11px] font-bold tracking-[0.2em] text-berry uppercase">
        Dinámica #03 • Diagnóstico Oficial
      </p>
      <h1
        id="gift-three-title"
        className="mt-1 font-serif text-[2.35rem] leading-[1.05] text-plum sm:text-5xl"
      >
        Test Científico de Personalidad
      </h1>

      {showResults && result ? (
        <>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="mt-6"
          >
            <CraftCard ornament="rose">
              <p className="text-[10px] font-bold tracking-[0.18em] text-berry uppercase">
                Diagnóstico Definitivo • Precisión del 99.9%
              </p>
              <h2 className="mt-1 font-serif text-3xl leading-tight text-plum">
                ¡Felicidades! Eres una niña malcriada y caprichosa
              </h2>

              <div className="mt-5 space-y-4">
                <StatBar
                  label="Niña malcriada y caprichosa"
                  percent={100}
                  icon={Crown}
                  highlight
                />
                {result.traits.map(({ trait, percent }) => (
                  <StatBar
                    key={trait}
                    label={TRAIT_META[trait].label}
                    percent={percent}
                    icon={TRAIT_META[trait].icon}
                  />
                ))}
              </div>

              <p className="mt-5 text-sm leading-relaxed text-plum/80">
                {result.paragraph}
              </p>

              <div className="mt-4 rounded-2xl bg-canvas/80 p-4">
                <p className="text-[10px] font-bold tracking-[0.18em] text-berry uppercase">
                  Características personalizadas
                </p>
                <ul className="mt-2.5 space-y-2">
                  {result.characteristics.map((characteristic) => (
                    <li
                      key={characteristic}
                      className="flex gap-2 text-[13px] leading-relaxed text-plum/85"
                    >
                      <Sparkles
                        size={15}
                        strokeWidth={1.75}
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-berry"
                      />
                      <span>{characteristic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CraftCard>
          </motion.div>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            aria-haspopup="dialog"
            className="mx-auto mt-5 flex max-w-xs items-start justify-center gap-1.5 text-center text-sm font-semibold text-berry underline decoration-petal/60 decoration-dashed underline-offset-4 transition-colors hover:text-plum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            <HelpCircle
              size={17}
              strokeWidth={1.75}
              aria-hidden="true"
              className="mt-0.5 shrink-0"
            />
            ¿Crees que este análisis es incorrecto? Presiona aquí para un
            resultado más certero...
          </button>

          <Link
            to="/calendario"
            className="mt-5 flex w-full items-center justify-center rounded-full border border-petal bg-canvas/70 px-6 py-3.5 text-sm font-semibold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            Volver al calendario
          </Link>

          <PlushieTruthModal
            open={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            imageUrl={PLUSHIE_IMAGE_URL}
          />
        </>
      ) : (
        <>
          <div className="mt-5">
            <div className="flex items-center justify-between text-[11px] font-bold tracking-[0.16em] text-plum/55 uppercase">
              <span>
                Pregunta {currentStep} / {QUESTIONS.length}
              </span>
              <span>Progreso oficial</span>
            </div>
            <div
              role="progressbar"
              aria-label="Progreso del test"
              aria-valuemin={1}
              aria-valuemax={QUESTIONS.length}
              aria-valuenow={currentStep}
              className="mt-2 h-2.5 overflow-hidden rounded-full bg-blush"
            >
              <motion.div
                initial={false}
                animate={{ width: `${(currentStep / QUESTIONS.length) * 100}%` }}
                transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                className="h-full rounded-full bg-berry"
              />
            </div>
          </div>

          <CraftCard className="mt-5" ornament="rose">
            {currentQuestion && (
              <motion.div
                key={answers.length}
                initial={reduceMotion ? false : { opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                <p className="font-hand text-xl leading-none text-berry">
                  Pregunta {String(currentStep).padStart(2, '0')}
                </p>
                <h2 className="mt-1.5 font-serif text-2xl leading-tight text-plum">
                  {currentQuestion.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-plum/80">
                  {currentQuestion.scenario}
                </p>

                <div
                  role="group"
                  aria-label={`Opciones de la pregunta ${currentStep}`}
                  className="mt-4 space-y-2.5"
                >
                  {currentQuestion.options.map((option, optionIndex) => {
                    const isSelected = selectedOption === optionIndex

                    return (
                      <button
                        key={option.text}
                        type="button"
                        aria-label={`Opción ${String.fromCharCode(
                          65 + optionIndex,
                        )}: ${option.text}`}
                        aria-pressed={isSelected}
                        onClick={() => setSelectedOption(optionIndex)}
                        className={`flex w-full items-start gap-2.5 rounded-2xl border-2 border-dashed px-3.5 py-3 text-left text-[13px] leading-relaxed transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry ${
                          isSelected
                            ? 'border-petal bg-blush/80 text-plum shadow-[0_8px_18px_-14px_rgba(200,109,124,0.9)]'
                            : 'border-petal/60 bg-canvas text-plum/85 hover:border-petal hover:bg-canvas/70'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border transition-colors ${
                            isSelected
                              ? 'border-berry bg-berry text-canvas'
                              : 'border-petal/70 bg-canvas text-transparent'
                          }`}
                        >
                          <Check size={12} strokeWidth={3} />
                        </span>
                        <span>{option.text}</span>
                      </button>
                    )
                  })}
                </div>
              </motion.div>
            )}
          </CraftCard>

          <button
            type="button"
            onClick={handleAdvance}
            disabled={selectedOption === null}
            className="mt-5 flex w-full items-center justify-center rounded-full bg-petal px-6 py-3.5 text-sm font-bold text-canvas shadow-[0_14px_30px_-16px_rgba(200,109,124,0.9)] transition-colors hover:bg-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry disabled:cursor-not-allowed disabled:opacity-50"
          >
            {answers.length === QUESTIONS.length - 1
              ? 'Analizar respuestas'
              : 'Siguiente pregunta'}
          </button>

          {selectedOption === null && (
            <p className="mt-2.5 text-center text-xs font-semibold text-plum/55">
              Elige una opción para continuar. La ciencia no acepta respuestas
              en blanco.
            </p>
          )}
        </>
      )}
    </div>
  )
}
