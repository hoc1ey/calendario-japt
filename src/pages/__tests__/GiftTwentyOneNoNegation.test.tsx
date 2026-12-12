import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../../App'
import {
  NO_NEGATION_COUPON_CODE,
  NO_NEGATION_COUPON_ID,
  NO_NEGATION_COUPON_TITLE,
  NO_NEGATION_NOTE,
  NO_NEGATION_RULE,
  NO_NEGATION_VOUCHER_TITLE,
} from '../../data/noNegation'
import { useBirthdayStore } from '../../store/useBirthdayStore'
import { celebrate } from '../../utils/confetti'

vi.mock('html-to-image', () => ({
  toPng: vi.fn().mockResolvedValue('data:image/png;base64,fake-png'),
}))

vi.mock('../../utils/confetti', () => ({
  celebrate: vi.fn(),
  BIRTHDAY_CONFETTI_COLORS: ['#D49A9E', '#EED6D8', '#C86D7C', '#FAF5F6'],
}))

function renderRoute(route: string) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  )
}

function readPersistedState() {
  return JSON.parse(
    localStorage.getItem('anahi-birthday-progress-v1') ?? '{}',
  ) as {
    state?: {
      openedBoxes?: number[]
      unlockedUpTo?: number
      couponsUnlocked?: boolean
      unlockedCoupons?: Array<{
        id?: string
        boxNumber?: number
        title?: string
        code?: string
      }>
      redeemedCoupons?: string[]
    }
  }
}

