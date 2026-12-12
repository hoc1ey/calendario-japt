import { useCallback, useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  CakeSlice,
  Flame,
  Sparkles,
  Wind,
} from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { AutumnLeavesOverlay } from '../components/AutumnLeavesOverlay'
import { BirthdayCakeSVG } from '../components/BirthdayCakeSVG'
import { CandleSVG } from '../components/CandleSVG'
import { CraftCard } from '../components/CraftCard'
import { GiftPageHeader } from '../components/GiftPageHeader'
import {
  GIFT_23_CANDLE_COLORS,
  GIFT_23_COPY,
  GIFT_23_FINAL_MESSAGE,
  GIFT_23_WISHES,
} from '../data/giftTwentyThree'
import { useBirthdayStore } from '../store/useBirthdayStore'
import { celebrate } from '../utils/confetti'

const TOTAL_CANDLES = GIFT_23_WISHES.length

/**
 * Tres filas de ocho velitas sobre la superficie de la torta.
 * Los porcentajes coinciden con el viewBox 360 x 380 de BirthdayCakeSVG.
 */
const CANDLE_ROWS = [
  { top: 49, start: 24, end: 76 },
  { top: 57.4, start: 15, end: 85 },
  { top: 65.8, start: 24, end: 76 },
] as const

const CANDLE_SLOTS = GIFT_23_WISHES.map((wish, index) => {
  const rowIndex = Math.floor(index / 8)
  const columnIndex = index % 8
  const row = CANDLE_ROWS[rowIndex]

  return {
    id: wish.id,
    top: row.top,
    left: row.start + ((row.end - row.start) * columnIndex) / 7,
  }
})

const ORDERED_SLOTS = [...CANDLE_SLOTS].sort((a, b) => a.top - b.top)

const BLOW_CONFETTI_OPTIONS = {
  particleCount: 150,
  spread: 95,
  startVelocity: 42,
  scalar: 1.02,
  ticks: 260,
  origin: { x: 0.5, y: 0.55 },
}

function getCandleColor(candleId: number) {
  return GIFT_23_CANDLE_COLORS[(candleId - 1) % GIFT_23_CANDLE_COLORS.length]
}

