import { act, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../../App'
import {
  FORTUNE_COOKIE_STORAGE_KEY,
  type FortuneCookieProgress,
} from '../../data/fortuneCookie'
import { useBirthdayStore } from '../../store/useBirthdayStore'
import { celebrate } from '../../utils/confetti'

vi.mock('../../utils/confetti', () => ({
  celebrate: vi.fn(),
  BIRTHDAY_CONFETTI_COLORS: ['#D49A9E', '#EED6D8', '#C86D7C', '#FAF5F6'],
}))

function renderGift() {
  return render(
    <MemoryRouter initialEntries={['/regalo/9']}>
      <App />
    </MemoryRouter>,
  )
}

function clickCookie(times: number) {
  for (let index = 0; index < times; index += 1) {
    fireEvent.click(
      screen.getByRole('button', {
        name: /tocar la galleta de la fortuna/i,
      }),
    )
  }
}

function readStoredCookie() {
  return JSON.parse(
    localStorage.getItem(FORTUNE_COOKIE_STORAGE_KEY) ?? '{}',
  ) as FortuneCookieProgress
}

describe('Regalo 9 — Galleta de la Fortuna', () => {
  beforeEach(() => {
    localStorage.clear()
    useBirthdayStore.getState().resetProgress()
    vi.mocked(celebrate).mockClear()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('entra a la casilla 9 sin desbloquear el Regalo 10', () => {
    renderGift()

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /galleta de la fortuna/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/regalo #09 • sorpresa interactiva/i),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/tócala 7 veces súper rápido/i),
    ).toBeInTheDocument()

    const cookieButton = screen.getByRole('button', {
      name: /tocar la galleta de la fortuna \(0 de 7 pulsaciones\)/i,
    })
    expect(cookieButton).toBeEnabled()

    expect(
      screen.getByText(
        /rompe la galleta de la fortuna para desbloquear el regalo 10/i,
      ),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('link', { name: /continuar al regalo 10/i }),
    ).not.toBeInTheDocument()

    const state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(9)
    expect(state.unlockedUpTo).toBe(9)
    expect(state.gamesProgress.fortuneCookie.isCracked).toBe(false)
  })

  it('reinicia las pulsaciones a cero tras un segundo sin tocar la galleta', () => {
    vi.useFakeTimers()
    renderGift()

    clickCookie(4)

    expect(
      screen.getByRole('progressbar', { name: /pulsaciones de la galleta/i }),
    ).toHaveAttribute('aria-valuenow', '4')

    act(() => {
      vi.advanceTimersByTime(1001)
    })

    expect(
      screen.getByRole('progressbar', { name: /pulsaciones de la galleta/i }),
    ).toHaveAttribute('aria-valuenow', '0')
    expect(screen.getByText(/¡muy lento!/i)).toBeInTheDocument()
    expect(useBirthdayStore.getState().unlockedUpTo).toBe(9)
    expect(
      screen.queryByRole('link', { name: /continuar al regalo 10/i }),
    ).not.toBeInTheDocument()
  })

  it('rompe la galleta con 7 pulsaciones rápidas, desbloquea el Regalo 10 y muestra la fortuna', () => {
    renderGift()

    clickCookie(7)

    expect(
      screen.getByRole('button', { name: /galleta de la fortuna rota/i }),
    ).toBeDisabled()
    expect(
      screen.getByRole('progressbar', { name: /pulsaciones de la galleta/i }),
    ).toHaveAttribute('aria-valuenow', '7')
    expect(
      screen.getByText(/fortuna desbloqueada/i),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/eres más fuerte, capaz y brillante/i),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/feliz vuelta al sol, joss/i),
    ).toBeInTheDocument()

    const state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(9)
    expect(state.unlockedUpTo).toBe(10)
    expect(state.gamesProgress.fortuneCookie.isCracked).toBe(true)
    expect(state.gamesProgress.fortuneCookie.message).toMatch(
      /feliz vuelta al sol, joss/i,
    )

    const continueLink = screen.getByRole('link', {
      name: /continuar al regalo 10/i,
    })
    expect(continueLink).toHaveAttribute('href', '/calendario')

    const storedCookie = readStoredCookie()
    expect(storedCookie.isCracked).toBe(true)
    expect(storedCookie.message).toMatch(/feliz vuelta al sol, joss/i)
    expect(storedCookie.crackedAt).toEqual(expect.any(String))
    expect(celebrate).toHaveBeenCalledTimes(1)
  })

  it('recuerda la galleta rota y la frase al volver a entrar', () => {
    const firstRender = renderGift()

    clickCookie(7)

    const storedMessage = readStoredCookie().message

    firstRender.unmount()
    renderGift()

    expect(
      screen.getByRole('button', { name: /galleta de la fortuna rota/i }),
    ).toBeDisabled()
    expect(
      screen.getByText((content) => content.includes(storedMessage)),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: /continuar al regalo 10/i }),
    ).toBeInTheDocument()
    expect(useBirthdayStore.getState().unlockedUpTo).toBe(10)
  })

  it('permite romper otra galleta sin volver a bloquear el Regalo 10', async () => {
    renderGift()

    clickCookie(7)

    fireEvent.click(
      screen.getByRole('button', { name: /romper otra galleta/i }),
    )

    expect(
      screen.getByRole('button', {
        name: /tocar la galleta de la fortuna \(0 de 7 pulsaciones\)/i,
      }),
    ).toBeEnabled()
    expect(
      await screen.findByText(/el regalo 10 ya es tuyo/i),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: /continuar al regalo 10/i }),
    ).toBeInTheDocument()
    expect(useBirthdayStore.getState().unlockedUpTo).toBe(10)
  })
})
