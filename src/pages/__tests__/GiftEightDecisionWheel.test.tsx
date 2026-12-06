import { act, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../../App'
import {
  DECISION_WHEEL_STORAGE_KEY,
  type DecisionSlot,
} from '../../data/decisionWheel'
import { useBirthdayStore } from '../../store/useBirthdayStore'
import { celebrate } from '../../utils/confetti'

vi.mock('../../utils/confetti', () => ({
  celebrate: vi.fn(),
  BIRTHDAY_CONFETTI_COLORS: ['#D49A9E', '#EED6D8', '#C86D7C', '#FAF5F6'],
}))

function renderGift() {
  return render(
    <MemoryRouter initialEntries={['/regalo/8']}>
      <App />
    </MemoryRouter>,
  )
}

function fillQuestion(index: number, value: string) {
  fireEvent.change(screen.getByLabelText(`Duda ${index + 1}`), {
    target: { value },
  })
}

function selectSlot(index: number) {
  fireEvent.click(
    screen.getByRole('button', {
      name: `Poner la duda ${index + 1} en la ruleta`,
    }),
  )
}

function spinWheel() {
  fireEvent.click(
    screen.getByRole('button', {
      name: /girar la ruleta de la sabiduría/i,
    }),
  )

  act(() => {
    vi.advanceTimersByTime(4000)
  })
}

function readStoredSlots() {
  return (
    JSON.parse(
      localStorage.getItem(DECISION_WHEEL_STORAGE_KEY) ?? '{}',
    ) as { slots?: DecisionSlot[] }
  ).slots
}

describe('Regalo 8 — La Ruleta de la Sabiduría', () => {
  beforeEach(() => {
    localStorage.clear()
    useBirthdayStore.getState().resetProgress()
    vi.mocked(celebrate).mockClear()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('muestra el título y los tres campos para escribir las dudas', () => {
    renderGift()

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /la ruleta de la sabiduría/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        /escribe 3 cosas de las que estés dudando y deja que la ruleta decida por ti/i,
      ),
    ).toBeInTheDocument()
    expect(screen.getByLabelText('Duda 1')).toBeInTheDocument()
    expect(screen.getByLabelText('Duda 2')).toBeInTheDocument()
    expect(screen.getByLabelText('Duda 3')).toBeInTheDocument()
    expect(
      screen.getByText('0 / 3 preguntas resueltas'),
    ).toBeInTheDocument()

    const state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(8)
    expect(state.unlockedUpTo).toBe(8)
    expect(
      screen.queryByRole('link', { name: /continuar al regalo 9/i }),
    ).not.toBeInTheDocument()
  })

  it('gira la ruleta, muestra el veredicto y actualiza el contador', () => {
    vi.useFakeTimers()
    renderGift()

    fillQuestion(0, '¿Debería comprar ese snack?')

    fireEvent.click(
      screen.getByRole('button', {
        name: /girar la ruleta de la sabiduría/i,
      }),
    )

    expect(
      screen.getByRole('button', { name: /la ruleta está girando/i }),
    ).toBeDisabled()

    act(() => {
      vi.advanceTimersByTime(4000)
    })

    expect(
      screen.getByText('1 / 3 preguntas resueltas'),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/la sabiduría ha hablado: (¡sí!|no)/i),
    ).toBeInTheDocument()
    expect(
      screen.getAllByText('¿Debería comprar ese snack?').length,
    ).toBeGreaterThan(0)

    const storedSlots = readStoredSlots()
    expect(storedSlots?.[0]?.question).toBe('¿Debería comprar ese snack?')
    expect(['SÍ', 'NO']).toContain(storedSlots?.[0]?.verdict)
    expect(useBirthdayStore.getState().unlockedUpTo).toBe(8)
    expect(celebrate).not.toHaveBeenCalled()
  })

  it('completa las 3 dudas, desbloquea el Regalo 9 y habilita el continuar', () => {
    vi.useFakeTimers()
    renderGift()

    fillQuestion(0, '¿Debería comprar ese snack?')
    fillQuestion(1, '¿Me quedo descansando o salgo?')
    fillQuestion(2, '¿Le digo que sí a ese plan?')

    spinWheel()
    selectSlot(1)
    spinWheel()
    selectSlot(2)
    spinWheel()

    expect(
      screen.getByText('3 / 3 preguntas resueltas'),
    ).toBeInTheDocument()

    const state = useBirthdayStore.getState()
    expect(state.unlockedUpTo).toBe(9)
    expect(state.openedBoxes).toContain(8)

    const continueLink = screen.getByRole('link', {
      name: /continuar al regalo 9/i,
    })

    expect(continueLink).toHaveAttribute('href', '/calendario')
    expect(celebrate).toHaveBeenCalledTimes(1)

    const storedSlots = readStoredSlots()
    expect(storedSlots).toHaveLength(3)
    expect(
      storedSlots?.every((slot) => slot.question && slot.verdict),
    ).toBe(true)
  })
})
