import { useEffect, useState } from 'react'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { CelebrationTrigger } from '../components/CelebrationTrigger'
import { CraftCard } from '../components/CraftCard'
import { GiftPageHeader } from '../components/GiftPageHeader'
import { MasterPassCard } from '../components/MasterPassCard'
import {
  buildMasterPassWhatsAppUrl,
  createMasterPass,
  DEFAULT_MASTER_PASS_CLAUSE,
  MASTER_PASS_CLAUSES,
  MASTER_PASS_ID,
  type MasterPassClauseId,
} from '../data/masterPass'
import { useBirthdayStore } from '../store/useBirthdayStore'
import { useMenuSpotlight } from '../store/useMenuSpotlight'

const GIFT_10_CELEBRATION_OPTIONS = {
  particleCount: 100,
  spread: 82,
  startVelocity: 34,
  origin: { x: 0.5, y: 0.32 },
}

export function GiftMasterPassPage() {
  const markGiftVisited = useBirthdayStore((state) => state.markGiftVisited)
  const addPass = useBirthdayStore((state) => state.addPass)
  const passes = useBirthdayStore((state) => state.passes)
  const openPassSpotlight = useMenuSpotlight(
    (state) => state.openPassSpotlight,
  )
  const reduceMotion = useReducedMotion()
  const [selectedClauseId, setSelectedClauseId] =
    useState<MasterPassClauseId>(DEFAULT_MASTER_PASS_CLAUSE)
  const [isCelebrating, setIsCelebrating] = useState(false)
  const isSaved = passes.some((pass) => pass.id === MASTER_PASS_ID)

  useEffect(() => {
    markGiftVisited(10)
  }, [markGiftVisited])

  const handleAddToPasses = () => {
    if (isSaved) {
      return
    }

    addPass(createMasterPass())
    setIsCelebrating(true)
    openPassSpotlight()
  }

  const whatsappUrl = buildMasterPassWhatsAppUrl(selectedClauseId)

  return (
    <div className="px-5 pt-3 pb-12">
      <CelebrationTrigger
        active={isCelebrating}
        options={GIFT_10_CELEBRATION_OPTIONS}
      />

      <GiftPageHeader
        eyebrow="Regalo #10 • Pase Permanente"
        title="Pase Vitalicio de Sinceridad y Cero Malentendidos"
        description="Este pase está pensado para el teléfono y para esos momentos reales donde, más allá del juego o las bromas, importa hablar claro, cuidar el vínculo y estar bien de verdad."
      />

      <motion.section
        aria-label="Credencial del Pase Maestro"
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08, duration: 0.45, ease: 'easeOut' }}
        className="mt-6"
      >
        <MasterPassCard />
      </motion.section>

      <motion.button
        type="button"
        onClick={handleAddToPasses}
        aria-pressed={isSaved}
        disabled={isSaved}
        whileTap={reduceMotion ? undefined : { scale: 0.98 }}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-berry px-5 py-3.5 text-sm font-bold text-canvas shadow-md shadow-berry/25 transition-colors hover:bg-plum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry disabled:cursor-default disabled:bg-berry/80"
      >
        {isSaved ? 'Pase guardado en la lista de pases' : 'Agregar a lista de pases'}
      </motion.button>

      {isSaved && (
        <Link
          to="/pases"
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-dashed border-petal bg-blush/60 px-6 py-3 text-sm font-semibold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
        >
          Ver mi lista de pases
          <ArrowRight size={17} strokeWidth={1.75} aria-hidden="true" />
        </Link>
      )}

      <Link
        to="/calendario"
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-petal bg-canvas/70 px-6 py-3.5 text-center text-sm font-semibold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
      >
        Continuar al calendario
        <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
      </Link>
    </div>
  )
}
