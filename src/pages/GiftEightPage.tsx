import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Disc3,
  Loader2,
  Lock,
  PartyPopper,
  RotateCcw,
  Sparkles,
  Unlock,
  X,
} from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { CelebrationTrigger } from '../components/CelebrationTrigger'
import { CraftCard } from '../components/CraftCard'
import {
  DECISION_QUESTION_EXAMPLES,
  DECISION_SLOT_COUNT,
  createInitialDecisionWheelProgress,
  isDecisionWheelComplete,
  readDecisionWheelProgress,
  saveDecisionWheelProgress,
  type DecisionSlot,
  type DecisionVerdict,
} from '../data/decisionWheel'
import { useBirthdayStore } from '../store/useBirthdayStore'

const SEGMENT_COUNT = 8
const SEGMENT_ANGLE = 360 / SEGMENT_COUNT
const SPIN_DURATION_MS = 3000
const REDUCED_SPIN_DURATION_MS = 650
const SPIN_SETTLE_MS = 80

const WHEEL_SEGMENTS = Array.from({ length: SEGMENT_COUNT }, (_, index) => ({
  index,
  verdict: (index % 2 === 0 ? 'SÍ' : 'NO') as DecisionVerdict,
  centerAngle: index * SEGMENT_ANGLE,
}))

const VERDICT_COPY: Record<
  DecisionVerdict,
  { headline: string; support: string[] }
> = {
  SÍ: {
    headline: 'La sabiduría ha hablado: ¡SÍ!',
    support: [
      'El oráculo dice que sí, sin dudarlo.',
      'Sí. El universo acaba de guiñarte un ojo.',
      'Sí, Joss. Esta vez la respuesta viene con permiso incluido.',
    ],
  },
  NO: {
    headline: 'La sabiduría ha hablado: NO',
    support: [
      'Hoy toca decir que NO, sin culpa.',
      'No. El oráculo te está cuidando la energía.',
      'No, y no pasa nada: también se vale cuidarte.',
    ],
  },
}

const WHEEL_CELEBRATION_OPTIONS = {
  particleCount: 140,
  spread: 90,
  startVelocity: 38,
  origin: { x: 0.5, y: 0.62 },
}

function polarToCartesian(radius: number, angle: number) {
  const radians = (angle * Math.PI) / 180

  return {
    x: 100 + radius * Math.sin(radians),
    y: 100 - radius * Math.cos(radians),
  }
}

function describeWheelSegment(index: number) {
  const startAngle = index * SEGMENT_ANGLE - SEGMENT_ANGLE / 2
  const endAngle = startAngle + SEGMENT_ANGLE
  const start = polarToCartesian(92, startAngle)
  const end = polarToCartesian(92, endAngle)

  return `M 100 100 L ${start.x} ${start.y} A 92 92 0 0 1 ${end.x} ${end.y} Z`
}

function getWheelRotation(
  verdict: DecisionVerdict,
  currentRotation: number,
  extraTurns: number,
) {
  const candidates = WHEEL_SEGMENTS.filter(
    (segment) => segment.verdict === verdict,
  )
  const segment =
    candidates[Math.floor(Math.random() * candidates.length)] ?? candidates[0]
  const jitter = (Math.random() - 0.5) * 28
  const targetAngle = (360 - (segment.centerAngle + jitter)) % 360
  const currentAngle = ((currentRotation % 360) + 360) % 360
  const delta =
    extraTurns * 360 + ((targetAngle - currentAngle + 360) % 360)

  return currentRotation + delta
}

function getAlignedWheelRotation(verdict: DecisionVerdict | null) {
  if (!verdict) {
    return 0
  }

  const segment = WHEEL_SEGMENTS.find(
    (candidate) => candidate.verdict === verdict,
  )

  return segment ? (360 - segment.centerAngle) % 360 : 0
}

