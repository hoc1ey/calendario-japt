import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../../App'
import {
  GIFT_23_COPY,
  GIFT_23_FINAL_MESSAGE,
  GIFT_23_WISHES,
} from '../../data/giftTwentyThree'
import { useBirthdayStore } from '../../store/useBirthdayStore'
import { celebrate } from '../../utils/confetti'

vi.mock('../../utils/confetti', () => ({
  celebrate: vi.fn(),
  BIRTHDAY_CONFETTI_COLORS: ['#D49A9E', '#EED6D8', '#C86D7C', '#FAF5F6'],
}))

const STORAGE_KEY = 'anahi-birthday-progress-v1'

function renderGift() {
  return render(
    <MemoryRouter initialEntries={['/regalo/23']}>
      <App />
    </MemoryRouter>,
  )
}

describe('Regalo 23 — Torta y 24 velitas', () => {
  beforeEach(() => {
    localStorage.clear()
    useBirthdayStore.getState().resetProgress()
    useBirthdayStore.setState({
      openedBoxes: Array.from({ length: 22 }, (_, index) => index + 1),
      unlockedUpTo: 23,
    })
    vi.mocked(celebrate).mockClear()
  })

  it('inicia con 0 / 24 velitas y el botón de soplar deshabilitado', () => {
    renderGift()

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: GIFT_23_COPY.title,
      }),
    ).toBeInTheDocument()
    expect(screen.getByText('0 / 24 velitas colocadas')).toBeInTheDocument()

    const blowButton = screen.getByRole('button', {
      name: GIFT_23_COPY.blowAction,
    })
    expect(blowButton).toBeDisabled()

    const state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(23)
    expect(state.unlockedUpTo).toBe(23)
    expect(celebrate).not.toHaveBeenCalled()
  })

  it('abre el deseo al colocar una vela y la enciende al guardarlo', async () => {
    const user = userEvent.setup()
    renderGift()

    await user.click(
      screen.getByRole('button', { name: 'Colocar la vela 1' }),
    )

    const dialog = screen.getByRole('dialog')
    expect(
      within(dialog).getByRole('heading', {
        name: /un deseo para esta velita/i,
      }),
    ).toBeInTheDocument()
    expect(
      within(dialog).getByText(GIFT_23_WISHES[0].wish),
    ).toBeInTheDocument()

    expect(screen.getByText('1 / 24 velitas colocadas')).toBeInTheDocument()

    await user.click(
      within(dialog).getByRole('button', {
        name: GIFT_23_COPY.wishAction,
      }),
    )

    await waitFor(() =>
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument(),
    )
    expect(
      screen.getByRole('img', { name: /vela 1 encendida/i }),
    ).toBeInTheDocument()
  })

  it(
    'sopla las 24 velitas, celebra y desbloquea la casilla 24',
    async () => {
    const user = userEvent.setup({ delay: null })
    renderGift()

    for (let candle = 1; candle <= 24; candle += 1) {
      await user.click(
        screen.getByRole('button', {
          name: `Colocar la vela ${candle}`,
        }),
      )
      await user.click(
        screen.getByRole('button', {
          name: GIFT_23_COPY.wishAction,
        }),
      )
    }

    expect(screen.getByText('24 / 24 velitas colocadas')).toBeInTheDocument()

    const blowButton = screen.getByRole('button', {
      name: GIFT_23_COPY.blowAction,
    })
    expect(blowButton).toBeEnabled()

    await user.click(blowButton)

    expect(celebrate).toHaveBeenCalledTimes(1)
    expect(screen.getByText(GIFT_23_FINAL_MESSAGE)).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: GIFT_23_COPY.continueAction }),
    ).toHaveAttribute('href', '/calendario')
    expect(
      screen.queryByRole('img', { name: /vela 1 encendida/i }),
    ).not.toBeInTheDocument()

    const state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(23)
    expect(state.unlockedUpTo).toBe(24)
    expect(state.gamesProgress.birthdayCake.isBlown).toBe(true)

    const persisted = JSON.parse(
      localStorage.getItem(STORAGE_KEY) ?? '{}',
    ) as {
      state?: {
        openedBoxes?: number[]
        unlockedUpTo?: number
        gamesProgress?: { birthdayCake?: { isBlown?: boolean } }
      }
    }

    expect(persisted.state?.openedBoxes).toContain(23)
    expect(persisted.state?.unlockedUpTo).toBe(24)
    expect(persisted.state?.gamesProgress?.birthdayCake?.isBlown).toBe(true)
    },
    30000,
  )
})
