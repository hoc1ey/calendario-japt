export type CrosswordDirection = 'across' | 'down'

export type CrosswordCell = {
  row: number
  col: number
  key: string
  solution: string
  numbers: number[]
  directions: CrosswordDirection[]
  wordIds: string[]
}

export type CrosswordWord = {
  id: string
  answer: string
  clue: string
  direction: CrosswordDirection
  row: number
  col: number
  number: number
  cells: { row: number; col: number }[]
}

type RawCrosswordWord = {
  id: string
  answer: string
  clue: string
  direction: CrosswordDirection
  row: number
  col: number
}

export const CROSSWORD_STORAGE_KEY = 'anahi-birthday-crossword-v1'

/**
 * Las 10 palabras del chat, cruzándose de verdad. BISCOLATAS tiene 10 letras
 * (aunque el brief original decía 9), así que la longitud mostrada se calcula
 * siempre desde `answer`.
 */
const RAW_CROSSWORD_WORDS: RawCrosswordWord[] = [
  {
    id: 'cevichito',
    answer: 'CEVICHITO',
    clue: 'Comida favorita de Josselyn (diminutivo).',
    direction: 'across',
    row: 0,
    col: 3,
  },
  {
    id: 'ingles',
    answer: 'INGLES',
    clue: 'Idioma en el que me debes una conversación.',
    direction: 'down',
    row: 0,
    col: 6,
  },
  {
    id: 'biscolatas',
    answer: 'BISCOLATAS',
    clue: 'Snacks dulces (galletitas) del supermercado amarillo y azul que amas comer.',
    direction: 'down',
    row: 1,
    col: 0,
  },
  {
    id: 'gomita',
    answer: 'GOMITAS',
    clue: 'Si no es con Chocmelos, ¿con qué otro dulce puedo comprar tu perdón? (diminutivo).',
    direction: 'across',
    row: 2,
    col: 6,
  },
  {
    id: 'mazapanes',
    answer: 'MAZAPANES',
    clue: 'Dulces que me encantan y traje de Loja para compartir.',
    direction: 'down',
    row: 3,
    col: 4,
  },
  {
    id: 'cuarenta',
    answer: 'CUARENTA',
    clue: 'Juego de cartas en equipos en el que eres muy buena (ganaste un cupón en un local de pollos).',
    direction: 'across',
    row: 4,
    col: 2,
  },
  {
    id: 'chupetito',
    answer: 'CHUPETITO',
    clue: 'Dulce que prometiste comprarme con tus comisiones y hasta ahora no cumples (diminutivo). Pista: Julio 31.',
    direction: 'down',
    row: 4,
    col: 2,
  },
  {
    id: 'milon',
    answer: 'MILON',
    clue: '¿Cómo pronuncio la palabra "limón" cuando estoy malito? (bajo los efectos del alcohol). Pista: Julio 31.',
    direction: 'down',
    row: 6,
    col: 8,
  },
  {
    id: 'emanuel',
    answer: 'EMANUEL',
    clue: 'El segundo nombre de tu persona favorita en todo el mundo.',
    direction: 'across',
    row: 8,
    col: 2,
  },
  {
    id: 'spiderman',
    answer: 'SPIDERMAN',
    clue: 'Película que fuiste a ver con tus hermanos, traicionándonos a Mabecita y a mi.',
    direction: 'across',
    row: 10,
    col: 0,
  },
]

export function getCrosswordCellKey(row: number, col: number) {
  return `${row}-${col}`
}

