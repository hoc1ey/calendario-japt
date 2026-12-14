import type { CouponItem } from '../store/useBirthdayStore'

export const NO_NEGATION_COUPON_ID = 'cupon-no-negacion'
export const NO_NEGATION_IMAGE_URL = `${import.meta.env.BASE_URL}assets/gift_twentyone.jpg`
export const NO_NEGATION_COUPON_CODE = 'NN-21'
export const NO_NEGATION_COUPON_TITLE = 'Cupón de No Negación'
export const NO_NEGATION_VOUCHER_TITLE = 'Vale Oficial de "Sí, Vamos"'
export const NO_NEGATION_COUPON_SUBTITLE =
  'Ella propone el plan, yo digo que sí'

export const NO_NEGATION_RULE = 'Ella propone el plan y yo digo que sí.'

export const NO_NEGATION_NOTE =
  "Sin 'ahorita no', sin 'me da pereza' ni 'ya veremos'. Si tú lo propones, el sí sale automático."

export type NoNegationCondition = {
  id: 'protagonista' | 'compromiso' | 'limites'
  title: string
  description: string
}

export const NO_NEGATION_CONDITIONS: readonly NoNegationCondition[] = [
  {
    id: 'protagonista',
    title: 'Protagonista: Joss',
    description:
      'Joss propone el plan: una salida, comida, paseo, película, plan improvisado o idea loca que tenga en mente.',
  },
  {
    id: 'compromiso',
    title: 'Compromiso de José',
    description:
      'Decir que sí sin negaciones automáticas, sin excusas rebuscadas y con buena actitud.',
  },
  {
    id: 'limites',
    title: 'Límites sanos y de sentido común',
    description:
      'Aplica para planes razonables, seguros y dentro de lo posible. Si requiere logística o fecha específica, se coordina con ganas, no con "no se puede" por pereza.',
  },
] as const

export function buildNoNegationWhatsAppMessage(plan = '') {
  const normalizedPlan = plan.trim()

  if (normalizedPlan) {
    return `Activo mi Cupón de No Negación de nuestro calendario. Mi plan es: "${normalizedPlan}". La regla es clara: yo propongo el plan y tú dices que sí, sin excusas ni rodeos. Te espero con el "Sí, vamos" listo.`
  }

  return 'Activo mi Cupón de No Negación de nuestro calendario. Hoy yo propongo el plan y tú dices que sí, sin excusas ni rodeos. El "Sí, vamos" ya está comprometido: solo falta que elijamos la fecha.'
}

export function buildNoNegationWhatsAppUrl(plan = '') {
  return `https://wa.me/?text=${encodeURIComponent(
    buildNoNegationWhatsAppMessage(plan),
  )}`
}

export function createNoNegationCoupon(): CouponItem {
  return {
    id: NO_NEGATION_COUPON_ID,
    boxNumber: 21,
    title: NO_NEGATION_COUPON_TITLE,
    subtitle: NO_NEGATION_COUPON_SUBTITLE,
    place: 'Cuponera Virtual',
    description:
      'Vale por un "Sí, vamos" inmediato para el plan que Joss elija. José se compromete a decir que sí sin negaciones automáticas, sin excusas rebuscadas y con buena actitud.',
    imageUrl: NO_NEGATION_IMAGE_URL,
    unlockedAt: new Date().toISOString(),
    code: NO_NEGATION_COUPON_CODE,
    conditions: NO_NEGATION_CONDITIONS.map((condition) => ({
      title: condition.title,
      description: condition.description,
    })),
    handwrittenNote: NO_NEGATION_NOTE,
  }
}
