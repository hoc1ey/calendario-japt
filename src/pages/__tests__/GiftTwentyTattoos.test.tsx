import {
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../../App'
import { GIFT_TWENTY_FAVORITE_KEY } from '../../data/giftTwenty'
import { useBirthdayStore } from '../../store/useBirthdayStore'
import { celebrate } from '../../utils/confetti'

vi.mock('../../utils/confetti', () => ({
  celebrate: vi.fn(),
  BIRTHDAY_CONFETTI_COLORS: ['#D49A9E', '#EED6D8', '#C86D7C', '#FAF5F6'],
}))

const EXPECTED_IMAGE_PATHS = [
  '../assets/gift-twenty/option-1/image_1.jpg',
  '../assets/gift-twenty/option-1/image_2.jpg',
  '../assets/gift-twenty/option-2/image_1.jpg',
  '../assets/gift-twenty/option-2/image_2.jpg',
  '../assets/gift-twenty/option-3/image_1.jpg',
  '../assets/gift-twenty/option-3/image_2.jpg',
]

function renderGift() {
  return render(
    <MemoryRouter initialEntries={['/regalo/20']}>
      <App />
    </MemoryRouter>,
  )
}

describe('Regalo 20 — Ideas de tatuajes con sus gatitos', () => {
  beforeEach(() => {
    localStorage.clear()
    useBirthdayStore.getState().resetProgress()
    vi.mocked(celebrate).mockClear()
  })

  it('muestra el título y las 3 ideas, y desbloquea la casilla 21 al entrar', () => {
    renderGift()

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /ideas de tatuajes basadas en tus gatitos/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/casilla 20 • tatuajes con historia/i),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: /la curva de la siesta/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: /la oreja bajo la mesa/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: /la mirada de la luna/i }),
    ).toBeInTheDocument()

    expect(screen.getAllByRole('article')).toHaveLength(3)
    expect(
      screen.getByText(/3 opciones/i),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/2 fotos por opción/i),
    ).toBeInTheDocument()

    expect(
      screen.getAllByRole('link', { name: /volver al calendario/i }).length,
    ).toBeGreaterThanOrEqual(2)

    const state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(20)
    expect(state.unlockedUpTo).toBe(21)
    expect(celebrate).toHaveBeenCalledTimes(1)

    const persisted = JSON.parse(
      localStorage.getItem('anahi-birthday-progress-v1') ?? '{}',
    ) as {
      state?: { openedBoxes?: number[]; unlockedUpTo?: number }
    }

    expect(persisted.state?.openedBoxes).toContain(20)
    expect(persisted.state?.unlockedUpTo).toBe(21)
  })

  it('usa exactamente las rutas literales de las dos fotos de cada opción', () => {
    renderGift()

    const images = screen.getAllByRole('img', { hidden: true })

    expect(images).toHaveLength(6)
    images.forEach((image, index) => {
      expect(image).toHaveAttribute('src', EXPECTED_IMAGE_PATHS[index])
    })
  })

  it('muestra solo la primera foto al inicio y permite ir y volver con los indicadores', async () => {
    const user = userEvent.setup()
    renderGift()

    const card = screen.getByRole('article', {
      name: /la curva de la siesta/i,
    })

    expect(within(card).getByText(/foto 1 de 2/i)).toBeInTheDocument()
    expect(
      within(card).getByRole('img', { name: /foto 1 de 2/i }),
    ).toBeInTheDocument()
    expect(
      within(card).queryByRole('img', { name: /foto 2 de 2/i }),
    ).not.toBeInTheDocument()
    expect(
      within(card).getByText(/desliza para ver la otra foto/i),
    ).toBeInTheDocument()

    await user.click(
      within(card).getByRole('button', {
        name: /ver la segunda foto de la curva de la siesta/i,
      }),
    )

    expect(within(card).getByText(/foto 2 de 2/i)).toBeInTheDocument()
    expect(
      within(card).getByRole('img', { name: /foto 2 de 2/i }),
    ).toBeInTheDocument()
    expect(
      within(card).getByText(/desliza para regresar/i),
    ).toBeInTheDocument()

    await user.click(
      within(card).getByRole('button', {
        name: /ver la primera foto de la curva de la siesta/i,
      }),
    )

    expect(within(card).getByText(/foto 1 de 2/i)).toBeInTheDocument()
    expect(
      within(card).getByRole('img', { name: /foto 1 de 2/i }),
    ).toBeInTheDocument()
  })

  it('no ofrece vista ampliada para la segunda foto', async () => {
    const user = userEvent.setup()
    renderGift()

    expect(
      screen.queryByRole('button', { name: /ampliar la segunda foto/i }),
    ).not.toBeInTheDocument()
    expect(screen.queryByText(/ver en grande/i)).not.toBeInTheDocument()

    const card = screen.getByRole('article', {
      name: /la mirada de la luna/i,
    })

    await user.click(
      within(card).getByRole('button', {
        name: /ver la segunda foto de la mirada de la luna/i,
      }),
    )

    const secondPhoto = within(card).getByRole('img', {
      name: /foto 2 de 2/i,
    })

    await user.click(secondPhoto)

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('muestra un marco de respaldo con la ruta esperada si una imagen falla', () => {
    renderGift()

    const images = screen.getAllByRole('img', { hidden: true })
    images.forEach((image) => {
      fireEvent.error(image)
    })

    expect(
      screen.getAllByText(/esta foto aún está en el tintero/i).length,
    ).toBe(6)

    EXPECTED_IMAGE_PATHS.forEach((path) => {
      expect(screen.getByText(path)).toBeInTheDocument()
    })
  })

  it('permite marcar una favorita, refleja el estado y la conserva al recargar', async () => {
    const user = userEvent.setup()
    const firstRender = renderGift()

    await user.click(
      screen.getByRole('button', {
        name: /marcar la curva de la siesta como favorita/i,
      }),
    )

    expect(
      screen.getByRole('button', {
        name: /quitar la curva de la siesta de tus favoritas/i,
      }),
    ).toHaveAttribute('aria-pressed', 'true')
    expect(localStorage.getItem(GIFT_TWENTY_FAVORITE_KEY)).toBe('curva-siesta')
    expect(
      screen.getByText(/tu favorita quedó guardada: la curva de la siesta/i),
    ).toBeInTheDocument()

    firstRender.unmount()

    renderGift()

    expect(
      screen.getByRole('button', {
        name: /quitar la curva de la siesta de tus favoritas/i,
      }),
    ).toHaveAttribute('aria-pressed', 'true')
  })

  it('no vuelve a celebrar ni a mover el progreso al revisitar la casilla', () => {
    const firstVisit = renderGift()
    firstVisit.unmount()
    vi.mocked(celebrate).mockClear()

    renderGift()

    expect(celebrate).not.toHaveBeenCalled()
    expect(useBirthdayStore.getState().openedBoxes).toContain(20)
    expect(useBirthdayStore.getState().unlockedUpTo).toBe(21)
  })
})