describe('Regalo 21 — Cupón de No Negación', () => {
  beforeEach(() => {
    localStorage.clear()
    useBirthdayStore.getState().resetProgress()
    useBirthdayStore.setState({
      openedBoxes: Array.from({ length: 20 }, (_, index) => index + 1),
      unlockedUpTo: 21,
      couponsUnlocked: true,
      unlockedCoupons: [],
      redeemedCoupons: [],
    })
    vi.mocked(celebrate).mockClear()
  })

  it('muestra el cupón, la regla central, las condiciones y la nota manuscrita', () => {
    renderRoute('/regalo/21')

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: new RegExp(NO_NEGATION_COUPON_TITLE, 'i'),
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByText(/regalo #21.*cuponera virtual/i),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: NO_NEGATION_VOUCHER_TITLE,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: NO_NEGATION_COUPON_TITLE,
      }),
    ).toBeInTheDocument()
    expect(screen.getByText(/vale oficial/i)).toBeInTheDocument()

    expect(screen.getByText(NO_NEGATION_RULE)).toBeInTheDocument()
    expect(screen.getByText(NO_NEGATION_NOTE)).toBeInTheDocument()
    expect(screen.getByText(/protagonista: joss/i)).toBeInTheDocument()
    expect(screen.getByText(/compromiso de josé/i)).toBeInTheDocument()
    expect(
      screen.getByText(/límites sanos y de sentido común/i),
    ).toBeInTheDocument()
    expect(screen.getByText(new RegExp(NO_NEGATION_COUPON_CODE))).toBeInTheDocument()

    const backLinks = screen.getAllByRole('link', {
      name: /volver al calendario/i,
    })

    expect(backLinks.length).toBeGreaterThan(0)
    expect(backLinks[0]).toHaveAttribute('href', '/calendario')
  })

  it('marca la casilla 21 al entrar y desbloquea la 22 solo al guardar el cupón', async () => {
    const user = userEvent.setup()
    renderRoute('/regalo/21')

    let state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(21)
    expect(state.unlockedUpTo).toBe(21)
    expect(state.unlockedCoupons).toHaveLength(0)

    let persisted = readPersistedState()
    expect(persisted.state?.openedBoxes).toContain(21)
    expect(persisted.state?.unlockedUpTo).toBe(21)

    await user.click(
      screen.getByRole('button', {
        name: /guardar cupón en la cuponera/i,
      }),
    )

    state = useBirthdayStore.getState()
    expect(state.unlockedUpTo).toBe(22)
    expect(state.unlockedCoupons).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: NO_NEGATION_COUPON_ID,
          boxNumber: 21,
          title: NO_NEGATION_COUPON_TITLE,
          code: NO_NEGATION_COUPON_CODE,
        }),
      ]),
    )
    expect(celebrate).toHaveBeenCalledTimes(1)

    expect(
      screen.getByRole('button', {
        name: /cupón guardado en la cuponera/i,
      }),
    ).toHaveAttribute('aria-pressed', 'true')
    expect(
      screen.getByText(/guardado\. la casilla 22 quedó desbloqueada/i),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('link', { name: /ver mi cuponera virtual/i }),
    ).toHaveAttribute('href', '/cupones')

    persisted = readPersistedState()
    expect(persisted.state?.openedBoxes).toContain(21)
    expect(persisted.state?.unlockedUpTo).toBe(22)
    expect(persisted.state?.couponsUnlocked).toBe(true)
    expect(persisted.state?.unlockedCoupons).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: NO_NEGATION_COUPON_ID,
          boxNumber: 21,
          title: NO_NEGATION_COUPON_TITLE,
        }),
      ]),
    )
  })

  it('construye el enlace de WhatsApp con el plan escrito y permite volver al calendario', async () => {
    const user = userEvent.setup()
    renderRoute('/regalo/21')

    const whatsappLink = screen.getByRole('link', {
      name: /canjear o enviar plan por whatsapp/i,
    })
    const initialHref = whatsappLink.getAttribute('href') ?? ''

    expect(initialHref).toContain('https://wa.me/?text=')
    expect(decodeURIComponent(initialHref)).toContain(
      'Hoy yo propongo el plan y tú dices que sí',
    )

    await user.type(
      screen.getByLabelText(/tu plan \(opcional\)/i),
      'Ir por arepas y caminar sin rumbo',
    )

    const updatedHref =
      screen
        .getByRole('link', {
          name: /canjear o enviar plan por whatsapp/i,
        })
        .getAttribute('href') ?? ''

    expect(decodeURIComponent(updatedHref)).toContain(
      'Ir por arepas y caminar sin rumbo',
    )
    expect(decodeURIComponent(updatedHref)).toContain(
      'yo propongo el plan y tú dices que sí',
    )

    await user.click(
      screen.getByRole('link', { name: /continuar al regalo 22/i }),
    )

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /tu calendario de 24 casillas/i,
      }),
    ).toBeInTheDocument()
  })

  it('lista el cupón en la Cuponera, muestra sus condiciones y permite marcarlo como canjeado', async () => {
    const user = userEvent.setup()
    const { unmount } = renderRoute('/regalo/21')

    await user.click(
      screen.getByRole('button', {
        name: /guardar cupón en la cuponera/i,
      }),
    )

    unmount()
    renderRoute('/cupones')

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: new RegExp(NO_NEGATION_COUPON_TITLE, 'i'),
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', {
        name: new RegExp(`abrir cupón ${NO_NEGATION_COUPON_TITLE}`, 'i'),
      }),
    ).toBeInTheDocument()

    await user.click(
      screen.getByRole('button', {
        name: new RegExp(`abrir cupón ${NO_NEGATION_COUPON_TITLE}`, 'i'),
      }),
    )

    const dialog = screen.getByRole('dialog', {
      name: /tu cupón, listo para presumir/i,
    })

    expect(
      within(dialog).getByRole('heading', {
        level: 3,
        name: /las reglas del sí/i,
      }),
    ).toBeInTheDocument()
    expect(
      within(dialog).getByText(/protagonista: joss/i),
    ).toBeInTheDocument()
    expect(
      within(dialog).getByText(/compromiso de josé/i),
    ).toBeInTheDocument()
    expect(
      within(dialog).getByText(/límites sanos y de sentido común/i),
    ).toBeInTheDocument()
    expect(
      within(dialog).getAllByText(NO_NEGATION_NOTE).length,
    ).toBeGreaterThan(0)

    await user.click(
      within(dialog).getByRole('button', {
        name: /marcar como canjeado/i,
      }),
    )

    expect(
      useBirthdayStore.getState().redeemedCoupons,
    ).toContain(NO_NEGATION_COUPON_ID)
    expect(
      within(dialog).getByText(/canjeado: tu plan ya quedó registrado/i),
    ).toBeInTheDocument()
  })

  it('expone la casilla 21 jugable desde el calendario', () => {
    renderRoute('/calendario')

    expect(
      screen.getByRole('link', { name: /abrir casilla 21/i }),
    ).toHaveAttribute('href', '/regalo/21')
    expect(
      screen.getByText(/tu cupón de no negación te está esperando/i),
    ).toBeInTheDocument()
  })
})
