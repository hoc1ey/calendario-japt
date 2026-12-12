import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../../App'
import {
  MASTER_PASS_ID,
  MASTER_PASS_SMALL_PRINT,
  MASTER_PASS_SUBTITLE,
  MASTER_PASS_TITLE,
} from '../../data/masterPass'
import { useBirthdayStore } from '../../store/useBirthdayStore'
import { useMenuSpotlight } from '../../store/useMenuSpotlight'
import { celebrate } from '../../utils/confetti'
import { createIceCreamCoupon } from '../../utils/coupons'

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
      unlockedCoupons?: Array<{
        id?: string
        boxNumber?: number
        isPermanent?: boolean
        unlimited?: boolean
      }>
      passes?: Array<{
        id?: string
        boxNumber?: number
        isPermanent?: boolean
        unlimited?: boolean
      }>
      redeemedCoupons?: string[]
    }
  }
}

describe('Regalo 10 — Pase Vitalicio de Sinceridad y Cero Malentendidos', () => {
  beforeEach(() => {
    localStorage.clear()
    useBirthdayStore.getState().resetProgress()
    useBirthdayStore.setState({
      openedBoxes: Array.from({ length: 9 }, (_, index) => index + 1),
      unlockedUpTo: 10,
      couponsUnlocked: false,
      unlockedCoupons: [],
      passes: [],
      redeemedCoupons: [],
    })
    useMenuSpotlight.getState().closeSpotlight()
    vi.mocked(celebrate).mockClear()
  })

  it('muestra el pase del regalo 10, el sello, las cláusulas y la letra pequeña', () => {
    renderRoute('/regalo/10')

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /pase vitalicio de sinceridad y cero malentendidos/i,
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByText(/regalo #10.*pase permanente/i),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: MASTER_PASS_TITLE,
      }),
    ).toBeInTheDocument()

    expect(screen.getByText(MASTER_PASS_SUBTITLE)).toBeInTheDocument()
    expect(screen.getAllByText(/uso ilimitado • no caduca/i).length).toBeGreaterThan(0)

    expect(
      screen.getByRole('heading', {
        level: 4,
        name: /protocolo "vibra rara \/ falsa alarma"/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/este pase detiene el juego al instante/i),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        level: 4,
        name: /suero de la verdad \(cero mentiras\)/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/obligación absoluta de responder con total sinceridad/i),
    ).toBeInTheDocument()

    expect(screen.getByText(MASTER_PASS_SMALL_PRINT)).toBeInTheDocument()
    expect(
      screen.getByText(/firmado: josé y anahí, en partes iguales/i),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('link', { name: /continuar al calendario/i }),
    ).toHaveAttribute('href', '/calendario')
    expect(
      screen.getByRole('button', { name: /agregar a lista de pases/i }),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('link', { name: /cuponera virtual/i }),
    ).not.toBeInTheDocument()
  })

  it('expone la casilla 10 jugable desde el calendario', () => {
    renderRoute('/calendario')

    expect(
      screen.getByRole('link', { name: /abrir casilla 10/i }),
    ).toHaveAttribute('href', '/regalo/10')
    expect(
      screen.getByText(/el regalo 10 está desbloqueado/i),
    ).toBeInTheDocument()
  })

  it('solo agrega el pase a su lista cuando se pulsa el botón', async () => {
    const user = userEvent.setup()
    renderRoute('/regalo/10')

    let state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(10)
    expect(state.unlockedUpTo).toBe(11)
    expect(state.couponsUnlocked).toBe(false)
    expect(state.unlockedCoupons).toHaveLength(0)
    expect(state.passes).toHaveLength(0)
    expect(state.redeemedCoupons).not.toContain(MASTER_PASS_ID)

    await user.click(
      screen.getByRole('button', { name: /agregar a lista de pases/i }),
    )

    state = useBirthdayStore.getState()
    const pass = state.passes.find((storedPass) => storedPass.id === MASTER_PASS_ID)
    expect(pass).toMatchObject({
      id: MASTER_PASS_ID,
      boxNumber: 10,
      title: MASTER_PASS_TITLE,
      subtitle: MASTER_PASS_SUBTITLE,
      isPermanent: true,
      unlimited: true,
    })
    expect(state.couponsUnlocked).toBe(false)
    expect(state.unlockedCoupons).toHaveLength(0)
    expect(state.passes).toHaveLength(1)
    expect(celebrate).toHaveBeenCalledTimes(1)
    expect(useMenuSpotlight.getState().isOpen).toBe(true)
    expect(useMenuSpotlight.getState().target).toBe('passes')
    expect(
      screen.getByRole('link', { name: /ver mi lista de pases/i }),
    ).toHaveAttribute('href', '/pases')

    const persisted = readPersistedState()
    expect(persisted.state?.openedBoxes).toContain(10)
    expect(persisted.state?.unlockedUpTo).toBe(11)
    expect(persisted.state?.unlockedCoupons ?? []).not.toEqual(
      expect.arrayContaining([
        expect.objectContaining({ id: MASTER_PASS_ID }),
      ]),
    )
    expect(persisted.state?.passes).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: MASTER_PASS_ID,
          isPermanent: true,
          unlimited: true,
        }),
      ]),
    )
    expect(persisted.state?.redeemedCoupons ?? []).not.toContain(MASTER_PASS_ID)
  })

  it('enseña el spotlight de Pases, permite activar el pase y lo excluye de Cupones', async () => {
    const user = userEvent.setup()
    const { unmount } = renderRoute('/regalo/10')

    await user.click(
      screen.getByRole('button', { name: /agregar a lista de pases/i }),
    )

    expect(
      screen.getByRole('dialog', { name: /nuevo menú desbloqueado/i }),
    ).toHaveTextContent(/lista de pases se encuentra en el menú/i)
    await user.click(
      screen.getByRole('button', {
        name: /abrir menú y ver mis pases/i,
      }),
    )

    const drawer = await screen.findByRole('dialog', {
      name: /menú de navegación/i,
    })
    const passesLink = within(drawer).getByRole('link', { name: /mis pases/i })
    expect(passesLink).toHaveAttribute('href', '/pases')
    await user.click(passesLink)

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /mi lista de pases/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: MASTER_PASS_TITLE }),
    ).toBeInTheDocument()

    unmount()
    useBirthdayStore.getState().addCoupon(createIceCreamCoupon())
    renderRoute('/cupones')

    expect(
      screen.queryByRole('heading', { level: 2, name: MASTER_PASS_TITLE }),
    ).not.toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: /helado de 2 sabores/i }),
    ).toBeInTheDocument()
    expect(useBirthdayStore.getState().passes).toHaveLength(1)
    expect(useBirthdayStore.getState().unlockedCoupons).toHaveLength(1)
  })

  it('genera el enlace de WhatsApp según la cláusula seleccionada', async () => {
    const user = userEvent.setup()
    renderRoute('/regalo/10')

    const activationLink = screen.getByRole('link', {
      name: /activar protocolo ahora/i,
    })
    const href = activationLink.getAttribute('href') ?? ''

    expect(href).toContain('https://wa.me/?text=')
    expect(decodeURIComponent(href)).toContain('Vibra Rara / Falsa Alarma')

    await user.click(
      screen.getByRole('radio', {
        name: /activar cláusula suero de la verdad \(cero mentiras\)/i,
      }),
    )

    const truthHref =
      screen
        .getByRole('link', { name: /activar protocolo ahora/i })
        .getAttribute('href') ?? ''

    expect(decodeURIComponent(truthHref)).toContain(
      'Suero de la Verdad (Cero Mentiras)',
    )
    expect(decodeURIComponent(truthHref)).toContain(
      'necesito tu respuesta más sincera',
    )
  })
})
