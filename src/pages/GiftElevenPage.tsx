import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock3,
  Flame,
  Heart,
  Image as ImageIcon,
  Laugh,
  Loader2,
  Lock,
  MessageCircle,
  MessagesSquare,
  PartyPopper,
  RotateCcw,
  ScanLine,
  Sparkles,
  Swords,
  Trophy,
  Unlock,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { CelebrationTrigger } from '../components/CelebrationTrigger'
import { CraftCard } from '../components/CraftCard'
import {
  WHATSAPP_ANALYSIS_DURATION_MS,
  WHATSAPP_ANALYSIS_TICK_MS,
  WHATSAPP_COMPARISON_STATS,
  WHATSAPP_LOADING_MESSAGES,
  WHATSAPP_SCORE,
  type WhatsappStatId,
} from '../data/whatsappAnalysis'
import { useBirthdayStore } from '../store/useBirthdayStore'

type AnalysisStage = 'intro' | 'loading' | 'results'

const STAT_ICONS: Record<WhatsappStatId, LucideIcon> = {
  drama: Flame,
  multimedia: ImageIcon,
  risas: Laugh,
  razon: Swords,
  cercania: Heart,
}

const ANALYSIS_CELEBRATION_OPTIONS = {
  particleCount: 150,
  spread: 95,
  startVelocity: 40,
  origin: { x: 0.5, y: 0.42 },
}

type ComparisonBarProps = {
  name: string
  percent: number
  detail: string
  isWinner: boolean
}

function ComparisonBar({
  name,
  percent,
  detail,
  isWinner,
}: ComparisonBarProps) {
  return (
    <div>
      <div className="flex items-end justify-between gap-3">
        <div className="min-w-0">
          <p
            className={`flex items-center gap-1 text-xs font-bold ${
              isWinner ? 'text-berry' : 'text-plum/65'
            }`}
          >
            {name}
            {isWinner && (
              <Check
                size={12}
                strokeWidth={2.6}
                aria-label="Ganador de la estadística"
              />
            )}
          </p>
          <p className="mt-0.5 text-[10px] leading-tight font-semibold text-plum/50">
            {detail}
          </p>
        </div>
        <span
          className={`shrink-0 font-serif text-xl leading-none ${
            isWinner ? 'text-berry' : 'text-plum/60'
          }`}
        >
          {percent}%
        </span>
      </div>
      <div
        role="img"
        aria-label={`${name}: ${percent}%`}
        className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-petal/20"
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className={`h-full rounded-full ${
            isWinner ? 'bg-berry' : 'bg-petal/60'
          }`}
        />
      </div>
    </div>
  )
}

