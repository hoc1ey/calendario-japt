import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Check,
  Grid3x3,
  Lock,
  PartyPopper,
  Puzzle,
  Sparkles,
  Unlock,
} from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { CraftCard } from '../components/CraftCard'
import {
  CROSSWORD_CELLS,
  CROSSWORD_GRID,
  CROSSWORD_WORDS,
  CROSSWORD_WIDTH,
  getCrosswordCellKey,
  getCrosswordWordAtCell,
  isCrosswordSolved,
  isCrosswordWordCorrect,
  normalizeCrosswordLetter,
  readCrosswordProgress,
  sanitizeCrosswordCells,
  saveCrosswordProgress,
  type CrosswordCell,
  type CrosswordDirection,
  type CrosswordWord,
} from '../data/crossword'
import { useBirthdayStore } from '../store/useBirthdayStore'
import { celebrate } from '../utils/confetti'

type CheckedCells = Record<string, 'correct' | 'incorrect'>

const ACROSS_WORDS = CROSSWORD_WORDS.filter(
  (word) => word.direction === 'across',
)
const DOWN_WORDS = CROSSWORD_WORDS.filter((word) => word.direction === 'down')

const ARROW_MOVES = {
  ArrowUp: [-1, 0, 'down'],
  ArrowDown: [1, 0, 'down'],
  ArrowLeft: [0, -1, 'across'],
  ArrowRight: [0, 1, 'across'],
} as const

function findWordForCell(
  cell: CrosswordCell,
  direction: CrosswordDirection,
) {
  return (
    getCrosswordWordAtCell(cell.row, cell.col, direction) ??
    getCrosswordWordAtCell(
      cell.row,
      cell.col,
      direction === 'across' ? 'down' : 'across',
    ) ??
    null
  )
}

type ClueListProps = {
  title: string
  words: CrosswordWord[]
  completedWordIds: Set<string>
  activeWordId: string | undefined
  onSelectWord: (word: CrosswordWord) => void
}

