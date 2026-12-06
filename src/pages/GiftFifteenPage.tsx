import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Shield,
  Sparkles,
} from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { CelebrationTrigger } from '../components/CelebrationTrigger'
import { CraftCard } from '../components/CraftCard'
import { PolaroidFrame } from '../components/PolaroidFrame'
import {
  SUPERHERO_QUESTIONS,
  calculateSuperheroResult,
  type SuperheroProfile,
  type SuperheroResult,
} from '../data/superheroTest'
import { useBirthdayStore } from '../store/useBirthdayStore'

const HERO_CELEBRATION_OPTIONS = {
  particleCount: 120,
  spread: 85,
  startVelocity: 36,
  origin: { x: 0.5, y: 0.36 },
}

export function GiftFifteenPage() {
  const markGiftOpened = useBirthdayStore((state) => state.markGiftOpened)
  const completeSuperheroTest = useBirthdayStore(
    (state) => state.completeSuperheroTest,
  )
  const reduceMotion = useReducedMotion()

  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<SuperheroProfile[]>([])
  const [result, setResult] = useState<SuperheroResult | null>(null)

  useEffect(() => {
    markGiftOpened(15)
  }, [markGiftOpened])

  const totalQuestions = SUPERHERO_QUESTIONS.length
  const currentQuestion = SUPERHERO_QUESTIONS[currentIndex]
  const progressPercent = result
    ? 100
    : Math.round(((currentIndex + 1) / totalQuestions) * 100)

  const handleSelectOption = (profile: SuperheroProfile) => {
    const nextAnswers = [...answers, profile]
    setAnswers(nextAnswers)

    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1)
      return
    }

    const hero = calculateSuperheroResult(nextAnswers)
    setResult(hero)
    completeSuperheroTest()
  }

  const handleReset = () => {
    setCurrentIndex(0)
    setAnswers([])
    setResult(null)
  }

  return (
    <div className="relative px-5 pt-3 pb-12">
      <CelebrationTrigger
        active={result !== null}
        options={HERO_CELEBRATION_OPTIONS}
      />

      <Link
        to="/calendario"
        className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-semibold text-plum/60 transition-colors hover:text-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
      >
        <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
        Volver al calendario
      </Link>

      <motion.header
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="relative mt-4 overflow-hidden rounded-3xl border border-dashed border-petal bg-blush/75 p-5 pt-6 shadow-craft"
      >
        <span
          aria-hidden="true"
          className="absolute -top-1.5 left-7 h-4 w-16 -rotate-6 rounded-[2px] border border-petal/25 bg-canvas/85"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 rounded-[1.25rem] border border-dashed border-petal/50"
        />

        <div className="relative flex items-center justify-between gap-3">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-berry/10 px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-berry uppercase">
            <Shield size={13} strokeWidth={1.9} aria-hidden="true" />
            Casilla 15 • Identidad Secreta
          </p>
          <span className="rounded-full bg-canvas/80 px-3 py-1 text-[11px] font-bold text-plum/75">
            {result
              ? 'Identidad revelada'
              : `Pregunta ${currentIndex + 1} de ${totalQuestions}`}
          </span>
        </div>

        <h1 className="relative mt-3 font-serif text-[2.2rem] leading-[1.06] text-plum sm:text-4xl">
          Tu Superhéroe Secreto
        </h1>

        <div
          aria-hidden="true"
          className="relative mt-4 h-2 overflow-hidden rounded-full bg-canvas/80"
        >
          <motion.div
            className="h-full rounded-full bg-berry"
            initial={false}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: reduceMotion ? 0 : 0.25 }}
          />
        </div>
      </motion.header>

      <div className="mt-6">
        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              key={`question-${currentQuestion.id}`}
              initial={reduceMotion ? false : { opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -14 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
            >
              <CraftCard ornament="cat">
                <p className="text-[11px] font-bold tracking-[0.15em] text-berry uppercase">
                  Pregunta {currentIndex + 1} de {totalQuestions}
                </p>

                <h2 className="mt-2 font-serif text-2xl leading-snug text-plum">
                  {currentQuestion.prompt}
                </h2>

                <div
                  className="mt-5 flex flex-col gap-3"
                  role="group"
                  aria-label={`Opciones para la pregunta ${currentIndex + 1}`}
                >
                  {currentQuestion.options.map((option) => (
                    <button
                      key={option.letter}
                      type="button"
                      onClick={() => handleSelectOption(option.profile)}
                      className="flex w-full items-start gap-3 rounded-2xl border-2 border-petal/60 bg-canvas/85 px-4 py-3.5 text-left transition-all hover:border-berry hover:bg-blush/55 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
                    >
                      <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-blush text-xs font-bold text-berry">
                        {option.letter}
                      </span>
                      <span className="flex-1">
                        <span className="block text-[14px] leading-snug font-bold text-plum">
                          {option.title}
                        </span>
                        <span className="mt-1 block text-[13px] leading-relaxed text-plum/75">
                          {option.description}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </CraftCard>
            </motion.div>
          ) : (
            <motion.div
              key={`result-${result.profile}`}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
            >
              <CraftCard ornament="rose">
                <div className="text-center">
                  <p className="inline-flex items-center gap-1.5 rounded-full bg-canvas/80 px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-berry uppercase">
                    <Sparkles size={13} strokeWidth={1.9} aria-hidden="true" />
                    Tu identidad secreta es
                  </p>

                  <h2 className="mt-3 font-serif text-3xl leading-tight text-plum">
                    {result.name}
                  </h2>
                  <p className="mt-1 text-sm font-bold text-berry">
                    {result.subtitle}
                  </p>
                </div>

                <div className="mt-5">
                  <PolaroidFrame
                    imageUrl={result.imageUrl}
                    alt={result.imageAlt}
                    caption={result.caption}
                  />
                </div>

                <div className="mt-5 rounded-2xl border border-dashed border-petal bg-canvas/75 p-4">
                  <p className="text-[11px] font-bold tracking-[0.14em] text-berry uppercase">
                    {result.power}
                  </p>
                  <p className="mt-2 text-[14px] leading-relaxed text-plum/80">
                    {result.description}
                  </p>
                </div>

                <p className="mt-4 text-center font-hand text-2xl leading-snug text-berry">
                  {result.handwrittenNote}
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-dashed border-petal bg-canvas/80 px-5 py-2.5 text-xs font-bold text-plum/80 transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
                  >
                    <RotateCcw size={14} aria-hidden="true" />
                    Reiniciar test
                  </button>

                  <Link
                    to="/calendario"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-petal px-5 py-3.5 text-sm font-bold text-canvas shadow-[0_14px_30px_-16px_rgba(200,109,124,0.9)] transition-colors hover:bg-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
                  >
                    Continuar al calendario (Casilla 16 desbloqueada)
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </CraftCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
