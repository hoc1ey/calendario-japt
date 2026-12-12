import { useEffect, useState } from 'react'
import {
  ArrowRight,
  Eye,
  EyeOff,
  RotateCcw,
  Sparkles,
} from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { JigsawPuzzle } from 'react-jigsaw-puzzle'
import 'react-jigsaw-puzzle/lib/jigsaw-puzzle.css'
import { Link } from 'react-router-dom'
import { CelebrationTrigger } from '../components/CelebrationTrigger'
import { CraftCard } from '../components/CraftCard'
import { GiftPageHeader } from '../components/GiftPageHeader'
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

      <GiftPageHeader
        eyebrow="Regalo #16 • Rompecabezas"
        title="Arma Nuestro Recuerdo"
        description="Arrastra y encaja cada pieza hasta revelar la foto completa. Si necesitas una pista, puedes asomarte a la referencia cuando quieras."
      />
      <p className="mt-2 text-sm font-semibold text-berry">
        {gridSize}×{gridSize} piezas
      </p>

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

        <button
          type="button"
          onClick={handleReset}
          className="flex mt-4 w-full items-center justify-center gap-2 rounded-full border border-dashed border-petal bg-canvas px-5 py-2.5 text-xs font-bold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
        >
          <RotateCcw size={14} aria-hidden="true" />
          Volver a armar
        </button>
      </CraftCard>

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
