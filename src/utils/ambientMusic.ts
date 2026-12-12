import { getVoicemailFallbackAudioUrl } from './voicemailAudio'

const GIFT_22_AMBIENT_SEED = 'gift-22-carta-sin-bromitas'
const GIFT_22_AMBIENT_DURATION_SECONDS = 28

/**
 * La música ambiental de la carta se sintetiza con el mismo generador de
 * melodías suaves del buzón de voz. Así la Casilla 22 no depende de un .mp3
 * externo y el botón de ambiente funciona desde el primer render.
 */
export function getGift22AmbientAudioUrl(): string {
  return getVoicemailFallbackAudioUrl(
    GIFT_22_AMBIENT_SEED,
    GIFT_22_AMBIENT_DURATION_SECONDS,
  )
}
