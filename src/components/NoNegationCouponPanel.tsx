import { useState } from 'react'
import {
  CalendarHeart,
  CheckCircle2,
  MessageCircle,
  ShieldAlert,
  ThumbsUp,
} from 'lucide-react'
import { buildNoNegationWhatsAppUrl } from '../data/noNegation'
import { useBirthdayStore, type CouponItem } from '../store/useBirthdayStore'

const CONDITION_ICONS = [CalendarHeart, ThumbsUp, ShieldAlert]

type NoNegationCouponPanelProps = {
  coupon: CouponItem
  isRedeemed: boolean
}

export function NoNegationCouponPanel({
  coupon,
  isRedeemed,
}: NoNegationCouponPanelProps) {
  const [plan, setPlan] = useState('')
  const redeemCoupon = useBirthdayStore((state) => state.redeemCoupon)
  const conditions = coupon.conditions ?? []
  const whatsappUrl = buildNoNegationWhatsAppUrl(plan)

  return (
    <section
      aria-labelledby="no-negation-conditions-title"
      className="mt-4 rounded-2xl border border-dashed border-petal/70 bg-blush/50 p-4"
    >
      <h3
        id="no-negation-conditions-title"
        className="font-serif text-xl leading-tight text-plum"
      >
        Las reglas del sí
      </h3>

      <ul className="mt-3 space-y-2.5">
        {conditions.map((condition, index) => {
          const Icon = CONDITION_ICONS[index] ?? CalendarHeart

          return (
            <li key={condition.title} className="flex items-start gap-2.5">
              <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-canvas text-berry">
                <Icon size={14} strokeWidth={1.9} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[12px] leading-snug font-bold text-plum">
                  {condition.title}
                </span>
                <span className="mt-0.5 block text-[11px] leading-relaxed text-plum/70">
                  {condition.description}
                </span>
              </span>
            </li>
          )
        })}
      </ul>

      <label
        htmlFor="no-negation-plan"
        className="mt-4 block text-[11px] font-bold tracking-[0.12em] text-berry uppercase"
      >
        Tu plan (opcional)
      </label>
      <textarea
        id="no-negation-plan"
        value={plan}
        onChange={(event) => setPlan(event.target.value)}
        rows={2}
        maxLength={240}
        placeholder="Ej. ir por arepas, caminar sin rumbo o improvisar algo el sábado."
        className="mt-1.5 w-full resize-none rounded-2xl border border-petal/60 bg-canvas/85 px-3.5 py-2.5 text-sm leading-relaxed text-plum placeholder:text-plum/40 focus:border-berry focus:outline-none focus-visible:ring-2 focus-visible:ring-berry/30"
      />
      <div className="mt-1 flex items-start justify-between gap-3 text-[10px] leading-relaxed text-plum/55">
        <span>
          Si lo dejas vacío, el mensaje igual avisa que tu cupón está activo.
        </span>
        <span className="shrink-0" aria-hidden="true">
          {plan.length}/240
        </span>
      </div>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => redeemCoupon(coupon.id)}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-berry px-5 py-3 text-sm font-bold text-canvas shadow-md shadow-berry/25 transition-colors hover:bg-plum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
      >
        <MessageCircle size={17} strokeWidth={1.9} aria-hidden="true" />
        Canjear o enviar plan por WhatsApp
      </a>

      {isRedeemed ? (
        <p
          role="status"
          className="mt-2.5 flex items-center justify-center gap-1.5 text-center text-[11px] font-semibold leading-relaxed text-berry"
        >
          <CheckCircle2 size={13} strokeWidth={2} aria-hidden="true" />
          Canjeado: tu plan ya quedó registrado.
        </p>
      ) : (
        <button
          type="button"
          onClick={() => redeemCoupon(coupon.id)}
          className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-full border border-dashed border-petal bg-canvas/60 px-5 py-2.5 text-xs font-semibold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
        >
          <CheckCircle2 size={14} strokeWidth={2} aria-hidden="true" />
          Marcar como canjeado
        </button>
      )}
    </section>
  )
}
