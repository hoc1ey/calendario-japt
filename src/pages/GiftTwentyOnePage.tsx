import { useEffect, useState } from 'react'
import {
  ArrowRight,
  CalendarHeart,
  CheckCircle2,
  MessageCircle,
  ShieldAlert,
  Sparkles,
  ThumbsUp,
  TicketCheck,
} from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { CelebrationTrigger } from '../components/CelebrationTrigger'
import { CraftCard } from '../components/CraftCard'
import { GiftPageHeader } from '../components/GiftPageHeader'
import { VoucherTicket } from '../components/VoucherTicket'
import {
  buildNoNegationWhatsAppUrl,
  createNoNegationCoupon,
  NO_NEGATION_CONDITIONS,
  NO_NEGATION_COUPON_ID,
  NO_NEGATION_COUPON_TITLE,
  NO_NEGATION_RULE,
  NO_NEGATION_VOUCHER_TITLE,
} from '../data/noNegation'
import { useBirthdayStore } from '../store/useBirthdayStore'

const GIFT_21_CELEBRATION_OPTIONS = {
  particleCount: 100,
  spread: 82,
  startVelocity: 34,
  origin: { x: 0.5, y: 0.32 },
}

const CONDITION_ICONS = [CalendarHeart, ThumbsUp, ShieldAlert]

export function GiftTwentyOnePage() {
  const [coupon] = useState(createNoNegationCoupon)
  const [plan, setPlan] = useState('')
  const [isCelebrating, setIsCelebrating] = useState(false)
  const markGiftOpened = useBirthdayStore((state) => state.markGiftOpened)
  const addCoupon = useBirthdayStore((state) => state.addCoupon)
  const redeemCoupon = useBirthdayStore((state) => state.redeemCoupon)
  const unlockedCoupons = useBirthdayStore((state) => state.unlockedCoupons)
  const redeemedCoupons = useBirthdayStore((state) => state.redeemedCoupons)
  const reduceMotion = useReducedMotion()

  const isSaved = unlockedCoupons.some(
    (stored) =>
      stored.id === NO_NEGATION_COUPON_ID || stored.boxNumber === 21,
  )
  const isRedeemed = redeemedCoupons.includes(NO_NEGATION_COUPON_ID)
  const whatsappUrl = buildNoNegationWhatsAppUrl(plan)

  useEffect(() => {
    markGiftOpened(21)
  }, [markGiftOpened])

  const saveCoupon = () => {
    if (isSaved) {
      return
    }

    addCoupon({ ...coupon, unlockedAt: new Date().toISOString() })
    setIsCelebrating(true)
  }

  const handleWhatsAppClick = () => {
    saveCoupon()
    redeemCoupon(NO_NEGATION_COUPON_ID)
  }

  return (
    <div className="px-5 pt-3 pb-12">
      <CelebrationTrigger
        active={isCelebrating}
        options={GIFT_21_CELEBRATION_OPTIONS}
      />

      <GiftPageHeader
        eyebrow="Regalo #21 • Cuponera Virtual"
        title={NO_NEGATION_COUPON_TITLE}
        description='Joss propone el plan que quiera y José tiene el compromiso de decir que sí, sin excusas ni rodeos. Una salida, comida, paseo, película, plan improvisado o idea loca: el "sí, vamos" ya está firmado.'
      />

      <motion.section
        aria-label="Cupón de No Negación"
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08, duration: 0.45, ease: 'easeOut' }}
        className="mt-6"
      >
        <div className="space-y-4">
          <VoucherTicket coupon={coupon} />
        </div>
      </motion.section>

      <motion.section
        aria-labelledby="gift-21-save-heading"
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.14, duration: 0.45, ease: 'easeOut' }}
        className="mt-6"
      >
        <h2 id="gift-21-save-heading" className="sr-only">
          Guardar el cupón en la Cuponera
        </h2>

        <div className="space-y-3">
          <motion.button
            type="button"
            onClick={saveCoupon}
            aria-pressed={isSaved}
            disabled={isSaved}
            whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-berry px-6 py-3.5 text-sm font-bold text-canvas shadow-md shadow-berry/25 transition-colors hover:bg-plum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry disabled:cursor-default disabled:bg-berry/80"
          >
            {isSaved ? (
              <CheckCircle2 size={18} strokeWidth={1.9} aria-hidden="true" />
            ) : (
              <TicketCheck size={18} strokeWidth={1.75} aria-hidden="true" />
            )}
            {isSaved
              ? 'Cupón guardado en la Cuponera'
              : 'Guardar cupón en la Cuponera'}
          </motion.button>

        </div>
      </motion.section>

      <div className="mt-6 space-y-3">

        {isSaved && (
          <Link
            to="/cupones"
            className="flex items-center justify-center gap-2 rounded-full border border-dashed border-petal bg-blush/60 px-6 py-3 text-sm font-semibold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            Ir a mi cuponera virtual
          </Link>
        )}
      </div>


      <Link
        to="/calendario"
        className=" mt-5 flex w-full items-center justify-center gap-2 rounded-full border border-petal bg-canvas/70 px-6 py-3.5 text-center text-sm font-semibold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
      >
        Continuar al calendario
        <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
      </Link>
    </div>
  )
}
