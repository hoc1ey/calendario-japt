import type { PassItem } from '../store/useBirthdayStore'

export const MASTER_PASS_ID = 'pase-maestro-fuera-de-personaje'

export const MASTER_PASS_TITLE =
  'Pase Maestro "Fuera de Personaje"'

export const MASTER_PASS_SUBTITLE =
  'Salvoconducto Oficial de Sinceridad y Buenas Vibras • Válido 24/7 para ambos'

export const MASTER_PASS_STATUS = 'Uso Ilimitado'

export const MASTER_PASS_SMALL_PRINT =
  'Aplica de forma recíproca. No tiene límite de usos, no pierde validez después de una pelea de bromita y queda estrictamente prohibido hacerse el loco cuando el otro lo active.'

export type MasterPassClauseId = 'vibra-rara' | 'suero-verdad'

export type MasterPassClause = {
  id: MasterPassClauseId
  numeral: string
  title: string
  description: string
  whatsappAction: string
}

export const MASTER_PASS_CLAUSES: readonly MasterPassClause[] = [
  {
    id: 'vibra-rara',
    numeral: 'I',
    title: 'Protocolo "Vibra Rara / Falsa Alarma"',
    description:
      'Si en algún momento cualquiera de los dos siente un ambiente tenso, una vibra rara o cree que el otro está enojado (cuando tal vez solo está cansado, estresado o pensando en mil cosas), este pase detiene el juego al instante. Permite hablar claro, decir qué nos pasa o desactivar cualquier malentendido sin orgullo ni rodeos.',
    whatsappAction: 'Protocolo "Vibra Rara / Falsa Alarma"',
  },
  {
    id: 'suero-verdad',
    numeral: 'II',
    title: 'Suero de la Verdad (Cero Mentiras)',
    description:
      'Cuando alguno quiera hacer una pregunta importante y necesite una respuesta real, puede invocar este cupón. Quien recibe la pregunta tiene prohibido mentir, evadir el tema o responder "nada, todo bien" por compromiso: obligación absoluta de responder con total sinceridad.',
    whatsappAction: 'Suero de la Verdad (Cero Mentiras)',
  },
] as const

export const DEFAULT_MASTER_PASS_CLAUSE: MasterPassClauseId = 'vibra-rara'

export function getMasterPassClause(clauseId: MasterPassClauseId) {
  return (
    MASTER_PASS_CLAUSES.find((clause) => clause.id === clauseId) ??
    MASTER_PASS_CLAUSES[0]
  )
}

export function buildMasterPassWhatsAppMessage(
  clauseId: MasterPassClauseId = DEFAULT_MASTER_PASS_CLAUSE,
) {
  const clause = getMasterPassClause(clauseId)

  if (clause.id === 'suero-verdad') {
    return `Activo el Pase Maestro "Fuera de Personaje" de nuestro calendario. Cláusula: Suero de la Verdad (Cero Mentiras). Tengo una pregunta importante y necesito tu respuesta más sincera, sin evasivas ni "nada, todo bien" por compromiso.`
  }

  return `Activo el Pase Maestro "Fuera de Personaje" de nuestro calendario. Cláusula: Protocolo "Vibra Rara / Falsa Alarma". Necesito que hablemos claro un momento, sin orgullo ni rodeos. Queda prohibido hacerse el loco cuando el otro lo active.`
}

export function buildMasterPassWhatsAppUrl(
  clauseId: MasterPassClauseId = DEFAULT_MASTER_PASS_CLAUSE,
) {
  return `https://wa.me/?text=${encodeURIComponent(
    buildMasterPassWhatsAppMessage(clauseId),
  )}`
}

export function createMasterPass(): PassItem {
  return {
    id: MASTER_PASS_ID,
    boxNumber: 10,
    title: MASTER_PASS_TITLE,
    subtitle: MASTER_PASS_SUBTITLE,
    place: 'Fuera de Personaje',
    description:
      'Pase permanente para bajar el ruido, hablar claro y decir la verdad cuando de verdad importa. Válido 24/7 para ambos, sin límite de usos y sin fecha de caducidad.',
    imageUrl: '',
    unlockedAt: new Date().toISOString(),
    code: 'SIN-10',
    isPermanent: true,
    unlimited: true,
  }
}
