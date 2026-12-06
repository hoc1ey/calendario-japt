import { render, screen } from '@testing-library/react'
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
    <MemoryRouter initialEntries={['/regalo/17']}>
      <App />
    </MemoryRouter>,
  )
}

describe('Regalo 17 — Expediente Confidencial', () => {
  beforeEach(() => {
    localStorage.clear()
    useBirthdayStore.getState().resetProgress()
    useBirthdayStore.setState({
      openedBoxes: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
      unlockedUpTo: 17,
    })
    vi.mocked(celebrate).mockClear()
  })

  it('inicia con la carpeta cerrada y oculta la ficha y las estadísticas hasta romper el sello', () => {
    renderGift()

    expect(
      screen.getByText(/casilla 17 • archivo clasificado/i),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 1, name: /documento restringido/i }),
    ).toBeInTheDocument()
    expect(screen.getByText('EXPEDIENTE CONFIDENCIAL')).toBeInTheDocument()
    expect(screen.getByText('SOLO PARA JOSSELYN')).toBeInTheDocument()

    expect(
      screen.queryByRole('img', { name: /sospechosa josselyn/i }),
    ).not.toBeInTheDocument()
    expect(
      screen.queryByText(/resumen de las 5 estadísticas del expediente/i),
    ).not.toBeInTheDocument()

    const state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(17)
    expect(state.unlockedUpTo).toBe(17)
    expect(celebrate).not.toHaveBeenCalled()
  })

  it('abre el expediente, muestra la foto cuadrada y las 5 estadísticas, y desbloquea el Regalo 18', async () => {
    const user = userEvent.setup()
    renderGift()

    await user.click(
      screen.getByRole('button', { name: /abrir expediente confidencial/i }),
    )

    const suspectPhoto = await screen.findByRole('img', {
      name: /sospechosa josselyn/i,
    })
    expect(suspectPhoto).toHaveAttribute('src', '../assets/gift_seventeen.jpg')
    expect(suspectPhoto).toHaveClass('aspect-square')

    expect(
      screen.getByText(/resumen de las 5 estadísticas del expediente/i),
    ).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Evidencia 01' })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Evidencia 02' })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Evidencia 03' })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Evidencia 04' })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Evidencia 05' })).toBeInTheDocument()
    expect(celebrate).toHaveBeenCalledTimes(1)

    const state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(17)
    expect(state.unlockedUpTo).toBe(18)

    const persisted = JSON.parse(
      localStorage.getItem('anahi-birthday-progress-v1') ?? '{}',
    ) as {
      state?: { openedBoxes?: number[]; unlockedUpTo?: number }
    }
    expect(persisted.state?.openedBoxes).toContain(17)
    expect(persisted.state?.unlockedUpTo).toBe(18)
  })

  it('permite alternar entre evidencias, cerrar la carpeta y continuar al Regalo 18', async () => {
    const user = userEvent.setup()
    renderGift()

    await user.click(
      screen.getByRole('button', { name: /abrir expediente confidencial/i }),
    )

    await user.click(
      await screen.findByRole('tab', { name: 'Evidencia 04' }),
    )

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /porcentaje de respuestas con "emanuel"/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/ALERTA: MODO SERIA ACTIVADO/i),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('link', { name: /continuar al regalo 18/i }),
    ).toHaveAttribute('href', '/calendario')

    await user.click(screen.getByRole('button', { name: /cerrar carpeta/i }))

    expect(
      await screen.findByText('EXPEDIENTE CONFIDENCIAL'),
    ).toBeInTheDocument()
    expect(useBirthdayStore.getState().unlockedUpTo).toBe(18)
  })
})
