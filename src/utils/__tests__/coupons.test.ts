import { describe, expect, it } from 'vitest'
import {
  NO_NEGATION_COUPON_ID,
  NO_NEGATION_IMAGE_URL,
} from '../../data/noNegation'
import {
  CINEMA_IMAGE_URL,
  ICE_CREAM_IMAGE_URL,
  resolveCouponImageUrl,
} from '../coupons'

describe('resolveCouponImageUrl', () => {
  it('usa la imagen vigente del helado aunque la URL guardada sea antigua', () => {
    expect(
      resolveCouponImageUrl({
        id: 'helado-crepes',
        boxNumber: 4,
        imageUrl: '../assets/helado-viejo.jpg',
      }),
    ).toBe(ICE_CREAM_IMAGE_URL)
  })

  it('usa la imagen vigente del cine aunque la URL guardada apunte al .jpg antiguo', () => {
    expect(
      resolveCouponImageUrl({
        id: 'cine-especial',
        boxNumber: 14,
        imageUrl: '../assets/gift_fourteen.jpg',
      }),
    ).toBe(CINEMA_IMAGE_URL)
  })

  it('convierte rutas heredadas de assets en rutas absolutas', () => {
    expect(
      resolveCouponImageUrl({
        id: 'otro-cupon',
        boxNumber: 99,
        imageUrl: '../assets/otro-cupon.jpg',
      }),
    ).toBe(`${import.meta.env.BASE_URL}assets/otro-cupon.jpg`)
  })

  it('usa la imagen vigente del cupón de No Negación aunque se guardara sin imagen', () => {
    expect(
      resolveCouponImageUrl({
        id: NO_NEGATION_COUPON_ID,
        boxNumber: 21,
        imageUrl: '',
      }),
    ).toBe(NO_NEGATION_IMAGE_URL)
  })

  it('corrige la ruta antigua de la imagen del cupón de No Negación', () => {
    expect(
      resolveCouponImageUrl({
        id: NO_NEGATION_COUPON_ID,
        boxNumber: 21,
        imageUrl: '../assets/gift_twentyone.jpg',
      }),
    ).toBe(NO_NEGATION_IMAGE_URL)
  })

  it('mantiene vacío un cupón sin imagen', () => {
    expect(
      resolveCouponImageUrl({
        id: 'otro-cupon',
        boxNumber: 99,
        imageUrl: '',
      }),
    ).toBe('')
  })
})