function buildCrossword() {
  const cellsByKey = new Map<string, CrosswordCell>()

  const words: CrosswordWord[] = RAW_CROSSWORD_WORDS.map((rawWord) => {
    const cells = Array.from({ length: rawWord.answer.length }, (_, index) => ({
      row: rawWord.row + (rawWord.direction === 'down' ? index : 0),
      col: rawWord.col + (rawWord.direction === 'across' ? index : 0),
    }))

    return { ...rawWord, number: 0, cells }
  })

  const uniqueStarts = new Map<
    string,
    { row: number; col: number; words: CrosswordWord[] }
  >()

  for (const word of words) {
    const key = getCrosswordCellKey(word.row, word.col)
    const start = uniqueStarts.get(key)

    if (start) {
      start.words.push(word)
    } else {
      uniqueStarts.set(key, {
        row: word.row,
        col: word.col,
        words: [word],
      })
    }
  }

  const orderedStarts = [...uniqueStarts.values()].sort(
    (a, b) => a.row - b.row || a.col - b.col,
  )

  orderedStarts.forEach((start, index) => {
    start.words.forEach((word) => {
      word.number = index + 1
    })
  })

  for (const word of words) {
    word.cells.forEach((cell, index) => {
      const key = getCrosswordCellKey(cell.row, cell.col)
      const existing = cellsByKey.get(key)

      if (existing) {
        existing.directions.push(word.direction)
        existing.wordIds.push(word.id)
        existing.numbers.push(word.number)
      } else {
        cellsByKey.set(key, {
          ...cell,
          key,
          solution: word.answer[index],
          numbers: [word.number],
          directions: [word.direction],
          wordIds: [word.id],
        })
      }
    })
  }

  const height =
    Math.max(...words.map((word) => Math.max(...word.cells.map((cell) => cell.row)))) + 1
  const width =
    Math.max(...words.map((word) => Math.max(...word.cells.map((cell) => cell.col)))) + 1

  const grid: (CrosswordCell | null)[][] = Array.from({ length: height }, (_, row) =>
    Array.from({ length: width }, (_, col) => cellsByKey.get(getCrosswordCellKey(row, col)) ?? null),
  )

  return { words, grid, height, width }
}

const crossword = buildCrossword()

export const CROSSWORD_WORDS = crossword.words
export const CROSSWORD_GRID = crossword.grid
export const CROSSWORD_HEIGHT = crossword.height
export const CROSSWORD_WIDTH = crossword.width
export const CROSSWORD_CELLS = CROSSWORD_GRID.flat().filter(
  (cell): cell is CrosswordCell => cell !== null,
)
export const CROSSWORD_WORD_BY_ID = new Map(
  CROSSWORD_WORDS.map((word) => [word.id, word]),
)
const CROSSWORD_CELL_BY_KEY = new Map(
  CROSSWORD_CELLS.map((cell) => [cell.key, cell]),
)
const CROSSWORD_CELL_KEYS = new Set(CROSSWORD_CELL_BY_KEY.keys())

export function normalizeCrosswordLetter(value: string) {
  const normalized = value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/[^A-Z]/g, '')

  return normalized.slice(-1)
}

export function sanitizeCrosswordCells(
  cells: Record<string, string> | undefined,
): Record<string, string> {
  if (!cells) {
    return {}
  }

  const sanitized: Record<string, string> = {}

  for (const [key, value] of Object.entries(cells)) {
    if (
      CROSSWORD_CELL_KEYS.has(key) &&
      typeof value === 'string' &&
      /^[A-Z]$/.test(value)
    ) {
      sanitized[key] = value
    }
  }

  return sanitized
}

export function isCrosswordWordCorrect(
  word: CrosswordWord,
  cells: Record<string, string>,
) {
  return word.cells.every(
    (cell, index) =>
      cells[getCrosswordCellKey(cell.row, cell.col)] === word.answer[index],
  )
}

export function isCrosswordSolved(cells: Record<string, string>) {
  return CROSSWORD_WORDS.every((word) => isCrosswordWordCorrect(word, cells))
}

export function getCrosswordWordAtCell(
  row: number,
  col: number,
  direction: CrosswordDirection,
) {
  return CROSSWORD_WORDS.find(
    (word) =>
      word.direction === direction &&
      word.cells.some((cell) => cell.row === row && cell.col === col),
  )
}

export type CrosswordProgress = {
  cells: Record<string, string>
  isSolved: boolean
}

export function readCrosswordProgress(): CrosswordProgress {
  try {
    const raw = window.localStorage.getItem(CROSSWORD_STORAGE_KEY)

    if (!raw) {
      return { cells: {}, isSolved: false }
    }

    const parsed: unknown = JSON.parse(raw)

    if (!parsed || typeof parsed !== 'object') {
      return { cells: {}, isSolved: false }
    }

    const candidate = parsed as { cells?: unknown; isSolved?: unknown }
    const cells = sanitizeCrosswordCells(
      candidate.cells && typeof candidate.cells === 'object'
        ? (candidate.cells as Record<string, string>)
        : undefined,
    )

    return {
      cells,
      isSolved: candidate.isSolved === true && isCrosswordSolved(cells),
    }
  } catch {
    return { cells: {}, isSolved: false }
  }
}

export function saveCrosswordProgress(progress: CrosswordProgress) {
  try {
    window.localStorage.setItem(
      CROSSWORD_STORAGE_KEY,
      JSON.stringify(progress),
    )
  } catch {
    // El crucigrama sigue jugable aunque el navegador bloquee localStorage.
  }
}
