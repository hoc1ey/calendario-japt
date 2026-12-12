import { useEffect, useState } from 'react'
import {
  ArrowRight,
  RotateCcw,
  Sparkles,
} from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { CelebrationTrigger } from '../components/CelebrationTrigger'
import { CraftCard } from '../components/CraftCard'
import { GiftPageHeader } from '../components/GiftPageHeader'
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

      <GiftPageHeader
        eyebrow="Regalo #15 • Identidad Secreta"
        title="Tu Superhéroe Secreto"
        description="Responde las preguntas y descubre qué superhéroe secreto coincide con tu identidad."
      />
      <p className="mt-2 text-sm font-semibold text-berry">
        {result
          ? 'Identidad revelada'
          : `Pregunta ${currentIndex + 1} de ${totalQuestions}`}
      </p>
      <div
        aria-hidden="true"
        className="mt-2 h-2 overflow-hidden rounded-full bg-canvas/80"
      >
        <motion.div
          className="h-full rounded-full bg-berry"
          initial={false}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: reduceMotion ? 0 : 0.25 }}
        />
      </div>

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

                </div>
              </CraftCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Link
        to="/calendario"
        className=" mt-8 flex w-full items-center justify-center gap-2 rounded-full border border-petal bg-canvas/70 px-6 py-3.5 text-center text-sm font-semibold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
      >
        Continuar al calendario
        <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
      </Link>

    </div>
  )
}