export function GiftElevenPage() {
  const [initialCompleted] = useState(
    () =>
      useBirthdayStore.getState().gamesProgress.whatsappAnalysis?.isCompleted ??
      false,
  )
  const [stage, setStage] = useState<AnalysisStage>(() =>
    initialCompleted ? 'results' : 'intro',
  )
  const [progress, setProgress] = useState(0)
  const [messageIndex, setMessageIndex] = useState(0)
  const [showCelebration, setShowCelebration] = useState(false)
  const markGiftOpened = useBirthdayStore((state) => state.markGiftOpened)
  const completeWhatsappAnalysis = useBirthdayStore(
    (state) => state.completeWhatsappAnalysis,
  )
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    markGiftOpened(11)
  }, [markGiftOpened])

  useEffect(() => {
    if (stage !== 'loading') {
      return
    }

    let elapsed = 0

    const timer = window.setInterval(() => {
      elapsed += WHATSAPP_ANALYSIS_TICK_MS
      const ratio = Math.min(elapsed / WHATSAPP_ANALYSIS_DURATION_MS, 1)

      setProgress(Math.round(ratio * 100))
      setMessageIndex(
        Math.min(
          WHATSAPP_LOADING_MESSAGES.length - 1,
          Math.floor(ratio * WHATSAPP_LOADING_MESSAGES.length),
        ),
      )

      if (ratio >= 1) {
        window.clearInterval(timer)
        completeWhatsappAnalysis()
        setStage('results')
        setShowCelebration(true)
      }
    }, WHATSAPP_ANALYSIS_TICK_MS)

    return () => window.clearInterval(timer)
  }, [completeWhatsappAnalysis, stage])

  const startAnalysis = () => {
    setProgress(0)
    setMessageIndex(0)
    setShowCelebration(false)
    setStage('loading')
  }

  return (
    <div className="relative px-5 pt-3 pb-12">
      <CelebrationTrigger
        active={showCelebration}
        options={ANALYSIS_CELEBRATION_OPTIONS}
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
            Casilla 11 • Laboratorio de Chats
          </p>
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-canvas text-berry shadow-sm">
            <MessagesSquare size={22} strokeWidth={1.6} aria-hidden="true" />
          </span>
        </div>

        <h1 className="relative mt-3 font-serif text-[2.35rem] leading-[1.02] text-plum sm:text-5xl">
          ¿Quién Ganó el Chat?
        </h1>

        <p className="relative mt-1 font-hand text-2xl leading-tight text-berry">
          Analizador de Personalidad Joss vs. José
        </p>

        <p className="relative mt-3 text-[15px] leading-relaxed text-plum/75">
          Cinco estadísticas, dos versiones de la historia y un chat lleno de
          evidencia. La ciencia por fin se dignó a revisar sus conversaciones.
        </p>

        <div className="relative mt-4 grid grid-cols-3 gap-2">
          <span className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-dashed border-petal/70 bg-canvas/70 px-2 py-2 text-[10px] font-bold text-plum/70">
            <Clock3 size={13} strokeWidth={1.9} aria-hidden="true" />
            7 segundos
          </span>
          <span className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-dashed border-petal/70 bg-canvas/70 px-2 py-2 text-[10px] font-bold text-plum/70">
            <MessageCircle size={13} strokeWidth={1.9} aria-hidden="true" />
            2 versiones
          </span>
          <span className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-dashed border-petal/70 bg-canvas/70 px-2 py-2 text-[10px] font-bold text-plum/70">
            <Sparkles size={13} strokeWidth={1.9} aria-hidden="true" />5
            veredictos
          </span>
        </div>
      </motion.header>

      {stage === 'intro' && (
        <motion.section
          aria-labelledby="analysis-intro-title"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.5, ease: 'easeOut' }}
          className="mt-6"
        >
          <CraftCard ornament="rose">
            <div className="flex items-start gap-3 pr-8">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-canvas text-berry">
                <MessageCircle size={20} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div>
                <p className="font-hand text-xl leading-none text-berry">
                  Confesión científica
                </p>
                <h2
                  id="analysis-intro-title"
                  className="mt-1 font-serif text-2xl leading-tight text-plum"
                >
                  Dos chats, cinco veredictos
                </h2>
              </div>
            </div>

            <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-plum">
              <p>
                José y Anahí (Joss) tienen un chat que funciona como archivo
                histórico: discusiones de broma, audios que empiezan con
                &quot;no es por nada&quot;, stickers sin contexto, risas,
                excusas creativas y una cantidad preocupante de{' '}
                <span className="font-semibold">{'<Media omitted>'}</span>.
              </p>
              <p>
                Este laboratorio va a revisar esos patrones y responder la única
                pregunta que importa: ¿quién gana el chat? Spoiler: la respuesta
                puede ofender a José.
              </p>
            </div>

            <ul className="mt-4 space-y-2">
              {[
                "Quién arranca el drama y quién dice 'no soy grosera' con más convicción.",
                'Quién manda más stickers, fotos y audios que nadie pidió.',
                'Quién cuida con preguntas del día a día... y quién lo niega después.',
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 rounded-2xl border border-dashed border-petal/60 bg-canvas/65 px-3 py-2.5 text-[12px] leading-relaxed font-semibold text-plum/75"
                >
                  <Check
                    size={14}
                    strokeWidth={2.5}
                    className="mt-0.5 shrink-0 text-berry"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-4 rounded-2xl border border-dashed border-berry/40 bg-canvas/80 p-4">
              <p className="font-hand text-2xl leading-none text-berry">
                Regla del laboratorio
              </p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-plum/70">
                Nada de capturas, nada de vergüenza y nada de tomarse el
                resultado demasiado en serio. Todo se analiza aquí mismo, sin
                salir de este dispositivo.
              </p>
            </div>

            <button
              type="button"
              onClick={startAnalysis}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-berry px-5 py-3.5 text-sm font-bold text-canvas shadow-[0_14px_30px_-16px_rgba(200,109,124,0.9)] transition-colors hover:bg-plum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
            >
              <ScanLine size={17} strokeWidth={2} aria-hidden="true" />
              Analizar personalidad basada en conversaciones
            </button>

            <div className="mt-3 flex items-center justify-center gap-4 text-[10px] font-bold text-plum/45">
              <span className="inline-flex items-center gap-1">
                <Clock3 size={12} strokeWidth={2} aria-hidden="true" />
                Análisis simulado
              </span>
              <span className="inline-flex items-center gap-1">
                <Lock size={12} strokeWidth={2} aria-hidden="true" />
                Privado y local
              </span>
            </div>
          </CraftCard>
        </motion.section>
      )}

      {stage === 'loading' && (
        <motion.section
          aria-labelledby="analysis-loading-title"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mt-6"
        >
          <CraftCard ornament="rose">
            <div className="flex items-start gap-3 pr-8">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-canvas text-berry">
                <Loader2
                  size={21}
                  strokeWidth={1.9}
                  className="animate-spin"
                  aria-hidden="true"
                />
              </span>
              <div>
                <p className="font-hand text-xl leading-none text-berry">
                  Laboratorio en marcha
                </p>
                <h2
                  id="analysis-loading-title"
                  className="mt-1 font-serif text-2xl leading-tight text-plum"
                >
                  Analizando el chat...
                </h2>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-dashed border-petal/70 bg-canvas/75 p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[10px] font-bold tracking-[0.14em] text-plum/50 uppercase">
                  Progreso del análisis
                </p>
                <p
                  className="font-serif text-xl leading-none text-berry"
                >
                  {progress}%
                </p>
              </div>

              <div
                role="progressbar"
                aria-label="Progreso del análisis de WhatsApp"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress}
                className="mt-2 h-3 overflow-hidden rounded-full bg-petal/20"
              >
                <motion.div
                  initial={false}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.12, ease: 'linear' }}
                  className="h-full rounded-full bg-berry"
                />
              </div>

              <div aria-live="polite" className="mt-4 min-h-16">
                <motion.p
                  key={messageIndex}
                  initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="text-[13px] leading-relaxed font-semibold text-plum/80"
                >
                  {WHATSAPP_LOADING_MESSAGES[messageIndex]}
                </motion.p>
              </div>

              <div
                aria-hidden="true"
                className="mt-2 flex items-center gap-1.5"
              >
                {WHATSAPP_LOADING_MESSAGES.map((_, index) => (
                  <span
                    key={index}
                    className={`h-1.5 flex-1 rounded-full transition-colors ${
                      index <= messageIndex ? 'bg-berry/70' : 'bg-petal/25'
                    }`}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              disabled
              aria-busy="true"
              className="mt-4 flex w-full cursor-wait items-center justify-center gap-2 rounded-full bg-berry/70 px-5 py-3.5 text-sm font-bold text-canvas"
            >
              <Loader2
                size={17}
                strokeWidth={2}
                className="animate-spin"
                aria-hidden="true"
              />
              Analizando conversaciones...
            </button>

            <p className="mt-3 text-center text-[11px] leading-relaxed font-semibold text-plum/50">
              No cierres esta pestaña: el veredicto está afinando los últimos
              stickers.
            </p>
          </CraftCard>
        </motion.section>
      )}

      {stage === 'results' && (
        <motion.section
          aria-labelledby="analysis-results-title"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mt-6"
        >
          <div className="relative overflow-hidden rounded-3xl border border-dashed border-petal bg-blush/75 p-5 text-center shadow-craft">
            <span
              aria-hidden="true"
              className="absolute -top-1.5 left-7 h-4 w-16 -rotate-6 rounded-[2px] border border-petal/25 bg-canvas/85"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2 rounded-[1.25rem] border border-dashed border-petal/50"
            />

            <div className="relative flex items-start justify-between gap-3 text-left">
              <div>
                <p className="font-hand text-2xl leading-none text-berry">
                  Veredicto final
                </p>
                <h2
                  id="analysis-results-title"
                  className="mt-1 font-serif text-3xl leading-tight text-plum"
                >
                  El veredicto del chat
                </h2>
              </div>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-canvas text-berry shadow-sm">
                <Trophy size={23} strokeWidth={1.7} aria-hidden="true" />
              </span>
            </div>

            <div className="relative mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-2xl border border-dashed border-petal/70 bg-canvas/75 px-3 py-4">
              <div>
                <p className="text-[10px] font-bold tracking-[0.16em] text-plum/55 uppercase">
                  José
                </p>
                <p className="mt-1 font-serif text-4xl leading-none text-plum">
                  {WHATSAPP_SCORE.jose}
                </p>
                <p className="mt-1 text-[10px] font-semibold text-plum/45">
                  puntos
                </p>
              </div>
              <span className="rounded-full border border-petal/60 bg-canvas px-2.5 py-1 font-hand text-lg text-berry">
                vs
              </span>
              <div>
                <p className="text-[10px] font-bold tracking-[0.16em] text-berry uppercase">
                  Joss
                </p>
                <p className="mt-1 font-serif text-4xl leading-none text-berry">
                  {WHATSAPP_SCORE.joss}
                </p>
                <p className="mt-1 text-[10px] font-semibold text-plum/45">
                  puntos
                </p>
              </div>
            </div>

            <p className="relative mt-3 text-[13px] leading-relaxed font-semibold text-plum/75">
              Joss se queda con el chat {WHATSAPP_SCORE.joss} a{' '}
              {WHATSAPP_SCORE.jose}. José ya anunció que apelará el resultado
              por &quot;falta de contexto emocional&quot;.
            </p>
          </div>

          <div className="mt-5 flex items-center gap-2">
            <span className="h-px flex-1 bg-petal/45" aria-hidden="true" />
            <p className="text-[10px] font-bold tracking-[0.16em] text-plum/45 uppercase">
              5 estadísticas definitivas
            </p>
            <span className="h-px flex-1 bg-petal/45" aria-hidden="true" />
          </div>

          <ol className="mt-4 space-y-4">
            {WHATSAPP_COMPARISON_STATS.map((stat, index) => {
              const Icon = STAT_ICONS[stat.id]
              const joseWins = stat.josePercent > stat.jossPercent
              const jossWins = stat.jossPercent > stat.josePercent

              return (
                <motion.li
                  key={stat.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: reduceMotion ? 0 : 0.06 * index,
                    duration: 0.4,
                    ease: 'easeOut',
                  }}
                >
                  <article className="relative overflow-hidden rounded-3xl border border-petal/60 bg-blush/55 p-4 shadow-craft">
                    <span
                      aria-hidden="true"
                      className="absolute -top-1.5 right-7 h-3.5 w-12 -rotate-3 rounded-[2px] border border-petal/25 bg-canvas/80"
                    />

                    <header className="flex items-start gap-3 pr-2">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-canvas text-berry">
                        <Icon
                          size={19}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[9px] font-bold tracking-[0.16em] text-berry uppercase">
                          Estadística {String(index + 1).padStart(2, '0')}
                        </p>
                        <h3 className="mt-0.5 font-serif text-lg leading-tight text-plum">
                          {stat.title}
                        </h3>
                      </div>
                    </header>

                    <p className="mt-2 text-[12px] leading-relaxed text-plum/65">
                      {stat.description}
                    </p>

                    <div className="mt-3 space-y-3 rounded-2xl border border-dashed border-petal/60 bg-canvas/65 p-3">
                      <ComparisonBar
                        name="José"
                        percent={stat.josePercent}
                        detail={stat.joseDetail}
                        isWinner={joseWins}
                      />
                      <ComparisonBar
                        name="Joss"
                        percent={stat.jossPercent}
                        detail={stat.jossDetail}
                        isWinner={jossWins}
                      />
                    </div>

                    <div className="mt-3 rounded-2xl bg-canvas/80 px-3 py-2.5">
                      <p className="text-[12px] leading-relaxed font-semibold text-plum/80">
                        {stat.verdict}
                      </p>
                    </div>
                  </article>
                </motion.li>
              )
            })}
          </ol>

          <div className="mt-5 rounded-2xl border border-dashed border-berry/40 bg-[#FFFDF9] p-4 text-center">
            <p className="font-hand text-2xl leading-snug text-berry">
              &quot;Hagan las paces, pero sigan discutiendo: el chat merece
              contenido.&quot;
            </p>
            <p className="mt-1 text-[10px] font-bold tracking-[0.14em] text-plum/40 uppercase">
              Con cariño y evidencia 100% subjetiva
            </p>
          </div>

          <div className="relative mt-5 overflow-hidden rounded-3xl border-2 border-berry/30 bg-[#FCE7EB] p-5 text-center shadow-craft">
            <span
              aria-hidden="true"
              className="absolute -top-1.5 left-7 h-4 w-14 -rotate-6 rounded-[2px] border border-berry/20 bg-canvas/85"
            />
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-canvas text-berry">
              <PartyPopper size={26} strokeWidth={1.75} aria-hidden="true" />
            </span>
            <p className="mt-3 font-hand text-2xl leading-none text-berry">
              Regalo 12 desbloqueado
            </p>
            <h2 className="mt-1 font-serif text-3xl leading-tight text-plum">
              La Casilla 12 ya está lista
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-plum/70">
              El análisis quedó guardado y la siguiente sorpresa ya se puede
              abrir. Puedes volver a correr el experimento cuando quieras, aunque
              el resultado probablemente no cambie.
            </p>

            <Link
              to="/calendario"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-berry px-6 py-3.5 text-sm font-bold text-canvas shadow-[0_14px_30px_-16px_rgba(200,109,124,0.9)] transition-colors hover:bg-plum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
            >
              <Unlock size={17} strokeWidth={2} aria-hidden="true" />
              Continuar al Regalo 12
              <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={startAnalysis}
              className="mx-auto mt-2.5 inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-[11px] font-bold text-plum/55 transition-colors hover:bg-canvas/70 hover:text-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
            >
              <RotateCcw size={13} strokeWidth={2} aria-hidden="true" />
              Volver a analizar
            </button>
          </div>
        </motion.section>
      )}

      <p className="mt-6 text-center font-hand text-xl leading-snug text-plum/55">
        {stage === 'results'
          ? 'Ningún chat salió herido en este análisis. Solo un poco de dignidad.'
          : 'Aviso: este análisis no tiene validez científica, pero sí mucho cariño.'}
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
