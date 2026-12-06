import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  TicketPlus,
} from 'lucide-react'
import { toPng } from 'html-to-image'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { VoucherTicket } from '../components/VoucherTicket'
import { useBirthdayStore } from '../store/useBirthdayStore'
import { useMenuSpotlight } from '../store/useMenuSpotlight'
import {
  createIceCreamCoupon,
  downloadDataUrl,
  getCouponFileName,
} from '../utils/coupons'
import { celebrate } from '../utils/confetti'

export function GiftFourPage() {
  const [coupon] = useState(createIceCreamCoupon)
  const ticketRef = useRef<HTMLDivElement>(null)
  const hasCelebrated = useRef(false)
  const [isSaving, setIsSaving] = useState(false)
  const [isDownloaded, setIsDownloaded] = useState(false)
  const [error, setError] = useState('')
  const openBox = useBirthdayStore((state) => state.openBox)
  const addCoupon = useBirthdayStore((state) => state.addCoupon)
  const unlockedCoupons = useBirthdayStore((state) => state.unlockedCoupons)
  const openSpotlight = useMenuSpotlight((state) => state.openSpotlight)
  const reduceMotion = useReducedMotion()

  const isSaved = unlockedCoupons.some(
    (stored) => stored.id === coupon.id || stored.boxNumber === coupon.boxNumber,
  )

  useEffect(() => {
    openBox(4)

    if (!hasCelebrated.current) {
      hasCelebrated.current = true
      celebrate({ particleCount: 90, spread: 85, startVelocity: 34 })
    }
  }, [openBox])

  const handleAddToCouponera = () => {
    if (!isSaved) {
      addCoupon({ ...coupon, unlockedAt: new Date().toISOString() })
    }

    openSpotlight()
  }

  const handleDownload = async () => {
    if (!ticketRef.current || isSaving) {
      return
    }

    setIsSaving(true)
    setError('')

    try {
      const dataUrl = await toPng(ticketRef.current, { pixelRatio: 2 })
      downloadDataUrl(dataUrl, getCouponFileName(coupon))
      setIsDownloaded(true)
    } catch {
      setError('No pudimos generar la imagen. Intenta de nuevo en un momento.')
    } finally {
      setIsSaving(false)
    }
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

      <p className="mt-4 font-hand text-2xl text-berry">
        Regalo #04 • Antojo oficial
      </p>
      <h1 className="mt-1 font-serif text-[2.35rem] leading-[1.05] text-plum sm:text-5xl">
        Un helado de 2 sabores
      </h1>
      <p className="mt-3 text-[15px] leading-relaxed text-plum/75">
        Emitido por Crepes &amp; Waffles, firmado por quien te quiere y pagado
        en su totalidad. Elige tus dos sabores favoritos y cobra este vale
        cuando el antojo lo dicte.
      </p>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="mt-5"
      >
        <VoucherTicket coupon={coupon} containerRef={ticketRef} />
      </motion.div>

      <div className="mt-6 space-y-3">
        <button
          type="button"
          onClick={handleAddToCouponera}
          aria-pressed={isSaved}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-berry px-6 py-3.5 text-sm font-bold text-canvas shadow-md shadow-berry/25 transition-colors hover:bg-plum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
        >
          {isSaved ? (
            <CheckCircle2 size={18} strokeWidth={1.9} aria-hidden="true" />
          ) : (
            <TicketPlus size={18} strokeWidth={1.75} aria-hidden="true" />
          )}
          {isSaved
            ? 'Guardado en tu cuponera'
            : 'Agregar a mi cuponera virtual'}
        </button>

        {isSaved && (
          <p className="text-center text-xs leading-relaxed text-plum/60">
            Toca de nuevo el botón si quieres volver a ver dónde vive tu
            cuponera.
          </p>
        )}

        <button
          type="button"
          onClick={handleDownload}
          disabled={isSaving}
          className="flex w-full items-center justify-center gap-2 rounded-full border border-berry bg-canvas/70 px-6 py-3.5 text-sm font-semibold text-berry transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry disabled:opacity-70"
        >
          <Download size={18} strokeWidth={1.75} aria-hidden="true" />
          {isSaving ? 'Generando imagen...' : 'Descargar imagen del cupón'}
        </button>

        {isSaved && (
          <Link
            to="/cupones"
            className="flex w-full items-center justify-center gap-2 rounded-full border border-dashed border-petal bg-blush/60 px-6 py-3 text-sm font-semibold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            Ir a mi cuponera virtual
            <ArrowRight size={17} strokeWidth={1.75} aria-hidden="true" />
          </Link>
        )}

        {isDownloaded && (
          <p
            role="status"
            className="text-center text-xs font-semibold text-berry"
          >
            Cupón descargado
          </p>
        )}

        {error && (
          <p role="alert" className="text-center text-xs font-semibold text-berry">
            {error}
          </p>
        )}
      </div>

      <Link
        to="/calendario"
        className="mt-5 flex w-full items-center justify-center rounded-full border border-petal bg-canvas/70 px-6 py-3.5 text-sm font-semibold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
      >
        Continuar al calendario (Casilla 5 desbloqueada)
      </Link>
    </div>
  )
}
