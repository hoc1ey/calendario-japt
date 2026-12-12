import { useEffect, useRef, useState } from 'react'
import {
  CheckCircle2,
  Download,
  Eye,
  Info,
  Send,
  Ticket,
  X,
} from 'lucide-react'
import { toPng } from 'html-to-image'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Link, Navigate } from 'react-router-dom'
import { NoNegationCouponPanel } from '../components/NoNegationCouponPanel'
import { VoucherTicket } from '../components/VoucherTicket'
import { NO_NEGATION_COUPON_ID } from '../data/noNegation'
import { useBirthdayStore, type CouponItem } from '../store/useBirthdayStore'
import {
  downloadDataUrl,
  getCouponFileName,
  shareCouponImage,
} from '../utils/coupons'

function CouponPreviewCard({
  coupon,
  onOpen,
  onDownload,
  onShare,
  isBusy,
  wasDownloaded,
  isRedeemed,
  onRegisterRef,
}: {
  coupon: CouponItem
  onOpen: (coupon: CouponItem) => void
  onDownload: (coupon: CouponItem) => void
  onShare: (coupon: CouponItem) => void
  isBusy: boolean
  wasDownloaded: boolean
  isRedeemed: boolean
  onRegisterRef: (couponId: string, node: HTMLDivElement | null) => void
}) {
  return (
    <article
      aria-labelledby={`coupon-${coupon.id}-title`}
      className="relative overflow-hidden rounded-3xl border-2 border-dashed border-berry/50 bg-gradient-to-br from-canvas via-blush/60 to-blush p-4 shadow-lg shadow-petal/20"
    >
      <span
        aria-hidden="true"
        className="absolute -top-1 left-6 h-3.5 w-12 -rotate-6 rounded-[2px] border border-petal/25 bg-canvas/80"
      />

      <div className="flex items-start gap-3 pt-1">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-petal/40 bg-canvas text-berry">
          <Ticket size={20} strokeWidth={1.75} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <p className="min-w-0 text-[9px] font-bold tracking-[0.16em] text-berry uppercase">
              {coupon.place} <span aria-hidden="true">•</span> Cupón oficial
            </p>
            <span
              className={`shrink-0 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase ${
                isRedeemed
                  ? 'bg-berry text-canvas'
                  : 'border border-berry/40 bg-canvas text-berry'
              }`}
            >
              {isRedeemed ? 'Canjeado' : 'Disponible'}
            </span>
          </div>
          <h2
            id={`coupon-${coupon.id}-title`}
            className="mt-1 font-serif text-2xl leading-tight text-plum"
          >
            {coupon.title}
          </h2>
          <span className="mt-1.5 inline-flex max-w-full rounded-full bg-petal/25 px-2.5 py-0.5 text-[11px] font-semibold text-berry">
            {coupon.subtitle}
          </span>
        </div>
      </div>

      <p className="mt-3 text-[12px] leading-relaxed text-plum/75">
        {coupon.description}
      </p>

      {coupon.handwrittenNote && (
        <p className="mt-2 font-hand text-lg leading-snug text-berry">
          {coupon.handwrittenNote}
        </p>
      )}

      <div className="relative mt-4 border-t-2 border-dashed border-berry/40 pt-3">
        <span
          aria-hidden="true"
          className="absolute -top-2.5 -left-[26px] h-5 w-5 rounded-full bg-canvas"
        />
        <span
          aria-hidden="true"
          className="absolute -top-2.5 -right-[26px] h-5 w-5 rounded-full bg-canvas"
        />

        <div className="flex items-center justify-between gap-2">
          <p className="min-w-0 text-[9px] leading-tight font-bold tracking-[0.12em] text-plum/70 uppercase">
            CUPÓN #{coupon.code} <span aria-hidden="true">•</span> 100% PAGADO
          </p>
          <span className="shrink-0 rounded-full bg-berry px-2 py-0.5 text-[9px] font-bold text-canvas uppercase">
            100% pagado
          </span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => onOpen(coupon)}
            aria-label={`Abrir cupón ${coupon.title}`}
            className="flex flex-col items-center justify-center gap-1 rounded-2xl border border-petal/60 bg-canvas/70 px-2 py-2.5 text-[10px] font-bold text-plum transition-colors hover:border-berry hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            <Eye size={16} strokeWidth={1.75} aria-hidden="true" />
            Abrir
          </button>
          <button
            type="button"
            onClick={() => onDownload(coupon)}
            disabled={isBusy}
            aria-label={`Descargar cupón ${coupon.title}`}
            className="flex flex-col items-center justify-center gap-1 rounded-2xl border border-petal/60 bg-canvas/70 px-2 py-2.5 text-[10px] font-bold text-plum transition-colors hover:border-berry hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry disabled:opacity-60"
          >
            <Download size={16} strokeWidth={1.75} aria-hidden="true" />
            Descargar
          </button>
          <button
            type="button"
            onClick={() => onShare(coupon)}
            disabled={isBusy}
            aria-label={`Enviar cupón ${coupon.title} por WhatsApp`}
            className="flex flex-col items-center justify-center gap-1 rounded-2xl border border-petal/60 bg-canvas/70 px-2 py-2.5 text-[10px] font-bold text-plum transition-colors hover:border-berry hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry disabled:opacity-60"
          >
            <Send size={16} strokeWidth={1.75} aria-hidden="true" />
            Enviar
          </button>
        </div>

        {wasDownloaded && (
          <p
            role="status"
            className="mt-2.5 flex items-center justify-center gap-1 text-center text-[11px] font-semibold text-berry"
          >
            <CheckCircle2 size={13} strokeWidth={2} aria-hidden="true" />
            Cupón descargado
          </p>
        )}
      </div>

      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: '-9999px',
          width: 360,
        }}
      >
        <VoucherTicket
          coupon={coupon}
          containerRef={(node) => onRegisterRef(coupon.id, node)}
        />
      </div>
    </article>
  )
}

