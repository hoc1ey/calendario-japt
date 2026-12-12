import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../../App'
import { useBirthdayStore } from '../../store/useBirthdayStore'

vi.mock('../../utils/confetti', () => ({
  celebrate: vi.fn(),
  BIRTHDAY_CONFETTI_COLORS: ['#D49A9E', '#EED6D8', '#C86D7C', '#FAF5F6'],
}))

function renderCalendar() {
  return render(
    <MemoryRouter initialEntries={['/calendario']}>
      <App />
    </MemoryRouter>,
  )
}

describe('Calendario — casillas jugables', () => {
  beforeEach(() => {
    localStorage.clear()
    useBirthdayStore.getState().resetProgress()
  })

  it('mantiene la casilla 2 bloqueada hasta abrir la primera', () => {
    renderCalendar()

    expect(
      screen.getByRole('link', { name: /abrir casilla 1/i }),
    ).toHaveAttribute('href', '/regalo/1')
    expect(
      screen.queryByRole('link', { name: /abrir casilla 2/i }),
    ).not.toBeInTheDocument()
    expect(screen.getByText(/casilla 2 bloqueada/i)).toBeInTheDocument()
    expect(
      screen.getByText(/la casilla 1 ya está lista/i),
    ).toBeInTheDocument()
  })

  it('expone la casilla 2 al desbloquearse y abre la historia', async () => {
    const user = userEvent.setup()
    renderCalendar()

    act(() =>
      useBirthdayStore.setState({ openedBoxes: [1], unlockedUpTo: 2 }),
    )

    expect(
      await screen.findByText(/la casilla 2 ya está desbloqueada/i),
    ).toBeInTheDocument()

    const boxTwo = screen.getByRole('link', { name: /abrir casilla 2/i })
    expect(boxTwo).toHaveAttribute('href', '/regalo/2')

    await user.click(boxTwo)

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /la primera vez que te vi/i,
      }),
    ).toBeInTheDocument()
    expect(useBirthdayStore.getState().openedBoxes).toContain(2)
  })

  it('expone la casilla 3 al desbloquearse y abre el test sin marcarla', async () => {
    const user = userEvent.setup()
    renderCalendar()

    act(() =>
      useBirthdayStore.setState({
        openedBoxes: [1, 2],
        unlockedUpTo: 3,
      }),
    )

    expect(
      await screen.findByText(/la casilla 3 ya está desbloqueada/i),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: /volver a abrir casilla 2/i }),
    ).toHaveAttribute('href', '/regalo/2')

    const boxThree = screen.getByRole('link', { name: /abrir casilla 3/i })
    expect(boxThree).toHaveAttribute('href', '/regalo/3')

    await user.click(boxThree)

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /test científico de personalidad/i,
      }),
    ).toBeInTheDocument()
    expect(useBirthdayStore.getState().openedBoxes).not.toContain(3)
  })

  it('permite repetir el test cuando las tres casillas están abiertas', () => {
    renderCalendar()

    act(() =>
      useBirthdayStore.setState({
        openedBoxes: [1, 2, 3],
        unlockedUpTo: 4,
      }),
    )

    expect(
      screen.getByRole('link', { name: /volver a abrir casilla 3/i }),
    ).toHaveAttribute('href', '/regalo/3')
    expect(
      screen.getByRole('link', { name: /repetir el test científico/i }),
    ).toHaveAttribute('href', '/regalo/3')
    expect(screen.getByText(/tres casillas abiertas/i)).toBeInTheDocument()
  })

  it('abre el Pase Maestro de la casilla 10 y desbloquea la 11', async () => {
    const user = userEvent.setup()
    renderCalendar()

    act(() =>
      useBirthdayStore.setState({
        openedBoxes: [1, 2, 3, 4, 5, 6, 7, 8, 9],
        unlockedUpTo: 10,
      }),
    )

    const boxTen = screen.getByRole('link', { name: /^abrir casilla 10$/i })
    expect(boxTen).toHaveAttribute('href', '/regalo/10')

    await user.click(boxTen)

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /pase vitalicio de sinceridad y cero malentendidos/i,
      }),
    ).toBeInTheDocument()

    const state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(10)
    expect(state.unlockedUpTo).toBe(11)
  })

  it('abre las ideas de tatuajes de la casilla 20 y desbloquea la 21', async () => {
    const user = userEvent.setup()
    renderCalendar()

    act(() =>
      useBirthdayStore.setState({
        openedBoxes: Array.from({ length: 19 }, (_, index) => index + 1),
        unlockedUpTo: 20,
      }),
    )

    const boxTwenty = screen.getByRole('link', {
      name: /^abrir casilla 20$/i,
    })
    expect(boxTwenty).toHaveAttribute('href', '/regalo/20')

    await user.click(boxTwenty)

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /ideas de tatuajes basadas en tus gatitos/i,
      }),
    ).toBeInTheDocument()

    const state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(20)
    expect(state.unlockedUpTo).toBe(21)
  })

  it('expone la casilla 11 al desbloquearse y abre el análisis sin adelantar la 12', async () => {
    const user = userEvent.setup()
    renderCalendar()

    act(() =>
      useBirthdayStore.setState({
        openedBoxes: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        unlockedUpTo: 11,
      }),
    )

    expect(
      await screen.findByText(/la casilla 11 está desbloqueada/i),
    ).toBeInTheDocument()

    const boxEleven = screen.getByRole('link', {
      name: /^abrir casilla 11$/i,
    })
    expect(boxEleven).toHaveAttribute('href', '/regalo/11')

    await user.click(boxEleven)

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /¿quién ganó el chat\?/i,
      }),
    ).toBeInTheDocument()

    const state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(11)
    expect(state.unlockedUpTo).toBe(11)
  })

  it('expone la casilla 12 al desbloquearse y abre el buzón de voz', async () => {
    const user = userEvent.setup()
    renderCalendar()

    act(() =>
      useBirthdayStore.setState({
        openedBoxes: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
        unlockedUpTo: 12,
      }),
    )

    expect(
      await screen.findByText(/la casilla 12 está desbloqueada/i),
    ).toBeInTheDocument()

    const boxTwelve = screen.getByRole('link', {
      name: /^abrir casilla 12$/i,
    })
    expect(boxTwelve).toHaveAttribute('href', '/regalo/12')

    await user.click(boxTwelve)

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /mensajes en tu buzón/i,
      }),
    ).toBeInTheDocument()

    const state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(12)
    expect(state.unlockedUpTo).toBe(13)
  })
})
