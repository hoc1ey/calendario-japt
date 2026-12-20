import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  Crown,
  ImageOff,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { CraftCard } from '../components/CraftCard'
import { GiftPageHeader } from '../components/GiftPageHeader'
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

const WINNER_OUTFIT_SRC = '../assets/gift-thirteen/winner_outfit.jpg'
const WINNER_OUTFIT_CAPTION =
  'Florecitas y encajes: sin duda tienen tu nombre. Ojalá llegue pronto el verano.'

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
  const [isWinnerModalOpen, setIsWinnerModalOpen] = useState(false)
  const [winnerImageFailed, setWinnerImageFailed] = useState(false)
  const winnerTriggerRef = useRef<HTMLButtonElement | null>(null)
  const winnerDialogRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    markGiftVisited(13)
  }, [markGiftVisited])

  useEffect(() => {
    if (!isWinnerModalOpen) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsWinnerModalOpen(false)
      }
    }

    const previousOverflow = document.body.style.overflow
    const trigger = winnerTriggerRef.current
    const focusTimer = window.setTimeout(() => {
      winnerDialogRef.current?.focus({ preventScroll: true })
    }, 60)

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      trigger?.focus()
    }
  }, [isWinnerModalOpen])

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

  const handleOpenWinner = (trigger: HTMLButtonElement) => {
    winnerTriggerRef.current = trigger
    setWinnerImageFailed(false)
    setIsWinnerModalOpen(true)
  }

  const handlePlayAgain = () => {
    setCurrentRoundIndex(0)
    setSelectedOption(null)
    setScore(0)
    setIsCompleted(false)
    setIsWinnerModalOpen(false)
  }

  return (
    <div className="relative px-5 pt-3 pb-12">
      <GiftPageHeader
        eyebrow="Regalo #13 • Trivia de Estilo"
        title="Adivina el Momento del Outfit"
        description="Observa cada outfit y elige el momento que le corresponde en esta trivia de estilo."
      />
      <p className="mt-2 text-[14px] font-semibold text-berry">
        {isCompleted
          ? `Resultado final • ${totalRounds} de ${totalRounds} completados`
          : `Outfit ${currentRoundIndex + 1} de ${totalRounds}`}
      </p>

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

                <button
                  type="button"
                  onClick={(event) => handleOpenWinner(event.currentTarget)}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-berry px-5 py-3.5 text-sm font-bold text-canvas shadow-[0_10px_22px_-12px_rgba(200,109,124,0.9)] transition-colors hover:bg-plum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
                >
                  <Crown size={17} strokeWidth={1.9} aria-hidden="true" />
                  Obtener outfit ganador
                </button>

                <div className="mt-3 flex flex-col gap-3">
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

      <AnimatePresence>
        {isWinnerModalOpen && (
          <motion.div
            key="gift-13-winner-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Outfit ganador"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
            onClick={() => setIsWinnerModalOpen(false)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-plum/70 p-5 backdrop-blur-sm"
          >
            <motion.div
              ref={winnerDialogRef}
              tabIndex={-1}
              initial={
                reduceMotion ? false : { opacity: 0, y: 16, scale: 0.94 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 240, damping: 24 }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-sm overflow-x-hidden overflow-y-auto rounded-3xl border-2 border-dashed border-petal bg-canvas p-3 shadow-2xl outline-none"
            >
              {winnerImageFailed ? (
                <div
                  role="img"
                  aria-label="Outfit ganador de la trivia. La imagen aún no está disponible."
                  className="flex min-h-72 flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-petal bg-blush/55 px-6 py-10 text-center"
                >
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-canvas text-berry">
                    <ImageOff size={24} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <p className="font-hand text-2xl leading-none text-berry">
                    El outfit ganador aún se está planchando
                  </p>
                  <code className="rounded-full border border-dashed border-berry/40 bg-canvas/80 px-3 py-1 text-[9px] font-bold tracking-[0.08em] text-berry">
                    {WINNER_OUTFIT_SRC}
                  </code>
                </div>
              ) : (
                <div className="overflow-hidden rounded-2xl bg-blush/40">
                  <img
                    src={WINNER_OUTFIT_SRC}
                    alt="Outfit ganador de la trivia"
                    onError={() => setWinnerImageFailed(true)}
                    className="max-h-[58vh] w-full object-contain"
                  />
                </div>
              )}

              <p className="px-2 pt-3 pb-1 text-center font-hand text-xl leading-snug text-plum/75">
                {WINNER_OUTFIT_CAPTION}
              </p>

              <Link
                to="/calendario"
                onClick={() => setIsWinnerModalOpen(false)}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-berry px-5 py-3 text-sm font-bold text-canvas shadow-[0_10px_22px_-12px_rgba(200,109,124,0.9)] transition-colors hover:bg-plum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
              >
                Volver al calendario
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

