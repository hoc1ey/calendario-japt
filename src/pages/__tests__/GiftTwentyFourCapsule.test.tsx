import { act, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../../App'
import {
  GIFT_24_COPY,
  GIFT_24_UNLOCK_AT,
} from '../../data/giftTwentyFour'
import { useBirthdayStore } from '../../store/useBirthdayStore'

const STORAGE_KEY = 'anahi-birthday-progress-v1'

function renderGift() {
  return render(
    <MemoryRouter initialEntries={['/regalo/24']}>
      <App />
    </MemoryRouter>,
  )
}

function renderCalendar() {
  return render(
    <MemoryRouter initialEntries={['/calendario']}>
      <App />
    </MemoryRouter>,
  )
}

describe('Regalo 24 — Carta Cápsula del Tiempo', () => {
  beforeEach(() => {
    localStorage.clear()
    useBirthdayStore.getState().resetProgress()
    useBirthdayStore.setState({
      openedBoxes: Array.from({ length: 23 }, (_, index) => index + 1),
      unlockedUpTo: 24,
    })
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('mantiene la carta cerrada hasta medianoche y luego la guarda al abrirla', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(GIFT_24_UNLOCK_AT.getTime() - 2_000))
    renderGift()

    expect(screen.getByText(GIFT_24_COPY.countdownTitle)).toBeInTheDocument()
    expect(
      screen.queryByText(GIFT_24_COPY.paragraphs[0]),
    ).not.toBeInTheDocument()
    expect(useBirthdayStore.getState().openedBoxes).not.toContain(24)

    act(() => {
      vi.advanceTimersByTime(1_000)
    })
    act(() => {
      vi.advanceTimersByTime(1_000)
    })

    const openButton = screen.getByRole('button', {
      name: GIFT_24_COPY.openAction,
    })
    fireEvent.click(openButton)

    expect(screen.getByText(GIFT_24_COPY.greeting)).toBeInTheDocument()
    expect(screen.getByText(GIFT_24_COPY.paragraphs[0])).toBeInTheDocument()
    expect(useBirthdayStore.getState().openedBoxes).toContain(24)

    const persisted = JSON.parse(
      localStorage.getItem(STORAGE_KEY) ?? '{}',
    ) as { state?: { openedBoxes?: number[] } }
    expect(persisted.state?.openedBoxes).toContain(24)
  })

  it('actualiza la cuenta regresiva cada segundo', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(GIFT_24_UNLOCK_AT.getTime() - 86_401_000))
    renderGift()

    const countdown = screen.getByLabelText(/Faltan/)
    expect(countdown.getAttribute('aria-label')).toContain('1 segundos')

    act(() => {
      vi.advanceTimersByTime(1_000)
    })

    expect(countdown.getAttribute('aria-label')).toContain('0 segundos')
  })

  it('agrega a Google Calendar un recordatorio de 30 minutos al desbloqueo', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(GIFT_24_UNLOCK_AT.getTime() - 60_000))
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null)
    renderGift()

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Agregar recordatorio a Google Calendar',
      }),
    )

    const countdown = screen.getByLabelText(/Faltan/)
    const reminder = screen.getByRole('button', {
      name: 'Agregar recordatorio a Google Calendar',
    })
    expect(
      countdown.compareDocumentPosition(reminder) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()

    const call = openSpy.mock.calls[0]
    if (!call || typeof call[0] !== 'string') {
      throw new Error('No se abrió el enlace de Google Calendar')
    }

    const [url, target, features] = call
    const params = new URL(url).searchParams
    const [start, end] = params.get('dates')?.split('/') ?? []

    expect(url).toContain('https://calendar.google.com/calendar/render?')
    expect(target).toBe('_blank')
    expect(features).toContain('noopener')
    expect(params.get('action')).toBe('TEMPLATE')
    expect(params.get('text')).toBe(
      'Abrir la Carta Cápsula del Tiempo de Joss',
    )
    expect(start).toBe(
      GIFT_24_UNLOCK_AT.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''),
    )
    expect(end).toBe(
      new Date(GIFT_24_UNLOCK_AT.getTime() + 30 * 60 * 1000)
        .toISOString()
        .replace(/[-:]/g, '')
        .replace(/\.\d{3}/, ''),
    )
  })

  it('permite descargar la carta después de abrir la cápsula', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(GIFT_24_UNLOCK_AT.getTime()))
    renderGift()

    fireEvent.click(
      screen.getByRole('button', { name: GIFT_24_COPY.openAction }),
    )

    let downloadedFileName = ''
    const clickSpy = vi
      .spyOn(HTMLAnchorElement.prototype, 'click')
      .mockImplementation(function (this: HTMLAnchorElement) {
        downloadedFileName = this.download
      })
    fireEvent.click(
      screen.getByRole('button', { name: GIFT_24_COPY.downloadAction }),
    )

    expect(clickSpy).toHaveBeenCalledOnce()
    expect(downloadedFileName).toBe('carta-capsula-del-tiempo-para-joss.txt')
  })

  it('no permite abrir la carta antes de completar la Casilla 23', () => {
    useBirthdayStore.setState({ unlockedUpTo: 23 })
    vi.useFakeTimers()
    vi.setSystemTime(new Date(GIFT_24_UNLOCK_AT.getTime()))
    renderGift()

    expect(screen.getByText(GIFT_24_COPY.waitingForCake)).toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: GIFT_24_COPY.openAction }),
    ).not.toBeInTheDocument()
    expect(useBirthdayStore.getState().openedBoxes).not.toContain(24)
  })

  it('muestra la Casilla 24 como desbloqueada antes de su fecha de apertura', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(GIFT_24_UNLOCK_AT.getTime() - 2_000))
    renderCalendar()

    expect(
      screen.getByRole('link', { name: 'Abrir casilla 24' }),
    ).toHaveAttribute('href', '/regalo/24')
  })
})
