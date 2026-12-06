import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  FileText,
  FolderOpen,
  Lock,
  ShieldAlert,
  UserCheck,
} from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { CelebrationTrigger } from '../components/CelebrationTrigger'
import { CraftCard } from '../components/CraftCard'
import {
  CONFIDENTIAL_EVIDENCE,
  SUSPECT_PROFILE,
} from '../data/confidentialFile'
import { useBirthdayStore } from '../store/useBirthdayStore'

const DOSSIER_CELEBRATION_OPTIONS = {
  particleCount: 120,
  spread: 85,
  startVelocity: 36,
  origin: { x: 0.5, y: 0.36 },
}

function PaperClipSvg() {
  return (
    <svg
      viewBox="0 0 36 52"
      aria-hidden="true"
      className="pointer-events-none absolute -top-4 left-1/2 z-20 h-10 w-7 -translate-x-1/2 text-plum/55 drop-shadow-sm"
    >
      <path
        d="M12 16v21a6 6 0 0 0 12 0V12a9 9 0 0 0-18 0v26a12 12 0 0 0 24 0V18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function GiftSeventeenPage() {
  const markGiftOpened = useBirthdayStore((state) => state.markGiftOpened)
  const completeConfidentialFile = useBirthdayStore(
    (state) => state.completeConfidentialFile,
  )
  const reduceMotion = useReducedMotion()

  const [isFolderOpen, setIsFolderOpen] = useState(false)
  const [hasCelebrated, setHasCelebrated] = useState(false)
  const [activeTabIndex, setActiveTabIndex] = useState(0)
  const [imageFailed, setImageFailed] = useState(false)

  useEffect(() => {
    markGiftOpened(17)
  }, [markGiftOpened])

  const activeEvidence = CONFIDENTIAL_EVIDENCE[activeTabIndex]

  const handleOpenFolder = () => {
    completeConfidentialFile()
    setIsFolderOpen(true)
    if (!hasCelebrated) {
      setHasCelebrated(true)
    }
  }

  const handleCloseFolder = () => {
    setIsFolderOpen(false)
  }

  return (
    <div className="relative px-5 pt-3 pb-12">
      <CelebrationTrigger
        active={hasCelebrated}
        options={DOSSIER_CELEBRATION_OPTIONS}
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
            <FileText size={13} strokeWidth={1.9} aria-hidden="true" />
            Casilla 17 • Archivo Clasificado
          </p>
          <span className="rounded-full bg-canvas/80 px-3 py-1 text-[11px] font-bold text-plum/75">
            {isFolderOpen ? 'Desclasificado' : 'Sellado'}
          </span>
        </div>

        <h1 className="relative mt-3 font-serif text-[2.2rem] leading-[1.06] text-plum sm:text-4xl">
          Documento Restringido
        </h1>
      </motion.header>

      <div className="mt-6 [perspective:1200px]">
        <AnimatePresence mode="wait">
          {!isFolderOpen ? (
            <motion.div
              key="closed-folder"
              initial={reduceMotion ? false : { opacity: 0, rotateY: -8 }}
              animate={{ opacity: 1, rotateY: 0 }}
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, rotateY: 22, scale: 0.96 }
              }
              transition={{ duration: 0.28, ease: 'easeOut' }}
            >
              <button
                type="button"
                onClick={handleOpenFolder}
                aria-label="Abrir expediente confidencial"
                className="group relative block w-full rounded-3xl border-2 border-petal bg-gradient-to-br from-[#F9ECEE] via-[#EED6D8] to-[#E6C3C7] p-6 pt-8 text-center shadow-[0_22px_44px_-24px_rgba(74,37,44,0.55)] transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
              >
                {/* Pestaña superior del fólder */}
                <span
                  aria-hidden="true"
                  className="absolute -top-3.5 left-6 rounded-t-xl border-2 border-b-0 border-petal bg-[#F5E2E5] px-4 py-1 text-[10px] font-bold tracking-[0.16em] text-berry uppercase"
                >
                  Archivo #17
                </span>

                {/* Esquinas reforzadas */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 left-3 h-5 w-5 rounded-tl-xl border-t-2 border-l-2 border-berry/50"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 right-3 h-5 w-5 rounded-tr-xl border-t-2 border-r-2 border-berry/50"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 rounded-bl-xl border-b-2 border-l-2 border-berry/50"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 bottom-3 h-5 w-5 rounded-br-xl border-r-2 border-b-2 border-berry/50"
                />

                {/* Cordón cruzado */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 top-1/2 h-px -translate-y-1/2 border-t-2 border-dashed border-berry/40"
                />

                <div className="relative z-10 rounded-2xl border border-dashed border-berry/45 bg-canvas/85 px-4 py-6 shadow-inner">
                  <p className="font-mono text-[11px] font-bold tracking-[0.22em] text-berry uppercase">
                    {SUSPECT_PROFILE.caseCode}
                  </p>

                  <p className="mt-3 font-mono text-lg font-extrabold tracking-[0.14em] text-plum uppercase">
                    EXPEDIENTE CONFIDENCIAL
                  </p>
                  <p className="mt-1 font-serif text-xl font-semibold tracking-wide text-berry uppercase">
                    SOLO PARA JOSSELYN
                  </p>

                  {/* Sello de lacre */}
                  <div className="mx-auto mt-6 flex h-20 w-20 items-center justify-center rounded-full border-4 border-blush bg-berry text-canvas shadow-[0_10px_24px_-8px_rgba(200,109,124,0.95)] transition-transform duration-300 group-hover:scale-105">
                    <div className="flex flex-col items-center leading-none">
                      <span className="font-serif text-2xl font-bold">J</span>
                      <Lock
                        size={13}
                        strokeWidth={2.2}
                        className="mt-0.5 opacity-90"
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <p className="mt-5 font-hand text-xl text-plum/80">
                    Toca el sello para desclasificar el expediente
                  </p>
                </div>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="open-dossier"
              initial={reduceMotion ? false : { opacity: 0, rotateY: -14, scale: 0.97 }}
              animate={{ opacity: 1, rotateY: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="space-y-5"
            >
              {/* Ficha de identificación superior */}
              <CraftCard ornament="cat">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-canvas px-3 py-1 text-[10px] font-bold tracking-[0.15em] text-berry uppercase">
                    <FolderOpen size={13} aria-hidden="true" />
                    Informe Pericial de Chat
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md border border-berry/50 bg-canvas/80 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-berry uppercase">
                    <BadgeCheck size={12} aria-hidden="true" />
                    VERIFICADO
                  </span>
                </div>

                <div className="mt-5 flex flex-col items-center gap-5 sm:flex-row sm:items-start">
                  <div className="relative shrink-0 text-center">
                    <PaperClipSvg />
                    <div className="relative overflow-hidden rounded-2xl border-4 border-white bg-canvas shadow-md">
                      {!imageFailed ? (
                        <img
                          src="../assets/gift_seventeen.jpg"
                          alt="Sospechosa Josselyn"
                          onError={() => setImageFailed(true)}
                          className="aspect-square w-36 object-cover sm:w-44"
                        />
                      ) : (
                        <div className="flex aspect-square w-36 flex-col items-center justify-center bg-blush/60 p-3 text-center sm:w-44">
                          <UserCheck
                            size={28}
                            className="text-berry"
                            aria-hidden="true"
                          />
                          <p className="mt-2 font-hand text-lg leading-tight text-plum">
                            Foto de archivo clasificada
                          </p>
                        </div>
                      )}
                    </div>
                    <p className="mt-2 font-hand text-xl text-berry">
                      {SUSPECT_PROFILE.subjectLabel}
                    </p>
                  </div>

                  <dl className="w-full space-y-2.5 text-left text-[13px] leading-relaxed">
                    <div className="rounded-2xl bg-canvas/75 p-3">
                      <dt className="text-[10px] font-bold tracking-[0.14em] text-berry uppercase">
                        Alias conocidos
                      </dt>
                      <dd className="mt-0.5 font-semibold text-plum">
                        {SUSPECT_PROFILE.aliases}
                      </dd>
                    </div>
                    <div className="rounded-2xl bg-canvas/75 p-3">
                      <dt className="text-[10px] font-bold tracking-[0.14em] text-berry uppercase">
                        Nivel de peligrosidad
                      </dt>
                      <dd className="mt-0.5 font-semibold text-plum">
                        {SUSPECT_PROFILE.dangerLevel}
                      </dd>
                    </div>
                    <div className="rounded-2xl bg-canvas/75 p-3">
                      <dt className="text-[10px] font-bold tracking-[0.14em] text-berry uppercase">
                        Estado del caso
                      </dt>
                      <dd className="mt-0.5 font-semibold text-plum">
                        {SUSPECT_PROFILE.caseStatus}
                      </dd>
                    </div>
                  </dl>
                </div>
              </CraftCard>

              {/* Separadores de Evidencia + Tarjeta Activa */}
              <CraftCard ornament="rose">
                <div
                  role="tablist"
                  aria-label="Fichas de evidencia del expediente"
                  className="flex flex-wrap gap-1.5"
                >
                  {CONFIDENTIAL_EVIDENCE.map((item, index) => {
                    const isSelected = index === activeTabIndex
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveTabIndex(index)}
                        className={`rounded-t-xl rounded-b-md border px-3 py-1.5 text-[11px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry ${
                          isSelected
                            ? 'border-berry bg-berry text-canvas'
                            : 'border-petal/70 bg-canvas/75 text-plum/75 hover:bg-canvas hover:text-berry'
                        }`}
                      >
                        {item.tabLabel}
                      </button>
                    )
                  })}
                </div>

                <div
                  role="tabpanel"
                  className="mt-4 rounded-2xl border border-dashed border-petal bg-canvas/90 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-[0.14em] text-berry uppercase">
                      <ShieldAlert size={13} aria-hidden="true" />
                      {activeEvidence.tabLabel}
                    </span>
                    <span className="rounded border border-berry/50 bg-blush/50 px-2 py-0.5 font-mono text-[10px] font-bold text-berry">
                      {activeEvidence.reportStamp}
                    </span>
                  </div>

                  <h2 className="mt-2 font-serif text-xl leading-snug text-plum">
                    {activeEvidence.title}
                  </h2>

                  <div className="mt-3 rounded-xl bg-blush/55 p-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-serif text-2xl font-bold text-berry">
                        {activeEvidence.absurdMetric}
                      </span>
                      <span className="text-[11px] font-bold text-plum/60">
                        Medidor pericial
                      </span>
                    </div>
                    <div
                      aria-hidden="true"
                      className="mt-2 h-2 overflow-hidden rounded-full bg-canvas"
                    >
                      <div
                        className="h-full rounded-full bg-berry transition-all duration-300"
                        style={{ width: `${activeEvidence.meterPercent}%` }}
                      />
                    </div>
                    <p className="mt-2 text-xs font-semibold text-plum/80">
                      {activeEvidence.metricLabel}
                    </p>
                  </div>

                  <p className="mt-3 text-[13px] leading-relaxed text-plum/80">
                    {activeEvidence.evidenceText}
                  </p>
                </div>

                {/* Índice resumido de las 5 estadísticas absurdas */}
                <div className="mt-5 space-y-2">
                  <p className="text-[11px] font-bold tracking-[0.14em] text-berry uppercase">
                    Resumen de las 5 estadísticas del expediente
                  </p>
                  <ul className="space-y-1.5">
                    {CONFIDENTIAL_EVIDENCE.map((item, index) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => setActiveTabIndex(index)}
                          className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs transition-colors ${
                            index === activeTabIndex
                              ? 'bg-canvas font-bold text-berry shadow-sm'
                              : 'bg-canvas/55 text-plum/80 hover:bg-canvas/85'
                          }`}
                        >
                          <span className="min-w-0 flex-1 truncate">
                            {item.title}
                          </span>
                          <span className="shrink-0 font-mono font-bold text-berry">
                            {item.absurdMetric}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-5 text-center font-hand text-2xl leading-snug text-berry">
                  Firmado: Departamento de Archivos de Josesito
                </p>

                <div className="mt-5 flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={handleCloseFolder}
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-dashed border-petal bg-canvas/80 px-5 py-2.5 text-xs font-bold text-plum/80 transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
                  >
                    <Lock size={14} aria-hidden="true" />
                    Cerrar carpeta
                  </button>

                  <Link
                    to="/calendario"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-petal px-5 py-3.5 text-sm font-bold text-canvas shadow-[0_14px_30px_-16px_rgba(200,109,124,0.9)] transition-colors hover:bg-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
                  >
                    Continuar al Regalo 18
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
