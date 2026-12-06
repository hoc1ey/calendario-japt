export const DECISION_WHEEL_STORAGE_KEY = 'anahi-birthday-decision-wheel-v1'
export const DECISION_SLOT_COUNT = 3

export const DECISION_VERDICTS = ['SÍ', 'NO'] as const

export type DecisionVerdict = (typeof DECISION_VERDICTS)[number]

export type DecisionSlot = {
  question: string
  verdict: DecisionVerdict | null
}

export type DecisionWheelProgress = {
  slots: DecisionSlot[]
}

export const DECISION_QUESTION_EXAMPLES = [
  '¿Debería comprarme ese snack hoy?',
  '¿Me quedo descansando o salgo?',
  '¿Le digo que sí a ese plan?',
  '¿Merece una segunda oportunidad?',
  '¿Me doy un rato para mí?',
] as const

export function createEmptyDecisionSlots(): DecisionSlot[] {
  return Array.from({ length: DECISION_SLOT_COUNT }, () => ({
    question: '',
    verdict: null,
  }))
}

export function createInitialDecisionWheelProgress(): DecisionWheelProgress {
  return { slots: createEmptyDecisionSlots() }
}

function isDecisionVerdict(value: unknown): value is DecisionVerdict {
  return value === 'SÍ' || value === 'NO'
}

export function sanitizeDecisionWheelProgress(
  value: unknown,
): DecisionWheelProgress {
  const slots = createEmptyDecisionSlots()

  if (!value || typeof value !== 'object') {
    return { slots }
  }

  const storedSlots = (value as { slots?: unknown }).slots

  if (!Array.isArray(storedSlots)) {
    return { slots }
  }

  storedSlots.slice(0, DECISION_SLOT_COUNT).forEach((storedSlot, index) => {
    if (!storedSlot || typeof storedSlot !== 'object') {
      return
    }

    const question =
      typeof (storedSlot as { question?: unknown }).question === 'string'
        ? ((storedSlot as { question: string }).question ?? '')
        : ''
    const storedVerdict = (storedSlot as { verdict?: unknown }).verdict
    const verdict =
      question.trim() && isDecisionVerdict(storedVerdict)
        ? storedVerdict
        : null

    slots[index] = { question, verdict }
  })

  return { slots }
}

export function readDecisionWheelProgress(): DecisionWheelProgress {
  if (typeof localStorage === 'undefined') {
    return createInitialDecisionWheelProgress()
  }

  try {
    const rawProgress = localStorage.getItem(DECISION_WHEEL_STORAGE_KEY)

    if (!rawProgress) {
      return createInitialDecisionWheelProgress()
    }

    return sanitizeDecisionWheelProgress(JSON.parse(rawProgress))
  } catch {
    return createInitialDecisionWheelProgress()
  }
}

export function saveDecisionWheelProgress(
  progress: DecisionWheelProgress,
): void {
  if (typeof localStorage === 'undefined') {
    return
  }

  try {
    localStorage.setItem(
      DECISION_WHEEL_STORAGE_KEY,
      JSON.stringify(progress),
    )
  } catch {
    // El juego sigue funcionando aunque el navegador no permita persistir.
  }
}

export function isDecisionWheelComplete(slots: DecisionSlot[]): boolean {
  return (
    slots.length === DECISION_SLOT_COUNT &&
    slots.every(
      (slot) => slot.question.trim().length > 0 && slot.verdict !== null,
    )
  )
}
