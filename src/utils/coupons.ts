import type { CouponItem } from '../store/useBirthdayStore'
import {
  NO_NEGATION_COUPON_ID,
  NO_NEGATION_IMAGE_URL,
} from '../data/noNegation'

// BASE_URL mantiene la ruta correcta aunque la app se despliegue en un
// subdirectorio (por ejemplo, GitHub Pages). Las rutas relativas "../assets"
// fallaban en /cupones porque se resolvían contra la raíz del dominio.
const ASSETS_BASE_URL = `${import.meta.env.BASE_URL}assets/`

export const ICE_CREAM_IMAGE_URL: string | undefined = `${ASSETS_BASE_URL}gift_four.jpg`

export const ICE_CREAM_COUPON_ID = 'helado-crepes'

export const CINEMA_IMAGE_URL: string | undefined = `${ASSETS_BASE_URL}gift_fourteen.jpeg`

export const CINEMA_COUPON_ID = 'cine-especial'

const CANONICAL_COUPON_IMAGES: Record<string, string> = {
  [ICE_CREAM_COUPON_ID]: ICE_CREAM_IMAGE_URL,
  [CINEMA_COUPON_ID]: CINEMA_IMAGE_URL,
  [NO_NEGATION_COUPON_ID]: NO_NEGATION_IMAGE_URL,
}

const CANONICAL_COUPON_IMAGES_BY_BOX: Record<number, string> = {
  4: ICE_CREAM_IMAGE_URL,
  14: CINEMA_IMAGE_URL,
  21: NO_NEGATION_IMAGE_URL,
}

type CouponImageSource = {
  id?: string
  boxNumber?: number
  imageUrl?: string
}

function normalizeLegacyAssetUrl(imageUrl: string) {
  const normalized = imageUrl.trim().replace(/^\.\.?\//, '')

  if (normalized.startsWith('assets/')) {
    return `${import.meta.env.BASE_URL}${normalized}`
  }

  return imageUrl.trim()
}

/**
 * Devuelve la imagen vigente del cupón. Los cupones guardados en versiones
 * anteriores conservaban rutas ya renombradas (por ejemplo, gift_fourteen.jpg),
 * así que el id y la casilla mandan sobre la URL persistida.
 */
export function resolveCouponImageUrl(coupon: CouponImageSource) {
  const canonicalFromId = coupon.id
    ? CANONICAL_COUPON_IMAGES[coupon.id]
    : undefined

  if (canonicalFromId) {
    return canonicalFromId
  }

  const canonicalFromBox =
    typeof coupon.boxNumber === 'number'
      ? CANONICAL_COUPON_IMAGES_BY_BOX[coupon.boxNumber]
      : undefined

  if (canonicalFromBox) {
    return canonicalFromBox
  }

  return coupon.imageUrl ? normalizeLegacyAssetUrl(coupon.imageUrl) : ''
}

export function createIceCreamCoupon(): CouponItem {
  return {
    id: ICE_CREAM_COUPON_ID,
    boxNumber: 4,
    title: 'Helado de 2 Sabores',
    subtitle: 'En Crepes & Waffles',
    place: 'Crepes & Waffles',
    description:
      'Válido por un delicioso helado artesanal de 2 sabores a tu elección (en cono o vasito), acompañado de buena compañía y charla sin prisa.',
    imageUrl: ICE_CREAM_IMAGE_URL ?? '',
    unlockedAt: new Date().toISOString(),
    code: 'CW-04',
  }
}

export function createCinemaCoupon(): CouponItem {
  return {
    id: CINEMA_COUPON_ID,
    boxNumber: 14,
    title: 'Noche de Cine y Combo',
    subtitle: 'Película a tu elección + palomitas',
    place: 'Tu cine favorito',
    description:
      'Válido por dos entradas al cine para la película que tú elijas, con combo de palomitas y snacks incluidos para disfrutar sin prisa.',
    imageUrl: CINEMA_IMAGE_URL ?? '',
    unlockedAt: new Date().toISOString(),
    code: 'CN-14',
  }
}

export function getCouponFileName(coupon: CouponItem) {
  return `cupon-${coupon.id}.png`
}

export function buildCouponShareText(coupon: CouponItem) {
  return `Aquí va mi cupón "${coupon.title}" de ${coupon.place} (código ${coupon.code}). Adjunto la imagen como constancia para coordinar el canje.`
}

export function downloadDataUrl(dataUrl: string, fileName: string) {
  const link = document.createElement('a')
  link.href = dataUrl
  link.download = fileName
  link.click()
}

export async function shareCouponImage(
  dataUrl: string,
  coupon: CouponItem,
): Promise<'shared' | 'fallback'> {
  const fileName = getCouponFileName(coupon)
  const shareText = buildCouponShareText(coupon)

  if (
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function' &&
    typeof navigator.canShare === 'function'
  ) {
    try {
      const blob = await (await fetch(dataUrl)).blob()
      const file = new File([blob], fileName, { type: 'image/png' })

      if (navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: coupon.title,
          text: shareText,
        })
        return 'shared'
      }
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        return 'shared'
      }
    }
  }

  downloadDataUrl(dataUrl, fileName)
  window.open(
    `https://wa.me/?text=${encodeURIComponent(shareText)}`,
    '_blank',
    'noopener,noreferrer',
  )

  return 'fallback'
}
