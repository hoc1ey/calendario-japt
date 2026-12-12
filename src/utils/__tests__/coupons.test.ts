import { describe, expect, it } from 'vitest'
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

  it('mantiene vacío un cupón sin imagen', () => {
    expect(
      resolveCouponImageUrl({
        id: 'cupon-no-negacion',
        boxNumber: 21,
        imageUrl: '',
      }),
    ).toBe('')
  })
})
