import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { CraftCard } from '../components/CraftCard'
import {
  OUTFIT_TRIVIA_ROUNDS,
  getOutfitTriviaSummaryMessage,
} from '../data/outfitTrivia'
import { useBirthdayStore } from '../store/useBirthdayStore'
import { celebrate } from '../utils/confetti'

const OPTION_LETTERS = ['A', 'B', 'C'] as const

const TRIVIA_CELEBRATION_OPTIONS = {
  particleCount: 120,
  spread: 85,
  startVelocity: 36,
  origin: { x: 0.5, y: 0.4 },
}

export function GiftThirteenPage() {
  const markGiftVisited = useBirthdayStore((state) => state.markGiftVisited)
  const updateOutfitTrivia = useBirthdayStore(
    (state) => state.updateOutfitTrivia,
  )
  const reduceMotion = useReducedMotion()

  const [currentRoundIndex, setCurrentRoundIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)

  useEffect(() => {
    markGiftVisited(13)
  }, [markGiftVisited])

  const totalRounds = OUTFIT_TRIVIA_ROUNDS.length
  const currentRound = OUTFIT_TRIVIA_ROUNDS[currentRoundIndex]
  const hasAnswered = selectedOption !== null
  const isCorrect =
    hasAnswered && selectedOption === currentRound.correctIndex
  const isLastRound = currentRoundIndex === totalRounds - 1

  const handleSelectOption = (optionIndex: number) => {
    if (hasAnswered) {
      return
    }

    setSelectedOption(optionIndex)
    if (optionIndex === currentRound.correctIndex) {
      setScore((prev) => prev + 1)
    }
  }

  const handleAdvance = () => {
    if (!hasAnswered) {
      return
    }

    if (isLastRound) {
      updateOutfitTrivia({ isCompleted: true, score })
      setIsCompleted(true)
      celebrate(TRIVIA_CELEBRATION_OPTIONS)
      return
    }

    setCurrentRoundIndex((prev) => prev + 1)
    setSelectedOption(null)
  }

  const handlePlayAgain = () => {
    setCurrentRoundIndex(0)
    setSelectedOption(null)
    setScore(0)
    setIsCompleted(false)
  }

  return (
    <div className="relative px-5 pt-3 pb-12">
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
            <Sparkles size={13} strokeWidth={1.9} aria-hidden="true" />
            Trivia de Estilo • Regalo 13
          </p>
          <span className="rounded-full bg-canvas/80 px-3 py-1 text-[11px] font-bold text-plum/75">
            {score} / {totalRounds} aciertos
          </span>
        </div>

        <h1 className="relative mt-3 font-serif text-[2.15rem] leading-[1.06] text-plum sm:text-4xl">
          Adivina el Momento del Outfit
        </h1>

        <p className="relative mt-2 text-[14px] font-semibold text-berry">
          {isCompleted
            ? `Resultado final • ${totalRounds} de ${totalRounds} completados`
            : `Outfit ${currentRoundIndex + 1} de ${totalRounds}`}
        </p>
      </motion.header>

      <div className="mt-6">
        <AnimatePresence mode="wait">
          {!isCompleted ? (
            <motion.div
              key={`round-${currentRound.id}`}
              initial={reduceMotion ? false : { opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -16 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              <CraftCard ornament="cat">
                <div className="mx-auto max-w-[280px]">
                  <div className="relative -rotate-1 rounded-2xl border border-blush bg-white p-3 pb-3.5 shadow-[0_18px_38px_-24px_rgba(74,37,44,0.55)]">
                    <span
                      aria-hidden="true"
                      className="absolute -top-3 left-1/2 z-20 h-5 w-20 -translate-x-1/2 -rotate-2 rounded-[2px] border border-petal/30 bg-petal/60 shadow-sm"
                    />
                    <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-canvas">
                      <img
                        src={currentRound.imageSrc}
                        alt={currentRound.outfitTitle}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <p className="mt-2.5 text-center font-hand text-2xl leading-none text-plum">
                      {currentRound.outfitTitle}
                    </p>
                  </div>
                </div>

                <h2 className="mt-6 font-serif text-xl leading-snug text-plum">
                  {currentRound.question}
                </h2>

                <div
                  className="mt-4 flex flex-col gap-3"
                  role="group"
                  aria-label={`Opciones para ${currentRound.outfitTitle}`}
                >
                  {currentRound.options.map((optionText, optionIndex) => {
                    const isSelected = selectedOption === optionIndex
                    const isCorrectOption =
                      optionIndex === currentRound.correctIndex

                    let optionStyle =
                      'border-petal/60 bg-canvas/85 text-plum hover:border-berry hover:bg-blush/50'

                    if (hasAnswered) {
                      if (isCorrectOption) {
                        optionStyle =
                          'border-emerald-400 bg-emerald-50 text-emerald-900 shadow-sm'
                      } else if (isSelected) {
                        optionStyle =
                          'border-rose-400 bg-rose-50 text-rose-900'
                      } else {
                        optionStyle =
                          'border-petal/30 bg-canvas/50 text-plum/55'
                      }
                    }

                    return (
                      <button
                        key={optionIndex}
                        type="button"
                        disabled={hasAnswered}
                        onClick={() => handleSelectOption(optionIndex)}
                        className={`flex w-full items-start gap-3 rounded-2xl border-2 px-4 py-3.5 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry disabled:cursor-default ${optionStyle}`}
                      >
                        <span
                          className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-bold ${
                            hasAnswered && isCorrectOption
                              ? 'bg-emerald-600 text-white'
                              : hasAnswered && isSelected
                                ? 'bg-rose-500 text-white'
                                : 'bg-blush text-berry'
                          }`}
                        >
                          {OPTION_LETTERS[optionIndex]}
                        </span>
                        <span className="flex-1 text-[14px] leading-snug font-semibold">
                          {optionText}
                        </span>
                        {hasAnswered && isCorrectOption && (
                          <CheckCircle2
                            size={18}
                            className="mt-0.5 shrink-0 text-emerald-600"
                            aria-hidden="true"
                          />
                        )}
                        {hasAnswered && isSelected && !isCorrectOption && (
                          <XCircle
                            size={18}
                            className="mt-0.5 shrink-0 text-rose-500"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    )
                  })}
                </div>

                {hasAnswered && (
                  <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22 }}
                    className={`mt-5 rounded-2xl border border-dashed p-4 ${
                      isCorrect
                        ? 'border-emerald-300 bg-emerald-50/80 text-emerald-950'
                        : 'border-rose-300 bg-rose-50/80 text-rose-950'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {isCorrect ? (
                        <CheckCircle2
                          size={18}
                          className="shrink-0 text-emerald-600"
                          aria-hidden="true"
                        />
                      ) : (
                        <XCircle
                          size={18}
                          className="shrink-0 text-rose-500"
                          aria-hidden="true"
                        />
                      )}
                      <p className="text-xs font-bold tracking-wider uppercase">
                        {isCorrect
                          ? '¡Acertaste el momento!'
                          : 'Casi, pero ese no era el día'}
                      </p>
                    </div>
                    <p className="mt-2 font-hand text-xl leading-snug text-plum">
                      {currentRound.feedbackMessage}
                    </p>

                    <button
                      type="button"
                      onClick={handleAdvance}
                      className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-berry px-5 py-3 text-sm font-bold text-canvas shadow-[0_10px_22px_-12px_rgba(200,109,124,0.9)] transition-colors hover:bg-plum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
                    >
                      {isLastRound ? 'Ver resultado final' : 'Siguiente outfit'}
                      <ArrowRight size={16} aria-hidden="true" />
                    </button>
                  </motion.div>
                )}
              </CraftCard>
            </motion.div>
          ) : (
            <motion.div
              key="summary"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              <CraftCard ornament="rose">
                <div className="text-center">
                  <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-canvas text-berry shadow-sm">
                    <Sparkles size={26} strokeWidth={1.75} aria-hidden="true" />
                  </span>

                  <p className="mt-4 text-xs font-bold tracking-[0.16em] text-berry uppercase">
                    Trivia completada
                  </p>

                  <h2 className="mt-2 font-serif text-3xl text-plum">
                    {score} / {totalRounds} aciertos
                  </h2>

                  <p className="mt-3 text-[15px] leading-relaxed text-plum/80">
                    {getOutfitTriviaSummaryMessage(score, totalRounds)}
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={handlePlayAgain}
                    className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-dashed border-petal bg-canvas/80 px-5 py-3 text-sm font-bold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
                  >
                    <RotateCcw size={16} aria-hidden="true" />
                    Jugar de nuevo
                  </button>

                  <Link
                    to="/calendario"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-petal px-5 py-3.5 text-sm font-bold text-canvas shadow-[0_14px_30px_-16px_rgba(200,109,124,0.9)] transition-colors hover:bg-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
                  >
                    Continuar al Regalo 14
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