export function CuponesPage() {
  const couponsUnlocked = useBirthdayStore((state) => state.couponsUnlocked)
  const unlockedCoupons = useBirthdayStore((state) => state.unlockedCoupons)
  const redeemedCoupons = useBirthdayStore((state) => state.redeemedCoupons)
  const [activeCouponId, setActiveCouponId] = useState<string | null>(null)
  const [downloadedId, setDownloadedId] = useState<string | null>(null)
  const [busyId, setBusyId] = useState<string | null>(null)
  const [error, setError] = useState('')
  const ticketRefs = useRef<Record<string, HTMLDivElement | null>>({})
  const reduceMotion = useReducedMotion()

  const activeCoupon =
    unlockedCoupons.find((coupon) => coupon.id === activeCouponId) ?? null
  const activeCouponIsRedeemed = activeCoupon
    ? redeemedCoupons.includes(activeCoupon.id)
    : false
  const regularCoupons = unlockedCoupons

  useEffect(() => {
    if (!downloadedId) {
      return
    }

    const timeout = window.setTimeout(() => setDownloadedId(null), 3200)
    return () => window.clearTimeout(timeout)
  }, [downloadedId])

  useEffect(() => {
    if (!activeCouponId) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveCouponId(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [activeCouponId])

  if (!couponsUnlocked && unlockedCoupons.length === 0) {
    return <Navigate to="/calendario" replace />
  }

  const registerTicketRef = (
    couponId: string,
    node: HTMLDivElement | null,
  ) => {
    ticketRefs.current[couponId] = node
  }

  const handleDownload = async (coupon: CouponItem) => {
    const node = ticketRefs.current[coupon.id]

    if (!node || busyId) {
      return
    }

    setBusyId(coupon.id)
    setError('')

    try {
      const dataUrl = await toPng(node, { pixelRatio: 2 })
      downloadDataUrl(dataUrl, getCouponFileName(coupon))
      setDownloadedId(coupon.id)
    } catch {
      setError('No pudimos generar la imagen. Intenta de nuevo en un momento.')
    } finally {
      setBusyId(null)
    }
  }

  const handleShare = async (coupon: CouponItem) => {
    const node = ticketRefs.current[coupon.id]

    if (!node || busyId) {
      return
    }

    setBusyId(coupon.id)
    setError('')

    try {
      const dataUrl = await toPng(node, { pixelRatio: 2 })
      const result = await shareCouponImage(dataUrl, coupon)

      if (result === 'fallback') {
        setDownloadedId(coupon.id)
      }
    } catch {
      setError(
        'No pudimos preparar el cupón para enviarlo. Intenta de nuevo en un momento.',
      )
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="px-5 pt-2 pb-12">
      <p className="text-[11px] font-bold tracking-[0.2em] text-berry uppercase">
        Colección de Beneficios <span aria-hidden="true">•</span> VIP
      </p>
      <h1 className="mt-1 font-serif text-4xl leading-tight text-plum">
        Mi Cuponera Virtual
      </h1>
      <p className="mt-3 text-[15px] leading-relaxed text-plum/75">
        Aquí se guardan todos los antojos y salidas que vayas desbloqueando en
        tu calendario.
      </p>

      {unlockedCoupons.length === 0 ? (
        <div className="mt-6 rounded-3xl border-2 border-dashed border-petal bg-blush/60 p-6 text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-canvas text-berry">
            <Ticket size={22} strokeWidth={1.75} aria-hidden="true" />
          </span>
          <p className="mt-3 font-hand text-xl text-plum/75">
            Tu cuponera está esperando su primer antojo.
          </p>
          <p className="mt-1 text-[13px] leading-relaxed text-plum/60">
            Abre la Casilla 4 y guarda tu cupón de helado para verlo aquí.
          </p>
          <Link
            to="/calendario"
            className="mt-4 inline-flex items-center justify-center rounded-full bg-petal px-5 py-2.5 text-sm font-bold text-canvas transition-colors hover:bg-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            Volver al calendario
          </Link>
        </div>
      ) : (
        <>
          {regularCoupons.length > 0 ? (
            <ul aria-label="Cupones guardados" className="mt-6 space-y-5">
              {regularCoupons.map((coupon) => (
                <li key={coupon.id}>
                  <CouponPreviewCard
                    coupon={coupon}
                    onOpen={(value) => setActiveCouponId(value.id)}
                    onDownload={handleDownload}
                    onShare={handleShare}
                    isBusy={busyId === coupon.id}
                    wasDownloaded={downloadedId === coupon.id}
                    isRedeemed={redeemedCoupons.includes(coupon.id)}
                    onRegisterRef={registerTicketRef}
                  />
                </li>
              ))}
            </ul>
          ) : null}
        </>
      )}

      {error && (
        <p role="alert" className="mt-4 text-center text-xs font-semibold text-berry">
          {error}
        </p>
      )}

      <section
        aria-labelledby="coupon-terms-title"
        className="mt-8 rounded-2xl border border-dashed border-petal bg-blush/60 p-4"
      >
        <h2
          id="coupon-terms-title"
          className="flex items-center gap-2 text-sm font-bold text-plum"
        >
          <Info size={16} strokeWidth={1.75} aria-hidden="true" className="text-berry" />
          Términos y condiciones de uso
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-plum/90">
          Para utilizar y hacer válido cualquiera de tus cupones, debes
          descargar la imagen del cupón correspondiente y enviarla por WhatsApp
          como constancia para coordinar el canje.
        </p>
        <p className="mt-2 text-xs leading-relaxed text-plum/90">
          Cada cupón es personal, intransferible y no tiene fecha de caducidad
          (válido cuando tú lo decidas).
        </p>
      </section>

      <p className="mt-6 text-center font-hand text-lg text-plum/55">
        Los cupones se cobran con cariño, no con intereses.
      </p>

      <AnimatePresence>
        {activeCoupon && (
          <motion.div
            key="coupon-detail-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveCouponId(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-plum/45 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="coupon-detail-title"
              onClick={(event) => event.stopPropagation()}
              initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 16, scale: 0.97 }
              }
              transition={{ duration: 0.26, ease: 'easeOut' }}
              className="relative my-auto w-full max-w-sm rounded-3xl bg-canvas p-4 shadow-craft"
            >
              <button
                type="button"
                onClick={() => setActiveCouponId(null)}
                aria-label="Cerrar detalle del cupón"
                className="absolute top-4 right-4 z-20 grid h-9 w-9 place-items-center rounded-full border border-petal/40 bg-canvas text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
              >
                <X size={18} strokeWidth={1.75} aria-hidden="true" />
              </button>

              <p className="pr-10 text-[10px] font-bold tracking-[0.18em] text-berry uppercase">
                Cupón guardado
              </p>
              <h2
                id="coupon-detail-title"
                className="mt-1 pr-8 font-serif text-2xl leading-tight text-plum"
              >
                Tu cupón, listo para presumir
              </h2>

              <div className="mt-2 flex items-center gap-2">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase ${
                    activeCouponIsRedeemed
                      ? 'bg-berry text-canvas'
                      : 'border border-berry/40 bg-canvas text-berry'
                  }`}
                >
                  {activeCouponIsRedeemed ? 'Canjeado' : 'Disponible'}
                </span>
                <span className="text-[11px] leading-relaxed text-plum/60">
                  {activeCouponIsRedeemed
                    ? 'Ya lo usaste; queda guardado como recuerdo.'
                    : 'Todavía puedes activarlo cuando quieras.'}
                </span>
              </div>

              <div className="mt-4">
                <VoucherTicket coupon={activeCoupon} />
              </div>

              {activeCoupon.id === NO_NEGATION_COUPON_ID && (
                <NoNegationCouponPanel
                  coupon={activeCoupon}
                  isRedeemed={activeCouponIsRedeemed}
                />
              )}

              <button
                type="button"
                onClick={() => setActiveCouponId(null)}
                className="mt-4 flex w-full items-center justify-center rounded-full border border-petal bg-canvas/70 px-6 py-3 text-sm font-semibold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
              >
                Cerrar detalle
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
