import { useEffect, useRef } from 'react'
import { ArrowRight, CheckCircle2, Crown } from 'lucide-react'
import { Link } from 'react-router-dom'
import { MembershipCard } from '../components/MembershipCard'
import { useBirthdayStore } from '../store/useBirthdayStore'
import { useMenuSpotlight } from '../store/useMenuSpotlight'
import { celebrate } from '../utils/confetti'

export function GiftOnePage() {
  const openBox = useBirthdayStore((state) => state.openBox)
  const hasSavedVipCard = useBirthdayStore((state) => state.hasSavedVipCard)
  const saveVipCard = useBirthdayStore((state) => state.saveVipCard)
  const openVipSpotlight = useMenuSpotlight((state) => state.openVipSpotlight)
  const hasCelebrated = useRef(false)

  useEffect(() => {
    const wasOpened = useBirthdayStore.getState().openedBoxes.includes(1)
    openBox(1)

    if (!wasOpened && !hasCelebrated.current) {
      hasCelebrated.current = true
      celebrate({ particleCount: 55, spread: 75, startVelocity: 28 })
    }
  }, [openBox])

  const handleSaveVipCard = () => {
    if (hasSavedVipCard) {
      return
    }

    saveVipCard()
    openVipSpotlight()
  }

  return (
    <div className="px-5 pt-3 pb-12">
      <p className="mt-4 font-hand text-2xl text-berry">
        Regalo #01 • Membresía VIP
      </p>
      <h1 className="mt-1 font-serif text-[2.35rem] leading-[1.05] text-plum sm:text-5xl">
        Tu credencial VIP
      </h1>
      <p className="mt-1 text-[15px] leading-relaxed text-plum/75">
        Quiero empezar esta serie de regalos con algo importante: la credencial que certifica
        tu rango dentro del club más exclusivo del Daily Chat (Chat diario, para mi, que no soy tan pro y no estoy cursando el nivel Avanzado de inglés).
      </p>

      <div className="mt-5">
        <MembershipCard />
      </div>

      <div className="mt-6 space-y-3">
        <button
          type="button"
          onClick={handleSaveVipCard}
          disabled={hasSavedVipCard}
          aria-pressed={hasSavedVipCard}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-berry px-6 py-3.5 text-sm font-bold text-canvas shadow-[0_14px_30px_-16px_rgba(200,109,124,0.9)] transition-colors hover:bg-plum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry disabled:cursor-default disabled:bg-berry/80"
        >
          {hasSavedVipCard ? (
            <CheckCircle2 size={18} strokeWidth={1.9} aria-hidden="true" />
          ) : (
            <Crown size={18} strokeWidth={1.75} aria-hidden="true" />
          )}
          {hasSavedVipCard
            ? 'Credencial VIP guardada'
            : 'Guardar mi credencial VIP'}
        </button>

        <Link
          to="/calendario"
          className=" mt-5 flex w-full items-center justify-center gap-2 rounded-full border border-petal bg-canvas/70 px-6 py-3.5 text-center text-sm font-semibold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
        >
          Continuar al calendario
          <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}