export function GiftEightPage() {
  const [initialProgress] = useState(readDecisionWheelProgress)
  const [slots, setSlots] = useState<DecisionSlot[]>(initialProgress.slots)
  const [activeSlot, setActiveSlot] = useState(() => {
    const firstUnanswered = initialProgress.slots.findIndex(
      (slot) => slot.question.trim() && !slot.verdict,
    )

    return firstUnanswered === -1 ? 0 : firstUnanswered
  })
  const [rotation, setRotation] = useState(() =>
    getAlignedWheelRotation(
      initialProgress.slots[activeSlot]?.verdict ?? null,
    ),
  )
  const [isSpinning, setIsSpinning] = useState(false)
  const [feedback, setFeedback] = useState('')
  const [exampleIndex, setExampleIndex] = useState(0)
  const spinTimerRef = useRef<number | null>(null)
  const isSpinningRef = useRef(false)
  const markGiftOpened = useBirthdayStore((state) => state.markGiftOpened)
  const completeDecisionWheel = useBirthdayStore(
    (state) => state.completeDecisionWheel,
  )
  const unlockedUpTo = useBirthdayStore((state) => state.unlockedUpTo)
  const reduceMotion = useReducedMotion()

  const resolvedCount = slots.filter(
    (slot) => slot.question.trim() && slot.verdict,
  ).length
  const isComplete = isDecisionWheelComplete(slots)
  const activeData = slots[activeSlot]
  const activeQuestion = activeData?.question.trim() ?? ''
  const activeVerdict = activeData?.verdict ?? null
  const activeSupport = activeVerdict
    ? VERDICT_COPY[activeVerdict].support[
        activeSlot % VERDICT_COPY[activeVerdict].support.length
      ]
    : ''
  const nextUnansweredSlot = slots.findIndex(
    (slot) => slot.question.trim() && !slot.verdict,
  )
  const allEmpty = slots.every(
    (slot) => !slot.question.trim() && !slot.verdict,
  )
  const remaining = DECISION_SLOT_COUNT - resolvedCount

  useEffect(() => {
    markGiftOpened(8)
  }, [markGiftOpened])

  useEffect(() => {
    if (isComplete) {
      completeDecisionWheel()
    }
  }, [completeDecisionWheel, isComplete])

  useEffect(
    () => () => {
      if (spinTimerRef.current !== null) {
        window.clearTimeout(spinTimerRef.current)
      }
    },
    [],
  )

  const commitSlots = (nextSlots: DecisionSlot[]) => {
    setSlots(nextSlots)
    saveDecisionWheelProgress({ slots: nextSlots })
  }

  const handleSelectSlot = (index: number) => {
    if (isSpinning) {
      return
    }

    setActiveSlot(index)
    setFeedback('')
  }

  const handleQuestionChange = (index: number, question: string) => {
    if (isSpinning || isComplete) {
      return
    }

    const nextSlots = slots.map((slot, slotIndex) =>
      slotIndex === index ? { question, verdict: null } : slot,
    )

    commitSlots(nextSlots)
    setFeedback('')
  }

  const handleClearSlot = (index: number) => {
    if (isSpinning) {
      return
    }

    const nextSlots = slots.map((slot, slotIndex) =>
      slotIndex === index ? { question: '', verdict: null } : slot,
    )

    commitSlots(nextSlots)
    setActiveSlot(index)
    setFeedback('')
  }

  const handleClearAll = () => {
    if (isSpinning) {
      return
    }

    const nextProgress = createInitialDecisionWheelProgress()

    setSlots(nextProgress.slots)
    setActiveSlot(0)
    setFeedback('')
    saveDecisionWheelProgress(nextProgress)
  }

  const handleUseExample = () => {
    if (isSpinning || isComplete) {
      return
    }

    const example =
      DECISION_QUESTION_EXAMPLES[
        exampleIndex % DECISION_QUESTION_EXAMPLES.length
      ]
    const nextSlots = slots.map((slot, slotIndex) =>
      slotIndex === activeSlot
        ? { question: example, verdict: null }
        : slot,
    )

    commitSlots(nextSlots)
    setExampleIndex(
      (current) => (current + 1) % DECISION_QUESTION_EXAMPLES.length,
    )
    setFeedback('')
  }

  const handleSpin = () => {
    if (isSpinningRef.current || isComplete) {
      return
    }

    if (!activeQuestion) {
      setFeedback(
        'Primero escribe tu duda (o usa un ejemplo) para que el oráculo sepa qué responder.',
      )
      return
    }

    const verdict: DecisionVerdict = Math.random() < 0.5 ? 'SÍ' : 'NO'
    const extraTurns = reduceMotion ? 1 : 5 + Math.floor(Math.random() * 3)
    const spinDurationMs = reduceMotion
      ? REDUCED_SPIN_DURATION_MS
      : SPIN_DURATION_MS

    setRotation((current) =>
      getWheelRotation(verdict, current, extraTurns),
    )
    setIsSpinning(true)
    setFeedback('')
    isSpinningRef.current = true

    spinTimerRef.current = window.setTimeout(() => {
      const nextSlots = slots.map((slot, index) =>
        index === activeSlot ? { ...slot, verdict } : slot,
      )

      setSlots(nextSlots)
      saveDecisionWheelProgress({ slots: nextSlots })
      setIsSpinning(false)
      isSpinningRef.current = false
      spinTimerRef.current = null
    }, spinDurationMs + SPIN_SETTLE_MS)
  }

  return (
    <div className="relative px-5 pt-3 pb-12">
      <CelebrationTrigger
        active={isComplete}
        options={WHEEL_CELEBRATION_OPTIONS}
      />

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

        <div className="relative flex items-start justify-between gap-3">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-berry/10 px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-berry uppercase">
            <Sparkles size={13} strokeWidth={1.9} aria-hidden="true" />
            Oráculo Personal • Regalo 8
          </p>
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-canvas text-berry shadow-sm">
            <Disc3 size={22} strokeWidth={1.6} aria-hidden="true" />
          </span>
        </div>

        <h1 className="relative mt-3 font-serif text-[2.35rem] leading-[1.02] text-plum sm:text-5xl">
          La Ruleta de la Sabiduría
        </h1>

        <p className="relative mt-3 text-[15px] leading-relaxed text-plum/75">
          Escribe 3 cosas de las que estés dudando y deja que la ruleta decida
          por ti.
        </p>

        <div className="relative mt-4 rounded-2xl border border-dashed border-petal/70 bg-canvas/75 p-3.5">
          <p className="text-[10px] font-bold tracking-[0.16em] text-berry uppercase">
            Cómo funciona
          </p>
          <p className="mt-1 text-[12px] leading-relaxed text-plum/75">
            Tres dudas, tres giros y un veredicto con cariño. La ruleta no se
            equivoca; solo dice en voz alta lo que ya estabas pensando.
          </p>
        </div>
      </motion.header>

      <CraftCard className="mt-5" ornament="rose">
        <div className="flex items-start gap-3 pr-8">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-canvas text-berry">
            <Sparkles size={20} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <div>
            <p className="font-hand text-xl leading-none text-berry">
              Tus tres dudas
            </p>
            <h2 className="mt-1 font-serif text-2xl leading-tight text-plum">
              ¿Qué te está dando vueltas?
            </h2>
          </div>
        </div>

        <p className="mt-3 text-[12px] leading-relaxed text-plum/70">
          Escribe una duda por casilla. Puedes editarla o limpiarla antes de
          girar; si cambias una duda ya resuelta, su veredicto se borra para que
          el oráculo vuelva a opinar.
        </p>

        <div className="mt-4 space-y-3">
          {slots.map((slot, index) => {
            const isActive = activeSlot === index
            const hasQuestion = slot.question.trim().length > 0

            return (
              <div
                key={index}
                className={`rounded-2xl border p-3 transition-colors ${
                  isActive
                    ? 'border-berry bg-canvas/95 shadow-sm'
                    : 'border-petal/60 bg-canvas/65'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => handleSelectSlot(index)}
                    disabled={isSpinning}
                    aria-pressed={isActive}
                    aria-label={`Poner la duda ${index + 1} en la ruleta`}
                    className="inline-flex min-w-0 items-center gap-2 rounded-full px-1 py-0.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <span
                      aria-hidden="true"
                      className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-[11px] font-bold ${
                        isActive
                          ? 'bg-berry text-canvas'
                          : 'bg-petal/25 text-berry'
                      }`}
                    >
                      {index + 1}
                    </span>
                    <span className="text-[10px] font-bold tracking-[0.14em] text-plum/70 uppercase">
                      Duda {index + 1}
                    </span>
                    {isActive && (
                      <span className="rounded-full bg-berry/10 px-2 py-0.5 text-[9px] font-bold text-berry uppercase">
                        En la ruleta
                      </span>
                    )}
                  </button>

                  <div className="flex shrink-0 items-center gap-1.5">
                    {slot.verdict ? (
                      <span
                        className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                          slot.verdict === 'SÍ'
                            ? 'bg-berry text-canvas'
                            : 'bg-plum text-canvas'
                        }`}
                      >
                        {slot.verdict}
                      </span>
                    ) : hasQuestion ? (
                      <span className="rounded-full bg-petal/20 px-2.5 py-1 text-[10px] font-bold text-plum/55">
                        Pendiente
                      </span>
                    ) : null}

                    {(hasQuestion || slot.verdict) && !isComplete && (
                      <button
                        type="button"
                        onClick={() => handleClearSlot(index)}
                        disabled={isSpinning}
                        aria-label={`Limpiar duda ${index + 1}`}
                        className="grid h-7 w-7 place-items-center rounded-full text-plum/45 transition-colors hover:bg-blush hover:text-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry disabled:opacity-40"
                      >
                        <X size={14} strokeWidth={2} aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>

                <label
                  htmlFor={`decision-question-${index}`}
                  className="sr-only"
                >
                  Duda {index + 1}
                </label>
                <input
                  id={`decision-question-${index}`}
                  type="text"
                  value={slot.question}
                  onChange={(event) =>
                    handleQuestionChange(index, event.target.value)
                  }
                  onFocus={() => handleSelectSlot(index)}
                  disabled={isSpinning || isComplete}
                  maxLength={140}
                  autoComplete="off"
                  placeholder={
                    DECISION_QUESTION_EXAMPLES[
                      index % DECISION_QUESTION_EXAMPLES.length
                    ]
                  }
                  className="mt-2 w-full rounded-xl border border-petal/60 bg-white/70 px-3 py-2.5 text-sm text-plum placeholder:text-plum/35 focus:border-berry focus:ring-2 focus:ring-berry/20 focus:outline-none disabled:cursor-not-allowed disabled:opacity-70"
                />
              </div>
            )
          })}
        </div>

        <p className="mt-3 text-[11px] font-semibold text-plum/50">
          {resolvedCount} de {DECISION_SLOT_COUNT} dudas con veredicto
        </p>
      </CraftCard>

      <CraftCard className="mt-5" ornament="cat">
        <div className="flex items-start justify-between gap-3 pr-10">
          <div>
            <p className="font-hand text-xl leading-none text-berry">
              Consulta al oráculo
            </p>
            <h2 className="mt-1 font-serif text-2xl leading-tight text-plum">
              Un giro, un veredicto
            </h2>
          </div>
          <span className="mt-1 inline-flex shrink-0 items-center gap-1 rounded-full bg-canvas/80 px-2.5 py-1 text-[10px] font-bold text-plum/60">
            <Disc3 size={12} strokeWidth={1.9} aria-hidden="true" />
            Duda {activeSlot + 1}
          </span>
        </div>

        <div className="mt-4 rounded-2xl border border-dashed border-petal/70 bg-canvas/70 px-3.5 py-3">
          <p className="text-[10px] font-bold tracking-[0.16em] text-berry uppercase">
            Duda en turno
          </p>
          <p className="mt-1 font-hand text-2xl leading-snug text-plum">
            {activeQuestion || 'Todavía no escribiste esta duda...'}
          </p>
        </div>

        <div className="relative mx-auto mt-5 aspect-square w-full max-w-[18rem]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2 rounded-full border border-dashed border-petal/60"
          />
          <div
            aria-hidden="true"
            className="absolute -top-2 left-1/2 z-30 h-0 w-0 -translate-x-1/2 border-x-[11px] border-t-[20px] border-x-transparent border-t-plum drop-shadow-md"
          />
          <span
            aria-hidden="true"
            className="absolute -top-4 left-1/2 z-30 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-canvas ring-2 ring-plum"
          />

          <motion.div
            animate={{ rotate: rotation }}
            transition={{
              duration: reduceMotion
                ? REDUCED_SPIN_DURATION_MS / 1000
                : SPIN_DURATION_MS / 1000,
              ease: [0.12, 0.72, 0.16, 1],
            }}
            className={`absolute inset-0 overflow-hidden rounded-full border-[7px] border-canvas bg-canvas shadow-[0_18px_40px_-24px_rgba(74,37,44,0.6)] ${
              isSpinning ? 'shadow-[0_0_44px_-8px_rgba(200,109,124,0.65)]' : ''
            }`}
          >
            <svg
              viewBox="0 0 200 200"
              role="img"
              aria-label="Ruleta de la sabiduría con segmentos alternados de SÍ y NO"
              className="block h-full w-full"
            >
              {WHEEL_SEGMENTS.map((segment) => (
                <path
                  key={segment.index}
                  d={describeWheelSegment(segment.index)}
                  fill={segment.verdict === 'SÍ' ? '#D49A9E' : '#EED6D8'}
                  stroke="#FAF5F6"
                  strokeWidth="1.6"
                />
              ))}

              <circle
                cx="100"
                cy="100"
                r="84"
                fill="none"
                stroke="#FAF5F6"
                strokeWidth="1.4"
                strokeDasharray="2 4"
                opacity="0.7"
              />

              {WHEEL_SEGMENTS.map((segment) => (
                <g
                  key={`label-${segment.index}`}
                  transform={`rotate(${segment.centerAngle} 100 100)`}
                >
                  <circle
                    cx="100"
                    cy="24"
                    r="1.8"
                    fill="#FAF5F6"
                    opacity="0.8"
                  />
                  <text
                    x="100"
                    y="42"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="#4A252C"
                    fontSize="11"
                    fontWeight="700"
                    letterSpacing="1.4"
                    style={{ fontFamily: 'Quicksand, sans-serif' }}
                  >
                    {segment.verdict}
                  </text>
                </g>
              ))}
            </svg>
          </motion.div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 grid place-items-center"
          >
            <div className="flex h-[4.5rem] w-[4.5rem] flex-col items-center justify-center gap-0.5 rounded-full border-2 border-dashed border-berry/50 bg-canvas/95 shadow-[0_8px_18px_-12px_rgba(74,37,44,0.7)]">
              {isSpinning ? (
                <Loader2
                  size={24}
                  strokeWidth={2}
                  className="animate-spin text-berry"
                />
              ) : activeVerdict ? (
                <span className="font-serif text-2xl leading-none font-semibold text-plum">
                  {activeVerdict}
                </span>
              ) : (
                <>
                  <Sparkles
                    size={21}
                    strokeWidth={1.8}
                    className="text-berry"
                  />
                  <span className="text-[8px] font-bold tracking-[0.18em] text-plum/55 uppercase">
                    Oráculo
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        <motion.button
          type="button"
          onClick={handleSpin}
          disabled={isSpinning || isComplete}
          whileTap={
            isSpinning || isComplete || reduceMotion ? undefined : { scale: 0.97 }
          }
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-berry px-6 py-3.5 text-sm font-bold text-canvas shadow-[0_14px_30px_-16px_rgba(200,109,124,0.9)] transition-colors hover:bg-plum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSpinning ? (
            <Loader2
              size={18}
              strokeWidth={2}
              className="animate-spin"
              aria-hidden="true"
            />
          ) : (
            <Sparkles size={18} strokeWidth={1.9} aria-hidden="true" />
          )}
          {isSpinning
            ? 'La ruleta está girando...'
            : isComplete
              ? 'Las 3 dudas ya tienen veredicto'
              : 'Girar la ruleta de la sabiduría'}
        </motion.button>

        <div aria-live="polite" className="mt-2 min-h-5">
          {feedback ? (
            <p className="text-center text-xs leading-relaxed font-semibold text-berry">
              {feedback}
            </p>
          ) : null}
        </div>

        {!activeQuestion && !isComplete && (
          <button
            type="button"
            onClick={handleUseExample}
            disabled={isSpinning}
            className="mx-auto mt-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-dashed border-berry/50 bg-blush/60 px-3.5 py-2 text-[11px] font-bold text-berry transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry disabled:opacity-40"
          >
            <Sparkles size={13} strokeWidth={2} aria-hidden="true" />
            Usar una duda de ejemplo
          </button>
        )}

        <div
          aria-live="polite"
          className="mt-4 rounded-2xl border border-dashed border-petal/70 bg-canvas/85 p-4"
        >
          {isSpinning ? (
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-blush text-berry">
                <Loader2
                  size={20}
                  strokeWidth={2}
                  className="animate-spin"
                  aria-hidden="true"
                />
              </span>
              <div>
                <p className="text-[10px] font-bold tracking-[0.16em] text-berry uppercase">
                  Consultando
                </p>
                <p className="font-hand text-xl leading-snug text-plum">
                  La sabiduría está pensando...
                </p>
              </div>
            </div>
          ) : activeVerdict ? (
            <div className="flex items-start gap-3">
              <span
                className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl font-serif text-lg font-semibold ${
                  activeVerdict === 'SÍ'
                    ? 'bg-berry text-canvas'
                    : 'bg-plum text-canvas'
                }`}
              >
                {activeVerdict}
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-bold tracking-[0.16em] text-berry uppercase">
                  Veredicto para la Duda {activeSlot + 1}
                </p>
                <p className="mt-0.5 font-serif text-xl leading-tight text-plum">
                  {VERDICT_COPY[activeVerdict].headline}
                </p>
                <p className="mt-1 text-[12px] leading-snug text-plum/65">
                  {activeQuestion}
                </p>
                <p className="mt-2 font-hand text-xl leading-snug text-berry">
                  {activeSupport}
                </p>
              </div>
            </div>
          ) : (
            <div>
              <p className="text-[10px] font-bold tracking-[0.16em] text-berry uppercase">
                El oráculo espera
              </p>
              <p className="mt-1 font-hand text-xl leading-snug text-plum">
                {activeQuestion
                  ? 'Cuando quieras, dale un giro a la ruleta.'
                  : 'Escribe tu duda (o usa un ejemplo) para empezar.'}
              </p>
            </div>
          )}

          {!isSpinning &&
            activeVerdict &&
            !isComplete &&
            nextUnansweredSlot !== -1 && (
              <button
                type="button"
                onClick={() => handleSelectSlot(nextUnansweredSlot)}
                className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-dashed border-berry/50 bg-blush/60 px-3 py-2 text-[11px] font-bold text-berry transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
              >
                Ir a la Duda {nextUnansweredSlot + 1}
                <ArrowRight size={13} strokeWidth={2} aria-hidden="true" />
              </button>
            )}
        </div>
      </CraftCard>

      <CraftCard className="mt-5" ornament="rose">
        <div className="flex items-start justify-between gap-3 pr-8">
          <div>
            <p className="font-hand text-xl leading-none text-berry">
              Lo que dijo el oráculo
            </p>
            <h2 className="mt-1 font-serif text-2xl leading-tight text-plum">
              Resumen de tus 3 dudas
            </h2>
          </div>
          <span className="mt-1 inline-flex shrink-0 items-center gap-1 rounded-full bg-canvas/80 px-2.5 py-1 text-[10px] font-bold text-plum/60">
            <Check size={12} strokeWidth={2.2} aria-hidden="true" />
            {resolvedCount}/{DECISION_SLOT_COUNT}
          </span>
        </div>

        <ul className="mt-4 space-y-2.5">
          {slots.map((slot, index) => (
            <li
              key={index}
              className="flex items-start gap-3 rounded-2xl border border-dashed border-petal/60 bg-canvas/70 p-3"
            >
              <span
                aria-hidden="true"
                className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-[11px] font-bold ${
                  slot.verdict
                    ? 'bg-berry/15 text-berry'
                    : 'bg-petal/20 text-plum/55'
                }`}
              >
                {slot.verdict ? (
                  <Check size={14} strokeWidth={2.5} />
                ) : (
                  index + 1
                )}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[9px] font-bold tracking-[0.16em] text-berry uppercase">
                  Duda {index + 1}
                </p>
                <p className="mt-0.5 text-[13px] leading-snug text-plum/80">
                  {slot.question.trim() || 'Aún sin escribir'}
                </p>
              </div>
              {slot.verdict ? (
                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold ${
                    slot.verdict === 'SÍ'
                      ? 'bg-berry text-canvas'
                      : 'bg-plum text-canvas'
                  }`}
                >
                  {slot.verdict}
                </span>
              ) : (
                <span className="shrink-0 rounded-full bg-petal/20 px-2.5 py-1 text-[10px] font-bold text-plum/55">
                  Por girar
                </span>
              )}
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={handleClearAll}
          disabled={isSpinning || allEmpty}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-dashed border-petal bg-canvas/70 px-5 py-3 text-xs font-bold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry disabled:cursor-not-allowed disabled:opacity-45"
        >
          <RotateCcw size={14} strokeWidth={2} aria-hidden="true" />
          Reiniciar ronda de 3 dudas
        </button>
      </CraftCard>

      <section aria-label="Estado del Regalo 9" className="mt-6">
        {isComplete ? (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="relative overflow-hidden rounded-3xl border-2 border-berry/30 bg-[#FCE7EB] p-5 text-center shadow-craft"
          >
            <span
              aria-hidden="true"
              className="absolute -top-1.5 left-7 h-4 w-14 -rotate-6 rounded-[2px] border border-berry/20 bg-canvas/85"
            />
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-canvas text-berry">
              <PartyPopper
                size={26}
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </span>
            <p className="mt-3 font-hand text-2xl leading-none text-berry">
              El oráculo ya habló
            </p>
            <h2 className="mt-1 font-serif text-3xl leading-tight text-plum">
              ¡3 de 3 dudas resueltas!
            </h2>
            <p className="mt-1 text-[11px] font-bold tracking-[0.14em] text-berry uppercase">
              {resolvedCount} / {DECISION_SLOT_COUNT} preguntas resueltas
            </p>
            <p className="mt-2 text-sm leading-relaxed text-plum/70">
              Las tres preguntas tienen su veredicto y el Regalo 9 ya está
              desbloqueado. Puedes continuar al calendario cuando quieras.
            </p>

            <Link
              to="/calendario"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-berry px-6 py-3.5 text-sm font-bold text-canvas shadow-[0_14px_30px_-16px_rgba(200,109,124,0.9)] transition-colors hover:bg-plum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
            >
              <Sparkles size={17} strokeWidth={2} aria-hidden="true" />
              Continuar al Regalo 9
              <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
            </Link>
          </motion.div>
        ) : (
          <div className="relative overflow-hidden rounded-3xl border border-dashed border-petal bg-blush/60 p-5 text-center">
            <div className="flex items-start justify-between gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-canvas text-berry">
                {unlockedUpTo >= 9 ? (
                  <Unlock size={20} strokeWidth={1.8} aria-hidden="true" />
                ) : (
                  <Lock size={20} strokeWidth={1.8} aria-hidden="true" />
                )}
              </span>
              <p
                aria-live="polite"
                className="font-hand text-2xl leading-none text-berry"
              >
                {resolvedCount} / {DECISION_SLOT_COUNT} preguntas resueltas
              </p>
            </div>

            <div
              role="progressbar"
              aria-label="Progreso de la ruleta"
              aria-valuemin={0}
              aria-valuemax={DECISION_SLOT_COUNT}
              aria-valuenow={resolvedCount}
              className="mt-3 h-2.5 overflow-hidden rounded-full bg-canvas/80"
            >
              <motion.div
                initial={false}
                animate={{
                  width: `${(resolvedCount / DECISION_SLOT_COUNT) * 100}%`,
                }}
                transition={{ type: 'spring', stiffness: 140, damping: 20 }}
                className="h-full rounded-full bg-berry"
              />
            </div>

            {unlockedUpTo >= 9 ? (
              <>
                <p className="mt-3 text-sm leading-relaxed font-semibold text-plum/80">
                  El Regalo 9 ya está desbloqueado. Esta ronda extra es solo por
                  el gusto de preguntarle al oráculo otra vez.
                </p>
                <Link
                  to="/calendario"
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-berry px-5 py-3.5 text-sm font-bold text-canvas transition-colors hover:bg-plum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
                >
                  Volver al calendario
                  <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
                </Link>
              </>
            ) : (
              <>
                <p className="mt-3 text-sm leading-relaxed font-semibold text-plum/80">
                  Te faltan {remaining}{' '}
                  {remaining === 1 ? 'tirada' : 'tiradas'} para desbloquear el
                  Regalo 9.
                </p>
                <button
                  type="button"
                  disabled
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-petal/70 bg-canvas/70 px-5 py-3.5 text-sm font-bold text-plum/60"
                >
                  <Lock size={16} strokeWidth={2} aria-hidden="true" />
                  Completa las 3 dudas para desbloquear el Regalo 9
                </button>
              </>
            )}

            <p className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-semibold text-plum/50">
              <Sparkles size={13} strokeWidth={1.8} aria-hidden="true" />
              {resolvedCount === 0
                ? 'El Regalo 9 sigue guardado en el taller.'
                : 'Cada veredicto se guarda en tu resumen.'}
            </p>
          </div>
        )}
      </section>

      <p className="mt-6 text-center font-hand text-xl leading-snug text-plum/55">
        La sabiduría no decide por ti; solo te acompaña a decidirte.
      </p>

      <Link
        to="/calendario"
        className="mt-6 flex w-full items-center justify-center rounded-full border border-petal bg-canvas/70 px-6 py-3.5 text-sm font-semibold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
      >
        Volver al calendario
      </Link>
    </div>
  )
}
