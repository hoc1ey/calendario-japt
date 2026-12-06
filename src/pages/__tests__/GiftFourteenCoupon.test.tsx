import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { toPng } from 'html-to-image'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../../App'
import { useBirthdayStore } from '../../store/useBirthdayStore'
import { useMenuSpotlight } from '../../store/useMenuSpotlight'
import { celebrate } from '../../utils/confetti'

vi.mock('html-to-image', () => ({
  toPng: vi.fn().mockResolvedValue('data:image/png;base64,fake-png'),
}))

vi.mock('../../utils/confetti', () => ({
  celebrate: vi.fn(),
  BIRTHDAY_CONFETTI_COLORS: ['#D49A9E', '#EED6D8', '#C86D7C', '#FAF5F6'],
}))

function renderGift() {
  return render(
    <MemoryRouter initialEntries={['/regalo/14']}>
      <App />
    </MemoryRouter>,
  )
}

describe('Regalo 14 — Cupón de Cine y Combo', () => {
  beforeEach(() => {
    localStorage.clear()
    useBirthdayStore.getState().resetProgress()
    useBirthdayStore.setState({
      openedBoxes: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
      unlockedUpTo: 14,
    })
    useMenuSpotlight.getState().closeSpotlight()
    vi.mocked(celebrate).mockClear()
    vi.mocked(toPng).mockClear()
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
  })

  it('muestra el cupón de cine, desbloquea la casilla 15 y actualiza anahi-birthday-progress-v1', () => {
    renderGift()

    expect(screen.getByText(/regalo #14 • plan oficial/i)).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /una noche de cine y combo/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: /noche de cine y combo/i }),
    ).toBeInTheDocument()
    expect(screen.getByText(/CN-14/)).toBeInTheDocument()
    expect(
      screen.getByRole('link', {
        name: /continuar al calendario \(casilla 15 desbloqueada\)/i,
      }),
    ).toHaveAttribute('href', '/calendario')
    expect(celebrate).toHaveBeenCalledTimes(1)

    const state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(14)
    expect(state.unlockedUpTo).toBe(15)
    expect(state.couponsUnlocked).toBe(true)

    const persisted = JSON.parse(
      localStorage.getItem('anahi-birthday-progress-v1') ?? '{}',
    ) as {
      state?: {
        openedBoxes?: number[]
        unlockedUpTo?: number
        couponsUnlocked?: boolean
      }
    }

    expect(persisted.state?.openedBoxes).toContain(14)
    expect(persisted.state?.unlockedUpTo).toBe(15)
    expect(persisted.state?.couponsUnlocked).toBe(true)
  })

  it('permite guardar el cupón en la cuponera virtual y abre el spotlight', async () => {
    const user = userEvent.setup()
    renderGift()

    const saveButton = screen.getByRole('button', {
      name: /agregar a mi cuponera virtual/i,
    })
    await user.click(saveButton)

    expect(
      screen.getByRole('button', { name: /guardado en tu cuponera/i }),
    ).toHaveAttribute('aria-pressed', 'true')
    expect(
      screen.getByRole('link', { name: /ir a mi cuponera virtual/i }),
    ).toHaveAttribute('href', '/cupones')
    expect(useMenuSpotlight.getState().isOpen).toBe(true)

    const state = useBirthdayStore.getState()
    expect(state.unlockedCoupons).toHaveLength(1)
    expect(state.unlockedCoupons[0]).toMatchObject({
      id: 'cine-especial',
      boxNumber: 14,
      code: 'CN-14',
    })
  })

  it('permite descargar la imagen del cupón', async () => {
    const user = userEvent.setup()
    renderGift()

    await user.click(
      screen.getByRole('button', { name: /descargar imagen del cupón/i }),
    )

    await waitFor(() => {
      expect(toPng).toHaveBeenCalledTimes(1)
    })
    expect(screen.getByRole('status')).toHaveTextContent(/cupón descargado/i)
  })
})