function ClueList({
  title,
  words,
  completedWordIds,
  activeWordId,
  onSelectWord,
}: ClueListProps) {
  const DirectionIcon = title === 'Horizontales' ? ArrowRight : ArrowDown

  return (
    <section aria-label={title}>
      <h3 className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.16em] text-berry uppercase">
        <DirectionIcon size={14} strokeWidth={2} aria-hidden="true" />
        {title}
      </h3>
      <ul className="mt-2.5 space-y-2">
        {words.map((word) => {
          const isComplete = completedWordIds.has(word.id)
          const isActive = activeWordId === word.id
          const directionLabel =
            word.direction === 'across' ? 'horizontal' : 'vertical'

          return (
            <li key={word.id}>
              <button
                type="button"
                onClick={() => onSelectWord(word)}
                aria-label={`Pista ${word.number} ${directionLabel}: ${word.clue}`}
                aria-current={isActive ? 'true' : undefined}
                className={`flex w-full items-start gap-2.5 rounded-2xl border px-3 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry ${
                  isActive
                    ? 'border-berry bg-[#FCE7EB]'
                    : isComplete
                      ? 'border-[#B9D8C3] bg-[#F0F8F2]'
                      : 'border-petal/50 bg-canvas/70 hover:border-petal hover:bg-canvas'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-bold ${
                    isComplete
                      ? 'bg-[#D5EBDD] text-[#336B4A]'
                      : isActive
                        ? 'bg-berry text-canvas'
                        : 'bg-petal/25 text-berry'
                  }`}
                >
                  {isComplete ? (
                    <Check size={13} strokeWidth={3} />
                  ) : (
                    word.number
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className={`block text-[12.5px] leading-snug ${
                      isComplete
                        ? 'text-plum/55 line-through decoration-berry/35'
                        : 'text-plum/85'
                    }`}
                  >
                    {word.clue}
                  </span>
                  <span className="mt-0.5 block text-[10px] font-semibold text-plum/45">
                    {word.answer.length} letras
                  </span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export function GiftSevenPage() {
  const [initialProgress] = useState(readCrosswordProgress)
  const [cells, setCells] = useState<Record<string, string>>(() => {
    if (Object.keys(initialProgress.cells).length > 0) {
      return initialProgress.cells
    }

    return sanitizeCrosswordCells(
      useBirthdayStore.getState().gamesProgress.crossword.userGrid,
    )
  })
  const [isSolved, setIsSolved] = useState(
    () =>
      initialProgress.isSolved ||
      useBirthdayStore.getState().gamesProgress.crossword.isSolved,
  )
  const [activeCell, setActiveCell] = useState<{
    row: number
    col: number
  } | null>(null)
  const [direction, setDirection] = useState<CrosswordDirection>('across')
  const [checkedCells, setCheckedCells] = useState<CheckedCells>({})
  const [checkMessage, setCheckMessage] = useState('')
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({})
  const hasCelebratedRef = useRef(isSolved)
  const markGiftOpened = useBirthdayStore((state) => state.markGiftOpened)
  const completeCrossword = useBirthdayStore(
    (state) => state.completeCrossword,
  )
  const updateCrossword = useBirthdayStore((state) => state.updateCrossword)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    markGiftOpened(7)
  }, [markGiftOpened])

  useEffect(() => {
    if (!isSolved) {
      return
    }

    completeCrossword(cells)

    if (!hasCelebratedRef.current) {
      hasCelebratedRef.current = true
      celebrate({
        particleCount: 140,
        spread: 90,
        startVelocity: 38,
        origin: { x: 0.5, y: 0.62 },
      })
    }
  }, [cells, completeCrossword, isSolved])

  useEffect(() => {
    if (!activeCell) {
      return
    }

    const input =
      inputRefs.current[getCrosswordCellKey(activeCell.row, activeCell.col)]

    if (input) {
      input.focus({ preventScroll: true })
      input.select()
    }
  }, [activeCell, direction])

  const completedWordIds = useMemo(
    () =>
      new Set(
        CROSSWORD_WORDS.filter((word) =>
          isCrosswordWordCorrect(word, cells),
        ).map((word) => word.id),
      ),
    [cells],
  )

  const activeCellData = activeCell
    ? (CROSSWORD_GRID[activeCell.row]?.[activeCell.col] ?? null)
    : null
  const activeWord =
    activeCellData && activeCell
      ? findWordForCell(activeCellData, direction)
      : null
  const activeWordKeys = new Set(
    activeWord?.cells.map((cell) => getCrosswordCellKey(cell.row, cell.col)) ??
      [],
  )
  const activeCellKey = activeCell
    ? getCrosswordCellKey(activeCell.row, activeCell.col)
    : null
  const completedCount = completedWordIds.size

  const commitCells = (nextCells: Record<string, string>) => {
    setCells(nextCells)
    setCheckedCells({})
    setCheckMessage('')

    const solvedNow = isCrosswordSolved(nextCells)

    saveCrosswordProgress({ cells: nextCells, isSolved: solvedNow })

    if (solvedNow) {
      setIsSolved(true)
    } else {
      updateCrossword({ userGrid: nextCells })
    }
  }

  const handleCellClick = (cell: CrosswordCell) => {
    if (isSolved) {
      return
    }

    const isSameCell =
      activeCell?.row === cell.row && activeCell.col === cell.col

    if (isSameCell) {
      if (cell.directions.length > 1) {
        setDirection((current) =>
          current === 'across' ? 'down' : 'across',
        )
      }
      return
    }

    setActiveCell({ row: cell.row, col: cell.col })

    if (!cell.directions.includes(direction)) {
      setDirection(cell.directions[0])
    }
  }

  const handleCellChange = (cell: CrosswordCell, rawValue: string) => {
    if (isSolved) {
      return
    }

    const letter = normalizeCrosswordLetter(rawValue)
    const nextCells = { ...cells }

    if (!letter) {
      if (!nextCells[cell.key]) {
        return
      }

      delete nextCells[cell.key]
      commitCells(nextCells)
      return
    }

    nextCells[cell.key] = letter
    const currentWord = findWordForCell(cell, direction)

    commitCells(nextCells)

    if (currentWord) {
      const index = currentWord.cells.findIndex(
        (wordCell) => wordCell.row === cell.row && wordCell.col === cell.col,
      )
      const nextCell = currentWord.cells[index + 1]

      if (nextCell) {
        setActiveCell({ row: nextCell.row, col: nextCell.col })
      }
    }
  }

  const handleCellKeyDown = (
    event: KeyboardEvent<HTMLInputElement>,
    cell: CrosswordCell,
  ) => {
    if (isSolved) {
      return
    }

    if (event.key === 'Backspace') {
      event.preventDefault()

      const currentWord = findWordForCell(cell, direction)
      const nextCells = { ...cells }
      let targetCell: { row: number; col: number } | null = null

      if (nextCells[cell.key]) {
        delete nextCells[cell.key]

        if (currentWord) {
          const index = currentWord.cells.findIndex(
            (wordCell) =>
              wordCell.row === cell.row && wordCell.col === cell.col,
          )
          targetCell = currentWord.cells[index - 1] ?? null
        }
      } else if (currentWord) {
        const index = currentWord.cells.findIndex(
          (wordCell) => wordCell.row === cell.row && wordCell.col === cell.col,
        )
        const previous = currentWord.cells[index - 1]

        if (previous) {
          targetCell = previous
          delete nextCells[getCrosswordCellKey(previous.row, previous.col)]
        }
      }

      if (Object.keys(nextCells).length !== Object.keys(cells).length) {
        commitCells(nextCells)
      }

      if (targetCell) {
        setActiveCell(targetCell)
      }

      return
    }

    const arrowMove = ARROW_MOVES[event.key as keyof typeof ARROW_MOVES]

    if (!arrowMove) {
      return
    }

    event.preventDefault()

    const [rowStep, colStep, nextDirection] = arrowMove
    let nextRow = cell.row + rowStep
    let nextCol = cell.col + colStep

    while (
      nextRow >= 0 &&
      nextRow < CROSSWORD_GRID.length &&
      nextCol >= 0 &&
      nextCol < CROSSWORD_WIDTH
    ) {
      const targetCell = CROSSWORD_GRID[nextRow]?.[nextCol]

      if (targetCell) {
        setActiveCell({ row: nextRow, col: nextCol })
        setDirection(
          targetCell.directions.includes(nextDirection)
            ? nextDirection
            : targetCell.directions[0],
        )
        return
      }

      nextRow += rowStep
      nextCol += colStep
    }
  }

  const handleCheck = () => {
    const results: CheckedCells = {}
    let correctCount = 0
    let incorrectCount = 0

    for (const cell of CROSSWORD_CELLS) {
      const value = cells[cell.key]

      if (!value) {
        continue
      }

      if (value === cell.solution) {
        results[cell.key] = 'correct'
        correctCount += 1
      } else {
        results[cell.key] = 'incorrect'
        incorrectCount += 1
      }
    }

    setCheckedCells(results)

    if (correctCount + incorrectCount === 0) {
      setCheckMessage(
        'El tablero está en blanco. Escribe una letra y vuelve a comprobar.',
      )
      return
    }

    if (incorrectCount === 0) {
      setCheckMessage(
        `Todo lo escrito está impecable: ${correctCount} ${
          correctCount === 1 ? 'letra correcta' : 'letras correctas'
        }.`,
      )
      return
    }

    setCheckMessage(
      `${correctCount} ${
        correctCount === 1 ? 'letra correcta' : 'letras correctas'
      } y ${incorrectCount} por corregir. Las marcas desaparecen al volver a escribir.`,
    )
  }

  const handleSelectWord = (word: CrosswordWord) => {
    const firstCell = word.cells[0]

    setDirection(word.direction)
    setActiveCell({ row: firstCell.row, col: firstCell.col })

    const input = inputRefs.current[getCrosswordCellKey(firstCell.row, firstCell.col)]
    input?.focus({ preventScroll: true })
    input?.select()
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

        <p className="relative inline-flex items-center gap-1.5 rounded-full bg-berry/10 px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-berry uppercase">
          <Puzzle size={13} strokeWidth={1.9} aria-hidden="true" />
          Reto de Memoria • Regalo 7
        </p>

        <h1 className="relative mt-3 font-serif text-[2.35rem] leading-[1.02] text-plum sm:text-5xl">
          Crucigrama de Nuestros Chats
        </h1>

        <p className="relative mt-3 text-[15px] leading-relaxed text-plum/75 italic">
          Un recorrido por nuestras conversaciones. Completa las 10 palabras
          para desbloquear el Regalo 8.
        </p>

        <div className="relative mt-4 rounded-2xl border border-dashed border-petal/70 bg-canvas/75 p-3.5">
          <p className="text-[10px] font-bold tracking-[0.16em] text-berry uppercase">
            Antes de escribir
          </p>
          <p className="mt-1 text-[12px] leading-relaxed text-plum/75">
            Usa MAYÚSCULAS, sin tildes y sin espacios: cada casilla guarda una
            sola letra. Toca una casilla para activar su palabra; en un cruce,
            tócala otra vez para cambiar entre horizontal y vertical.
          </p>
        </div>
      </motion.header>

      <CraftCard className="mt-5" ornament="rose">
        <div className="flex items-start justify-between gap-3 pr-8">
          <div>
            <p className="font-hand text-xl leading-none text-berry">
              Tablero de recuerdos
            </p>
            <h2 className="mt-1 font-serif text-2xl leading-tight text-plum">
              Diez palabras, una historia
            </h2>
          </div>
          <span className="mt-1 inline-flex shrink-0 items-center gap-1 rounded-full bg-canvas/80 px-2.5 py-1 text-[10px] font-bold text-plum/60">
            <Grid3x3 size={12} strokeWidth={1.9} aria-hidden="true" />
            {completedCount}/{CROSSWORD_WORDS.length}
          </span>
        </div>

        <div className="mt-4 rounded-2xl border border-dashed border-petal/70 bg-[#FDFBF7] p-1.5 sm:p-2.5">
          <div
            role="group"
            aria-label="Tablero interactivo del crucigrama"
            className="mx-auto grid w-full gap-[2px]"
            style={{
              gridTemplateColumns: `repeat(${CROSSWORD_WIDTH}, minmax(0, 1fr))`,
            }}
          >
            {CROSSWORD_GRID.map((row, rowIndex) =>
              row.map((cell, colIndex) => {
                if (!cell) {
                  return (
                    <div
                      key={`empty-${rowIndex}-${colIndex}`}
                      aria-hidden="true"
                      className="aspect-square rounded-[4px] bg-blush/10"
                    />
                  )
                }

                const checked = checkedCells[cell.key]
                const isFocused = activeCellKey === cell.key
                const isInActiveWord = activeWordKeys.has(cell.key)
                const background =
                  checked === 'correct'
                    ? 'bg-[#DDF3E4]'
                    : checked === 'incorrect'
                      ? 'bg-[#F9DADA]'
                      : isInActiveWord
                        ? 'bg-[#FCE7EB]'
                        : 'bg-white'

                return (
                  <div
                    key={cell.key}
                    className={`relative aspect-square rounded-[4px] border-2 ${background} ${
                      isFocused
                        ? 'z-10 border-berry shadow-[0_0_0_2px_rgba(200,109,124,0.18)]'
                        : 'border-petal/45'
                    }`}
                  >
                    {cell.numbers.length > 0 && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-[1px] left-[2px] text-[7px] leading-none font-bold text-plum/50 sm:text-[8px]"
                      >
                        {cell.numbers[0]}
                      </span>
                    )}
                    <input
                      ref={(node) => {
                        inputRefs.current[cell.key] = node
                      }}
                      type="text"
                      inputMode="text"
                      autoComplete="off"
                      autoCapitalize="characters"
                      spellCheck={false}
                      maxLength={1}
                      value={cells[cell.key] ?? ''}
                      onChange={(event) =>
                        handleCellChange(cell, event.target.value)
                      }
                      onClick={() => handleCellClick(cell)}
                      onKeyDown={(event) => handleCellKeyDown(event, cell)}
                      disabled={isSolved}
                      aria-label={`Fila ${cell.row + 1}, columna ${
                        cell.col + 1
                      }`}
                      aria-invalid={checked === 'incorrect'}
                      className="h-full w-full rounded-[3px] bg-transparent pt-1.5 text-center text-[13px] leading-none font-bold text-plum uppercase caret-berry focus:outline-none disabled:cursor-default disabled:opacity-100 sm:text-[15px]"
                    />
                  </div>
                )
              }),
            )}
          </div>
        </div>

        <p
          aria-live="polite"
          className="mt-3 min-h-12 rounded-2xl bg-canvas/70 px-3 py-2 text-[11.5px] leading-relaxed text-plum/75"
        >
          {activeWord ? (
            <>
              <span className="font-bold text-berry">
                Pista {activeWord.number}{' '}
                {activeWord.direction === 'across'
                  ? 'horizontal'
                  : 'vertical'}:
              </span>{' '}
              {activeWord.clue}
            </>
          ) : (
            'Toca una casilla o una pista para empezar. El crucigrama sabrá si una palabra quedó completa.'
          )}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCheck}
            disabled={isSolved}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-berry px-4 py-2.5 text-xs font-bold text-canvas transition-colors hover:bg-plum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Check size={14} strokeWidth={2.5} aria-hidden="true" />
            Comprobar
          </button>
          <p
            aria-live="polite"
            className="min-w-0 flex-1 text-[11px] leading-snug text-plum/60"
          >
            {checkMessage ||
              'Comprobar pinta en verde las letras correctas y en rojo las que hay que revisar.'}
          </p>
        </div>
      </CraftCard>

      <CraftCard className="mt-5" ornament="cat">
        <div className="flex items-center gap-3 pr-10">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-canvas text-berry">
            <Puzzle size={20} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <div>
            <p className="font-hand text-xl leading-none text-berry">
              Panel de pistas
            </p>
            <h2 className="mt-1 font-serif text-2xl leading-tight text-plum">
              Horizontales y verticales
            </h2>
          </div>
        </div>

        <p className="mt-3 text-[12px] leading-relaxed text-plum/70">
          Toca una pista para saltar a su primera letra. Las palabras completas
          se marcan con un check para que sepas qué recuerdos ya rescataste.
        </p>

        <div className="mt-4 space-y-4">
          <ClueList
            title="Horizontales"
            words={ACROSS_WORDS}
            completedWordIds={completedWordIds}
            activeWordId={activeWord?.id}
            onSelectWord={handleSelectWord}
          />
          <div
            aria-hidden="true"
            className="border-t border-dashed border-petal/70"
          />
          <ClueList
            title="Verticales"
            words={DOWN_WORDS}
            completedWordIds={completedWordIds}
            activeWordId={activeWord?.id}
            onSelectWord={handleSelectWord}
          />
        </div>
      </CraftCard>

      <section aria-labelledby="gift-seven-status" className="mt-6">
        {isSolved ? (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="relative overflow-hidden rounded-3xl border-2 border-[#A9CDB3] bg-[#EDF7F0] p-5 text-center shadow-craft"
          >
            <span
              aria-hidden="true"
              className="absolute -top-1.5 left-7 h-4 w-14 -rotate-6 rounded-[2px] border border-[#A9CDB3]/40 bg-canvas/85"
            />
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-canvas text-[#336B4A]">
              <PartyPopper size={26} strokeWidth={1.75} aria-hidden="true" />
            </span>
            <p className="mt-3 font-hand text-2xl leading-none text-berry">
              ¡Lo lograste!
            </p>
            <h2
              id="gift-seven-status"
              className="mt-1 font-serif text-3xl leading-tight text-plum"
            >
              ¡Completado! Ya puedes abrir el Regalo 8.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-plum/70">
              Las 10 palabras quedaron completas y el Regalo 8 ya está
              desbloqueado. Puedes volver al calendario cuando quieras.
            </p>

            <Link
              to="/calendario"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#336B4A] px-6 py-3.5 text-sm font-bold text-canvas shadow-[0_14px_30px_-16px_rgba(51,107,74,0.9)] transition-colors hover:bg-plum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
            >
              <Unlock size={17} strokeWidth={2} aria-hidden="true" />
              Continuar al Regalo 8
              <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
            </Link>
          </motion.div>
        ) : (
          <div className="relative overflow-hidden rounded-3xl border border-dashed border-petal bg-blush/60 p-5 text-center">
            <div className="flex items-start justify-between gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-canvas text-berry">
                <Lock size={20} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <p
                aria-live="polite"
                className="font-hand text-2xl leading-none text-berry"
              >
                {completedCount} / {CROSSWORD_WORDS.length} palabras
              </p>
            </div>

            <div
              role="progressbar"
              aria-label="Progreso del crucigrama"
              aria-valuemin={0}
              aria-valuemax={CROSSWORD_WORDS.length}
              aria-valuenow={completedCount}
              className="mt-3 h-2.5 overflow-hidden rounded-full bg-canvas/80"
            >
              <motion.div
                initial={false}
                animate={{
                  width: `${
                    (completedCount / CROSSWORD_WORDS.length) * 100
                  }%`,
                }}
                transition={{ type: 'spring', stiffness: 140, damping: 20 }}
                className="h-full rounded-full bg-berry"
              />
            </div>

            <p className="mt-3 text-sm leading-relaxed font-semibold text-plum/80">
              Cada intersección cuenta. Las palabras se marcan solas cuando
              están perfectas, pero el Regalo 8 no se abre hasta tener las 10.
            </p>

            <button
              type="button"
              disabled
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-petal/70 bg-canvas/70 px-5 py-3.5 text-sm font-bold text-plum/60"
            >
              <Lock size={16} strokeWidth={2} aria-hidden="true" />
              Completa las 10 palabras para desbloquear el Regalo 8
            </button>

            <p className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-semibold text-plum/50">
              <Sparkles size={13} strokeWidth={1.8} aria-hidden="true" />
              {completedCount === 0
                ? 'El Regalo 8 sigue guardado en el taller.'
                : `Faltan ${
                    CROSSWORD_WORDS.length - completedCount
                  } ${
                    CROSSWORD_WORDS.length - completedCount === 1
                      ? 'palabra'
                      : 'palabras'
                  } para abrirlo.`}
            </p>
          </div>
        )}
      </section>

      {!isSolved && (
        <p className="mt-6 text-center font-hand text-xl leading-snug text-plum/55">
          Sin trampas y sin atajos: aquí se llega recordando nuestros chats.
        </p>
      )}

      <Link
        to="/calendario"
        className="mt-6 flex w-full items-center justify-center rounded-full border border-petal bg-canvas/70 px-6 py-3.5 text-sm font-semibold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
      >
        Volver al calendario
      </Link>
    </div>
  )
}
