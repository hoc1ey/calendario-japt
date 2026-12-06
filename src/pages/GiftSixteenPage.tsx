import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Puzzle,
  RotateCcw,
  Sparkles,
} from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { JigsawPuzzle } from 'react-jigsaw-puzzle'
import 'react-jigsaw-puzzle/lib/jigsaw-puzzle.css'
import { Link } from 'react-router-dom'
import { CelebrationTrigger } from '../components/CelebrationTrigger'
import { CraftCard } from '../components/CraftCard'
import { useBirthdayStore } from '../store/useBirthdayStore'

const PUZZLE_CELEBRATION_OPTIONS = {
  particleCount: 130,
  spread: 90,
  startVelocity: 38,
  origin: { x: 0.5, y: 0.38 },
}

type Difficulty = 3 | 4

export function GiftSixteenPage() {
  const markGiftVisited = useBirthdayStore((state) => state.markGiftVisited)
  const isSolved = useBirthdayStore(
    (state) => state.gamesProgress.puzzle.isSolved,
  )
  const updatePuzzle = useBirthdayStore((state) => state.updatePuzzle)
  const resetPuzzle = useBirthdayStore((state) => state.resetPuzzle)
  const reduceMotion = useReducedMotion()

  const [gridSize, setGridSize] = useState<Difficulty>(3)
  const [puzzleKey, setPuzzleKey] = useState(0)
  const [showReference, setShowReference] = useState(false)
  const [justSolved, setJustSolved] = useState(false)

  useEffect(() => {
    markGiftVisited(16)
  }, [markGiftVisited])

  const handleSolved = () => {
    updatePuzzle({ isSolved: true })
    setJustSolved(true)
  }

  const handleReset = () => {
    resetPuzzle()
    setJustSolved(false)
    setPuzzleKey((prev) => prev + 1)
  }

  const handleChangeDifficulty = (size: Difficulty) => {
    if (size === gridSize) {
      return
    }
    setGridSize(size)
    if (isSolved) {
      resetPuzzle()
    }
    setJustSolved(false)
    setPuzzleKey((prev) => prev + 1)
  }

  return (
    <div className="relative px-5 pt-3 pb-12">
      <CelebrationTrigger
        active={justSolved}
        options={PUZZLE_CELEBRATION_OPTIONS}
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
            <Puzzle size={13} strokeWidth={1.9} aria-hidden="true" />
            Rompecabezas • Regalo 16
          </p>
          <span className="rounded-full bg-canvas/80 px-3 py-1 text-[11px] font-bold text-plum/75">
            {gridSize}×{gridSize} piezas
          </span>
        </div>

        <h1 className="relative mt-3 font-serif text-[2.2rem] leading-[1.06] text-plum sm:text-4xl">
          Arma Nuestro Recuerdo
        </h1>

        <p className="relative mt-2.5 text-[15px] leading-relaxed text-plum/75">
          Arrastra y encaja cada pieza hasta revelar la foto completa. Si
          necesitas una pista, puedes asomarte a la referencia cuando quieras.
        </p>
      </motion.header>

      <CraftCard className="mt-6" ornament="cat">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div
            className="inline-flex rounded-full border border-petal/60 bg-canvas/80 p-1"
            role="group"
            aria-label="Dificultad del rompecabezas"
          >
            {([3, 4] as const).map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => handleChangeDifficulty(size)}
                aria-pressed={gridSize === size}
                className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${gridSize === size
                  ? 'bg-berry text-canvas'
                  : 'text-plum/70 hover:text-berry'
                  }`}
              >
                {size}×{size}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowReference((prev) => !prev)}
              aria-expanded={showReference}
              className="inline-flex items-center gap-1.5 rounded-full border border-petal/70 bg-canvas/85 px-3.5 py-1.5 text-xs font-bold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
            >
              {showReference ? (
                <>
                  <EyeOff size={14} aria-hidden="true" />
                  Ocultar referencia
                </>
              ) : (
                <>
                  <Eye size={14} aria-hidden="true" />
                  Ver referencia
                </>
              )}
            </button>

            {!isSolved && (
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reiniciar rompecabezas"
                className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-petal bg-canvas/85 px-3 py-1.5 text-xs font-bold text-berry transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
              >
                <RotateCcw size={14} aria-hidden="true" />
                Reiniciar rompecabezas
              </button>
            )}
          </div>
        </div>

        <AnimatePresence>
          {showReference && (
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="mt-4 rounded-2xl border border-dashed border-petal bg-canvas/90 p-3 text-center">
                <p className="mb-2 text-[11px] font-bold tracking-[0.14em] text-berry uppercase">
                  Imagen de referencia
                </p>
                <img
                  src={'../assets/gift_sixteen.jpg'}
                  alt="Vista previa de referencia del rompecabezas"
                  className="mx-auto aspect-square w-44 rounded-xl object-cover shadow-sm"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-4 overflow-hidden rounded-2xl border-2 border-dashed border-petal bg-canvas p-2 shadow-inner">
          {isSolved ? (
            <div className="relative aspect-square overflow-hidden rounded-xl">
              <img
                src={'../assets/gift_sixteen.jpg'}
                alt="Recuerdo armado completo"
                className="h-full w-full object-cover"
              />
            </div>
          ) : (
            <div className="aspect-square w-full overflow-hidden rounded-xl [&_.jigsaw-puzzle]:h-full [&_.jigsaw-puzzle]:w-full">
              <JigsawPuzzle
                key={`${gridSize}-${puzzleKey}`}
                imageSrc={'../assets/gift_sixteen.jpg'}
                rows={gridSize}
                columns={gridSize}
                onSolved={handleSolved}
              />
            </div>
          )}
        </div>

        {isSolved && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-5 rounded-2xl border border-dashed border-berry/50 bg-canvas/85 p-4 text-center"
          >
            <span className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-blush text-berry">
              <Sparkles size={20} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <h2 className="mt-2 font-serif text-2xl text-plum">
              ¡Rompecabezas completado!
            </h2>
            <p className="mt-1.5 font-hand text-xl leading-snug text-berry">
              Cada pieza encontró su lugar, igual que nuestros mejores recuerdos.
            </p>

            <div className="mt-4 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={handleReset}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-dashed border-petal bg-canvas px-5 py-2.5 text-xs font-bold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
              >
                <RotateCcw size={14} aria-hidden="true" />
                Volver a armar
              </button>

              <Link
                to="/calendario"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-petal px-5 py-3.5 text-sm font-bold text-canvas shadow-[0_14px_30px_-16px_rgba(200,109,124,0.9)] transition-colors hover:bg-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
              >
                Continuar al Regalo 17
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        )}
      </CraftCard>
    </div>
  )
}
