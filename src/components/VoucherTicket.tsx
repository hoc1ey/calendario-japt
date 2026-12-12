import { useState, type Ref } from 'react'
import {
  CalendarHeart,
  Film,
  Gift,
  IceCreamBowl,
  IceCreamCone,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'
import type { CouponItem } from '../store/useBirthdayStore'
import { resolveCouponImageUrl } from '../utils/coupons'

type VoucherTicketProps = {
  coupon: CouponItem
  containerRef?: Ref<HTMLDivElement>
  className?: string
}

const TICKET_ICONS: Record<number, LucideIcon> = {
  4: IceCreamCone,
  14: Film,
  21: CalendarHeart,
}

function Bow() {
  return (
    <svg
      viewBox="0 0 80 64"
      aria-hidden="true"
      className="pointer-events-none absolute -top-1 -left-1 z-0 h-16 w-20 text-berry"
    >
      <path
        d="M38 26c-4-8-13-11-19-6-5 5-2 12 6 14 5 1 10-1 13-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M42 26c4-8 13-11 19-6 5 5 2 12-6 14-5 1-10-1-13-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M40 29c-1 5-1 9 1 13 2-4 2-8-1-13Z"
        fill="#FAF5F6"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M38 39c-4 4-7 8-7 13M42 39c4 4 7 8 7 13"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <circle
        cx="40"
        cy="27"
        r="2.6"
        fill="#EED6D8"
        stroke="currentColor"
        strokeWidth="1.3"
      />
    </svg>
  )
}

function SparkleCluster() {
  return (
    <svg
      viewBox="0 0 64 44"
      aria-hidden="true"
      className="pointer-events-none absolute top-3 right-3 z-0 h-11 w-16 text-berry"
    >
      <path
        d="m22 4 2 5.6 5.6 2-5.6 2-2 5.6-2-5.6-5.6-2 5.6-2Z"
        fill="currentColor"
        opacity="0.75"
      />
      <path
        d="m45 14 1.4 3.9 3.9 1.4-3.9 1.4-1.4 3.9-1.4-3.9-3.9-1.4 3.9-1.4Z"
        fill="currentColor"
        opacity="0.5"
      />
      <path
        d="m12 24 1 2.8 2.8 1-2.8 1-1 2.8-1-2.8-2.8-1 2.8-1Z"
        fill="currentColor"
        opacity="0.4"
      />
    </svg>
  )
}

function TicketBarcode() {
  return (
    <svg
      viewBox="0 0 96 18"
      aria-hidden="true"
      className="h-4 w-24 text-berry/55"
    >
      <path
        d="M2 2v14M6 2v14M11 2v14M15 2v10M20 2v14M26 2v8M30 2v14M36 2v14M41 2v10M46 2v14M52 2v8M56 2v14M62 2v14M67 2v10M72 2v14M78 2v8M82 2v14M88 2v14M93 2v10"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function VoucherTicket({
  coupon,
  containerRef,
  className = '',
}: VoucherTicketProps) {
  const imageUrl = resolveCouponImageUrl(coupon)
  // Guardamos la URL que cargó/falló (no un booleano) para que el estado siga
  // siendo válido si el mismo ticket cambia de cupón sin desmontarse.
  const [loadedImageUrl, setLoadedImageUrl] = useState<string | null>(null)
  const [failedImageUrl, setFailedImageUrl] = useState<string | null>(null)
  const isIceCream = coupon.boxNumber === 4
  const isNoNegation = coupon.boxNumber === 21
  const StampIcon = TICKET_ICONS[coupon.boxNumber] ?? Gift
  const PlaceholderIcon = isNoNegation ? CalendarHeart : IceCreamBowl
  const imageLoaded = loadedImageUrl === imageUrl
  const imageFailed = failedImageUrl === imageUrl
  const showPlaceholder = !imageUrl || imageFailed || !imageLoaded

  return (
    <div
      ref={containerRef}
      className={`relative mx-auto w-full max-w-[360px] overflow-hidden rounded-3xl border-2 border-dashed border-berry/60 bg-gradient-to-br from-canvas via-blush/70 to-blush text-plum shadow-lg shadow-petal/25 ${className}`}
    >
      <div className="relative px-5 pt-6 pb-5">
        <Bow />
        <SparkleCluster />

        <div className="relative z-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-berry/30 bg-canvas/80 px-3 py-1 text-[9px] font-bold tracking-[0.16em] text-berry uppercase">
            <StampIcon size={12} strokeWidth={1.9} aria-hidden="true" />
            Vale oficial
            <span aria-hidden="true">•</span>
            Regalo #{String(coupon.boxNumber).padStart(2, '0')}
          </span>

          <h2 className="mt-3 font-serif text-2xl leading-tight font-bold text-plum">
            {coupon.title}
          </h2>

          <span className="mt-2 inline-flex max-w-full rounded-full bg-petal/25 px-3 py-1 text-[12px] font-semibold text-berry">
            {coupon.subtitle}
          </span>

          <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-petal/40 bg-white/80 p-1.5 shadow-sm">
            <div className="relative h-full w-full overflow-hidden rounded-xl bg-canvas">
              {showPlaceholder && (
                <div className="absolute inset-0 grid place-items-center rounded-xl border border-dashed border-petal bg-canvas px-4 text-center">
                  <div>
                    <span className="flex items-center justify-center gap-1.5 text-berry">
                      <PlaceholderIcon
                        size={26}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <Sparkles
                        size={14}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </span>
                    <p className="mt-1.5 text-[11px] font-semibold leading-snug text-plum/60">
                      {isIceCream
                        ? 'Espacio para foto de tus 2 sabores favoritos'
                        : isNoNegation
                          ? 'Aquí va la foto del plan que tú elijas'
                          : 'Espacio para la imagen de tu cupón'}
                    </p>
                  </div>
                </div>
              )}

              {imageUrl && !imageFailed && (
                <img
                  src={imageUrl}
                  alt={
                    isIceCream
                      ? 'Helado Crepes & Waffles'
                      : `${coupon.title} de ${coupon.place}`
                  }
                  onLoad={() => setLoadedImageUrl(imageUrl)}
                  onError={() => setFailedImageUrl(imageUrl)}
                  className={`h-full w-full rounded-xl object-cover transition-opacity duration-300 ${
                    imageLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              )}
            </div>
          </div>

          <p className="mt-4 text-[13px] leading-relaxed text-plum/85">
            {coupon.description}
          </p>

          {coupon.handwrittenNote && (
            <p className="mt-2 font-hand text-lg leading-snug text-berry">
              {coupon.handwrittenNote}
            </p>
          )}

          {isIceCream && (
            <p className="mt-2 font-hand text-lg leading-snug text-berry">
              Porque un heladito siempre mejora el día.
            </p>
          )}
        </div>
      </div>

      <div className="relative border-t-2 border-dashed border-berry/50 bg-canvas/35 px-5 py-4">
        <span
          aria-hidden="true"
          className="absolute -top-3 -left-3 h-6 w-6 rounded-full bg-canvas"
        />
        <span
          aria-hidden="true"
          className="absolute -top-3 -right-3 h-6 w-6 rounded-full bg-canvas"
        />

        <div className="flex items-center justify-between gap-3">
          <p className="min-w-0 text-[10px] leading-tight font-bold tracking-[0.13em] text-plum/75 uppercase">
            CUPÓN #{coupon.code} <span aria-hidden="true">•</span> 100% PAGADO
          </p>
          <TicketBarcode />
        </div>

        <p className="mt-2 text-[11px] leading-relaxed text-plum/60">
          Presentar captura por WhatsApp para su canje
        </p>
      </div>
    </div>
  )
}
