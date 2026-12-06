import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../../App'
import { useBirthdayStore } from '../../store/useBirthdayStore'
import { celebrate } from '../../utils/confetti'

vi.mock('../../utils/confetti', () => ({
  celebrate: vi.fn(),
  BIRTHDAY_CONFETTI_COLORS: ['#D49A9E', '#EED6D8', '#C86D7C', '#FAF5F6'],
}))

function renderGift() {
  return render(
    <MemoryRouter initialEntries={['/regalo/10']}>
      <App />
    </MemoryRouter>,
  )
}

describe('Regalo 10 — Así Te Veo, Joss', () => {
  beforeEach(() => {
    localStorage.clear()
    useBirthdayStore.getState().resetProgress()
    vi.mocked(celebrate).mockClear()
  })

  it('entra al retrato, reserva un espacio vertical y desbloquea la casilla 11', () => {
    renderGift()

    expect(
      screen.getByRole('heading', { level: 1, name: /así te veo, joss/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/casilla 10 • retrato con cariño/i),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/una ilustración hecha pensando en tu mundo/i),
    ).toBeInTheDocument()
    expect(screen.getByText(/espacio reservado/i)).toBeInTheDocument()
    expect(
      screen.getByText(/fotografía vertical del regalo 10/i),
    ).toBeInTheDocument()

    const previewImage = screen.getByRole('img', {
      name: /retrato ilustrado de joss con sus gatos/i,
    })
    expect(previewImage.parentElement).toHaveClass('aspect-[3/4]')

    expect(
      screen.getAllByRole('link', { name: /volver al calendario/i }).length,
    ).toBeGreaterThan(0)

    const state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(10)
    expect(state.unlockedUpTo).toBe(11)
    expect(celebrate).toHaveBeenCalledTimes(1)

    const persisted = JSON.parse(
      localStorage.getItem('anahi-birthday-progress-v1') ?? '{}',
    ) as {
      state?: { openedBoxes?: number[]; unlockedUpTo?: number }
    }

    expect(persisted.state?.openedBoxes).toContain(10)
    expect(persisted.state?.unlockedUpTo).toBe(11)
  })

  it('no vuelve a celebrar ni a mover el progreso al revisitar el retrato', () => {
    const firstVisit = renderGift()

    firstVisit.unmount()
    vi.mocked(celebrate).mockClear()

    renderGift()

    expect(celebrate).not.toHaveBeenCalled()
    expect(useBirthdayStore.getState().openedBoxes).toContain(10)
    expect(useBirthdayStore.getState().unlockedUpTo).toBe(11)
  })

  it('mantiene el espacio reservado si la imagen no carga', () => {
    renderGift()

    fireEvent.error(
      screen.getByRole('img', {
        name: /retrato ilustrado de joss con sus gatos/i,
      }),
    )

    expect(screen.getByText(/espacio reservado/i)).toBeInTheDocument()
    expect(
      screen.getByText(/fotografía vertical del regalo 10/i),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: /en grande/i }),
    ).not.toBeInTheDocument()
  })

  it('abre el retrato en grande cuando la imagen ya cargó', async () => {
    const user = userEvent.setup()
    renderGift()

    expect(
      screen.queryByRole('button', {
        name: /ver retrato ilustrado de joss.*en grande/i,
      }),
    ).not.toBeInTheDocument()

    fireEvent.load(
      screen.getByRole('img', {
        name: /retrato ilustrado de joss con sus gatos/i,
      }),
    )

    await user.click(
      screen.getByRole('button', {
        name: /ver retrato ilustrado de joss.*en grande/i,
      }),
    )

    const lightbox = await screen.findByRole('dialog', {
      name: /retrato en grande/i,
    })
    expect(
      within(lightbox).getByRole('img', {
        name: /retrato ilustrado de joss con sus gatos/i,
      }),
    ).toBeInTheDocument()
    expect(
      within(lightbox).getByText(/así te veo: en casa/i),
    ).toBeInTheDocument()

    await user.click(
      within(lightbox).getByRole('button', { name: /cerrar retrato/i }),
    )

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })
  })
})
