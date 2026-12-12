import { act, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../../App'
import { useBirthdayStore } from '../../store/useBirthdayStore'

function renderGift() {
  return render(
    <MemoryRouter initialEntries={['/regalo/11']}>
      <App />
    </MemoryRouter>,
  )
}

describe('Regalo 11 — desplazamiento al terminar el análisis', () => {
  beforeEach(() => {
    localStorage.clear()
    useBirthdayStore.getState().resetProgress()
    vi.mocked(window.scrollTo).mockClear()
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('vuelve al inicio de la página al mostrar las estadísticas', () => {
    renderGift()
    vi.mocked(window.scrollTo).mockClear()

    fireEvent.click(
      screen.getByRole('button', {
        name: /analizar personalidad basada en conversaciones/i,
      }),
    )

    act(() => {
      vi.advanceTimersByTime(7000)
    })

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /el veredicto del chat/i,
      }),
    ).toBeInTheDocument()
    expect(window.scrollTo).toHaveBeenCalledWith({
      top: 0,
      left: 0,
      behavior: 'smooth',
    })
  })
})