export function GiftTwentyThreePage() {
  const markGiftOpened = useBirthdayStore((state) => state.markGiftOpened)
  const completeBirthdayCake = useBirthdayStore(
    (state) => state.completeBirthdayCake,
  )
  const reduceMotion = useReducedMotion()

  const cakeRef = useRef<HTMLDivElement>(null)
  const [placedCandles, setPlacedCandles] = useState<number[]>([])
  const [litCandles, setLitCandles] = useState<number[]>([])
  const [activeWish, setActiveWish] = useState<number | null>(null)
  const [draggingCandle, setDraggingCandle] = useState<number | null>(null)
  const [isBlown, setIsBlown] = useState(false)

  useEffect(() => {
    markGiftOpened(23)
  }, [markGiftOpened])

  const placedCount = placedCandles.length
  const litCount = litCandles.length
  const allCandlesReady =
    placedCount === TOTAL_CANDLES && litCount === TOTAL_CANDLES
  const remainingCandles = TOTAL_CANDLES - placedCount
  const activeWishData =
    activeWish === null
      ? null
      : (GIFT_23_WISHES.find((wish) => wish.id === activeWish) ?? null)

  const placeCandle = (candleId: number) => {
    if (isBlown || placedCandles.includes(candleId)) {
      return
    }

    setPlacedCandles((current) =>
      current.includes(candleId)
        ? current
        : [...current, candleId].sort((a, b) => a - b),
    )
    setDraggingCandle(null)
    setActiveWish(candleId)
  }

  const closeWish = useCallback(() => {
    if (activeWish === null) {
      return
    }

    setLitCandles((current) =>
      current.includes(activeWish)
        ? current
        : [...current, activeWish].sort((a, b) => a - b),
    )
    setActiveWish(null)
  }, [activeWish])

  useEffect(() => {
    if (activeWish === null) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeWish()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeWish, closeWish])

  const handleDragEnd = (
    candleId: number,
    point: { x: number; y: number },
  ) => {
    setDraggingCandle(null)

    const cake = cakeRef.current

    if (!cake) {
      return
    }

    const rect = cake.getBoundingClientRect()
    const x = point.x - window.scrollX
    const y = point.y - window.scrollY
    const padding = 14

    if (
      x >= rect.left - padding &&
      x <= rect.right + padding &&
      y >= rect.top - padding &&
      y <= rect.bottom + padding
    ) {
      placeCandle(candleId)
    }
  }

  const handleBlow = () => {
    if (!allCandlesReady || isBlown) {
      return
    }

    setIsBlown(true)
    setActiveWish(null)
    celebrate(BLOW_CONFETTI_OPTIONS)
    completeBirthdayCake()
  }

  return (
    <div className="relative px-5 pt-3 pb-12">
      <AutumnLeavesOverlay
        variant="leaves"
        count={16}
        speed={[0.2, 0.62]}
        opacity={[0.25, 0.55]}
      />

      <div className="relative z-10">

        <GiftPageHeader
          eyebrow={GIFT_23_COPY.eyebrow}
          title={GIFT_23_COPY.title}
          description={GIFT_23_COPY.subtitle}
        />

        <motion.section
          aria-labelledby="gift-23-cake-heading"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.45, ease: 'easeOut' }}
          className="mt-6"
        >
          <CraftCard ornament="cat">
            <div className="flex items-start gap-3 pr-8">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-canvas text-berry">
                <CakeSlice size={21} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div>
                <p className="font-hand text-xl leading-none text-berry">
                  {GIFT_23_COPY.cakeEyebrow}
                </p>
                <h2
                  id="gift-23-cake-heading"
                  className="mt-1 font-serif text-2xl leading-tight text-plum"
                >
                  {GIFT_23_COPY.cakeTitle}
                </h2>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <p
                aria-live="polite"
                className="rounded-full border border-berry/25 bg-canvas/85 px-3 py-1.5 text-xs font-bold text-berry"
              >
                {`${placedCount} / ${TOTAL_CANDLES} velitas colocadas`}
              </p>
              <p className="rounded-full bg-canvas/55 px-3 py-1.5 text-[11px] font-semibold text-plum/60">
                {isBlown
                  ? '24 deseos soplados'
                  : `${litCount} encendida${litCount === 1 ? '' : 's'}`}
              </p>
            </div>

            <div className="mt-3 h-2 overflow-hidden rounded-full bg-canvas/70">
              <motion.div
                initial={false}
                animate={{
                  width: `${(placedCount / TOTAL_CANDLES) * 100}%`,
                }}
                transition={{ duration: reduceMotion ? 0 : 0.35, ease: 'easeOut' }}
                className="h-full rounded-full bg-petal"
              />
            </div>

            <div className="relative mx-auto mt-4 w-full max-w-[360px]">
              <div
                ref={cakeRef}
                data-cake-dropzone
                data-testid="gift-23-cake"
                className={`relative aspect-[360/380] rounded-[2rem] transition-[background-color,box-shadow] duration-200 ${
                  draggingCandle !== null
                    ? 'bg-berry/5 ring-2 ring-berry/35 ring-offset-4 ring-offset-blush'
                    : ''
                }`}
              >
                <BirthdayCakeSVG className="absolute inset-0 h-full w-full" />

                {ORDERED_SLOTS.map((slot) => {
                  if (placedCandles.includes(slot.id)) {
                    return null
                  }

                  return (
                    <span
                      key={`slot-${slot.id}`}
                      aria-hidden="true"
                      style={{ left: `${slot.left}%`, top: `${slot.top}%` }}
                      className={`absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-berry/45 bg-canvas/50 transition-opacity duration-200 ${
                        draggingCandle !== null ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  )
                })}

                {ORDERED_SLOTS.map((slot) => {
                  if (!placedCandles.includes(slot.id)) {
                    return null
                  }

                  const candleIsLit =
                    litCandles.includes(slot.id) && !isBlown
                  const candleLabel = isBlown
                    ? `Vela ${slot.id} soplada`
                    : `Vela ${slot.id} ${candleIsLit ? 'encendida' : 'apagada'}`

                  return (
                    <div
                      key={`cake-candle-${slot.id}`}
                      role="img"
                      aria-label={candleLabel}
                      data-testid={`cake-candle-${slot.id}`}
                      style={{
                        left: `${slot.left}%`,
                        top: `${slot.top}%`,
                        zIndex: Math.round(slot.top),
                      }}
                      className="absolute w-[6.3%] -translate-x-1/2 -translate-y-full drop-shadow-[0_5px_4px_rgba(74,37,44,0.18)]"
                    >
                      <CandleSVG
                        color={getCandleColor(slot.id)}
                        isLit={candleIsLit}
                        isBlown={isBlown}
                        seed={slot.id}
                        className="h-auto w-full"
                      />
                    </div>
                  )
                })}
              </div>
            </div>

            <p className="mt-1 text-center text-[11px] leading-relaxed text-plum/55">
              {GIFT_23_COPY.cakeHint}
            </p>

            <motion.button
              type="button"
              onClick={handleBlow}
              disabled={!allCandlesReady || isBlown}
              whileTap={
                allCandlesReady && !isBlown && !reduceMotion
                  ? { scale: 0.97 }
                  : undefined
              }
              className={`mt-4 flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry ${
                allCandlesReady && !isBlown
                  ? 'bg-berry text-canvas shadow-[0_14px_30px_-16px_rgba(200,109,124,0.95)] hover:bg-plum'
                  : 'cursor-not-allowed bg-petal/55 text-canvas/85'
              }`}
            >
              <Wind size={18} strokeWidth={2} aria-hidden="true" />
              {isBlown
                ? GIFT_23_COPY.blownAction
                : GIFT_23_COPY.blowAction}
            </motion.button>

            <AnimatePresence initial={false}>
              {isBlown && (
                <motion.div
                  initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className="mt-5 overflow-hidden rounded-2xl border-2 border-dashed border-berry/45 bg-canvas p-5 text-center shadow-inner"
                >
                  <span
                    aria-hidden="true"
                    className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-blush text-berry"
                  >
                    <Sparkles size={23} strokeWidth={1.7} />
                  </span>
                  <p className="mt-3 text-[10px] font-bold tracking-[0.16em] text-berry uppercase">
                    {GIFT_23_COPY.finalEyebrow}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl leading-tight text-plum">
                    {GIFT_23_COPY.finalTitle}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-plum/85">
                    {GIFT_23_FINAL_MESSAGE}
                  </p>
                  <p className="mt-3 font-hand text-xl leading-snug text-berry">
                    {GIFT_23_COPY.finalNote}
                  </p>
                  <Link
                    to="/calendario"
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-petal px-6 py-3 text-sm font-bold text-canvas transition-colors hover:bg-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
                  >
                    {GIFT_23_COPY.continueAction}
                    <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </CraftCard>
        </motion.section>

        {!isBlown && remainingCandles > 0 && (
          <motion.section
            aria-labelledby="gift-23-tray-heading"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14, duration: 0.45, ease: 'easeOut' }}
            className="mt-6"
          >
            <CraftCard ornament="rose">
              <div className="flex items-start gap-3 pr-8">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-canvas text-berry">
                  <Flame size={20} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div>
                  <p className="font-hand text-xl leading-none text-berry">
                    {GIFT_23_COPY.trayEyebrow}
                  </p>
                  <h2
                    id="gift-23-tray-heading"
                    className="mt-1 font-serif text-2xl leading-tight text-plum"
                  >
                    {GIFT_23_COPY.trayTitle}
                  </h2>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-dashed border-petal/70 bg-canvas/70 p-3">
                <div className="grid grid-cols-6 gap-x-1.5 gap-y-2">
                  {GIFT_23_WISHES.filter(
                    (wish) => !placedCandles.includes(wish.id),
                  ).map((wish) => (
                    <div
                      key={wish.id}
                      className="flex flex-col items-center gap-0.5"
                    >
                      <motion.div
                        drag
                        dragSnapToOrigin
                        dragMomentum={false}
                        dragElastic={0.18}
                        whileDrag={
                          reduceMotion
                            ? undefined
                            : {
                                scale: 1.08,
                                zIndex: 40,
                                boxShadow:
                                  '0 12px 18px -10px rgba(74, 37, 44, 0.55)',
                              }
                        }
                        onDragStart={() => setDraggingCandle(wish.id)}
                        onDragEnd={(_event, info) =>
                          handleDragEnd(wish.id, info.point)
                        }
                        aria-hidden="true"
                        className="flex h-10 w-10 cursor-grab touch-none items-center justify-center rounded-xl bg-canvas/80 transition-colors hover:bg-blush active:cursor-grabbing"
                      >
                        <CandleSVG
                          color={getCandleColor(wish.id)}
                          seed={wish.id}
                          className="h-auto w-4"
                        />
                      </motion.div>

                      <button
                        type="button"
                        onClick={() => placeCandle(wish.id)}
                        aria-label={`Colocar la vela ${wish.id}`}
                        className="grid h-6 w-6 place-items-center rounded-full border border-berry/30 bg-blush/70 text-[10px] font-bold text-plum transition-colors hover:bg-petal hover:text-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
                      >
                        {wish.id}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

            </CraftCard>
          </motion.section>
        )}

        <div className="mt-6">
          <Link
            to="/calendario"
            className="flex w-full items-center justify-center gap-2 rounded-full border border-dashed border-petal bg-canvas/70 px-6 py-3 text-sm font-semibold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
            {GIFT_23_COPY.backAction}
          </Link>
        </div>
      </div>

      <AnimatePresence>
        {activeWishData && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                closeWish()
              }
            }}
            className="fixed inset-0 z-50 flex items-end justify-center bg-plum/35 p-4 backdrop-blur-sm sm:items-center"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="gift-23-wish-title"
              aria-describedby="gift-23-wish-text"
              initial={reduceMotion ? false : { opacity: 0, y: 26, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="relative w-full max-w-sm overflow-hidden rounded-3xl border-2 border-dashed border-petal bg-canvas p-6 shadow-craft"
            >
              <span
                aria-hidden="true"
                className="absolute -top-1.5 left-8 h-4 w-16 -rotate-6 rounded-[2px] border border-petal/30 bg-blush"
              />

              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blush">
                  <CandleSVG
                    color={getCandleColor(activeWishData.id)}
                    seed={activeWishData.id}
                    className="h-11 w-auto"
                  />
                </span>
                <div>
                  <p className="text-[10px] font-bold tracking-[0.16em] text-berry uppercase">
                    {GIFT_23_COPY.wishEyebrow} {activeWishData.id}
                  </p>
                  <h2
                    id="gift-23-wish-title"
                    className="mt-0.5 font-serif text-2xl leading-tight text-plum"
                  >
                    Un deseo para esta velita
                  </h2>
                </div>
              </div>

              <p
                id="gift-23-wish-text"
                className="mt-4 rounded-2xl border border-dashed border-petal/65 bg-blush/45 px-4 py-4 text-[15px] leading-relaxed text-plum/90"
              >
                {activeWishData.wish}
              </p>

              <button
                type="button"
                autoFocus
                onClick={closeWish}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-berry px-5 py-3 text-sm font-bold text-canvas shadow-[0_14px_28px_-16px_rgba(200,109,124,0.95)] transition-colors hover:bg-plum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
              >
                <Flame size={17} strokeWidth={2} aria-hidden="true" />
                {GIFT_23_COPY.wishAction}
              </button>

              <p className="mt-2.5 text-center text-[11px] leading-relaxed text-plum/50">
                {GIFT_23_COPY.wishOutsideHint}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
