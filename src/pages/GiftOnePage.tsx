import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Download } from 'lucide-react'
import { toPng } from 'html-to-image'
import { Link } from 'react-router-dom'
import { MembershipCard } from '../components/MembershipCard'
import { useBirthdayStore } from '../store/useBirthdayStore'
import { celebrate } from '../utils/confetti'

export function GiftOnePage() {
  const cardRef = useRef<HTMLDivElement>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState('')
  const openBox = useBirthdayStore((state) => state.openBox)
  const hasCelebrated = useRef(false)

  useEffect(() => {
    const wasOpened = useBirthdayStore.getState().openedBoxes.includes(1)
    openBox(1)

    if (!wasOpened && !hasCelebrated.current) {
      hasCelebrated.current = true
      celebrate({ particleCount: 55, spread: 75, startVelocity: 28 })
    }
  }, [openBox])

  const handleDownload = async () => {
    if (!cardRef.current || isSaving) {
      return
    }

    setIsSaving(true)
    setError('')

    try {
      const dataUrl = await toPng(cardRef.current, { pixelRatio: 2 })
      const link = document.createElement('a')
      link.href = dataUrl
      link.download = 'membresia-vip-daily-chat.png'
      link.click()
    } catch {
      setError('No pudimos generar la imagen. Intenta de nuevo en un momento.')
    } finally {
      setIsSaving(false)
    }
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
        Tu primera casilla era la más importante: la credencial que certifica
        tu rango dentro del club más exclusivo del Daily Chat (Chat diario, para mi que no soy tan pro y no estoy cursando el nivel Avanzado de inglés).
      </p>

      <div className="mt-5">
        <MembershipCard containerRef={cardRef} />
      </div>

      <div className="mt-6 space-y-3">
        <button
          type="button"
          onClick={handleDownload}
          disabled={isSaving}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-petal px-6 py-3.5 text-sm font-bold text-canvas shadow-[0_14px_30px_-16px_rgba(200,109,124,0.9)] transition-colors hover:bg-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry disabled:opacity-70"
        >
          <Download size={18} strokeWidth={1.75} aria-hidden="true" />
          Guardar mi credencial VIP
        </button>


        <Link
          to="/calendario"
          className=" mt-5 flex w-full items-center justify-center gap-2 rounded-full border border-petal bg-canvas/70 px-6 py-3.5 text-center text-sm font-semibold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
        >
          Continuar al calendario
          <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
        </Link>

        {error && (
          <p role="alert" className="text-center text-xs font-semibold text-berry">
            {error}
          </p>
        )}
      </div>
    </div>
  )
}
