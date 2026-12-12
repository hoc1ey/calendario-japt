import { act, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../../App'
import { createMasterPass } from '../../data/masterPass'
import { useBirthdayStore } from '../../store/useBirthdayStore'

vi.mock('../../utils/confetti', () => ({
  celebrate: vi.fn(),
  BIRTHDAY_CONFETTI_COLORS: ['#D49A9E', '#EED6D8', '#C86D7C', '#FAF5F6'],
}))

function renderApp(initialEntry: string) {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <App />
    </MemoryRouter>,
  )
}

describe('Navegación con menú lateral', () => {
  beforeEach(() => {
    localStorage.clear()
    useBirthdayStore.getState().resetProgress()
  })

  it.each(['/inicio', '/calendario', '/regalo/1', '/regalo/2'])(
    'muestra el botón de menú y no pestañas fijas en %s',
    (route) => {
      renderApp(route)

      expect(
        screen.getByRole('button', { name: /abrir menú/i }),
      ).toBeInTheDocument()
      expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
    },
  )

  it('despliega el panel con Inicio y Calendario y se cierra al navegar', async () => {
    const user = userEvent.setup()
    renderApp('/inicio')

    await user.click(screen.getByRole('button', { name: /abrir menú/i }))

    const drawer = await screen.findByRole('dialog', {
      name: /menú de navegación/i,
    })

    expect(within(drawer).getByText(/feliz cumpleaños, joss/i)).toBeInTheDocument()
    expect(within(drawer).getByText(/edición 24 años/i)).toBeInTheDocument()

    const inicioLink = within(drawer).getByRole('link', {
      name: /^inicio$/i,
    })
    const calendarioLink = within(drawer).getByRole('link', {
      name: /calendario/i,
    })

    expect(inicioLink).toHaveAttribute('href', '/inicio')
    expect(calendarioLink).toHaveAttribute('href', '/calendario')
    expect(calendarioLink).toHaveTextContent(/\d+\/24/)

    await user.click(calendarioLink)

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /tu calendario de 24 casillas/i,
      }),
    ).toBeInTheDocument()

    await waitFor(() =>
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument(),
    )
  })

  it('oculta Cupones sin desbloquear y lo muestra con contador al desbloquear', async () => {
    const user = userEvent.setup()
    renderApp('/inicio')

    await user.click(screen.getByRole('button', { name: /abrir menú/i }))
    const drawer = await screen.findByRole('dialog', {
      name: /menú de navegación/i,
    })

    expect(
      within(drawer).queryByRole('link', { name: /cupones/i }),
    ).not.toBeInTheDocument()

    act(() => {
      useBirthdayStore.setState({
        couponsUnlocked: true,
        openedBoxes: [1, 4],
      })
    })

    const couponsLink = await within(drawer).findByRole('link', {
      name: /mis cupones/i,
    })
    expect(couponsLink).toHaveAttribute('href', '/cupones')
    expect(couponsLink).toHaveTextContent('1')
  })

  it('muestra Mis Pases en el menú solo después de agregar un pase', async () => {
    const user = userEvent.setup()
    renderApp('/inicio')

    await user.click(screen.getByRole('button', { name: /abrir menú/i }))
    const drawer = await screen.findByRole('dialog', {
      name: /menú de navegación/i,
    })

    expect(
      within(drawer).queryByRole('link', { name: /mis pases/i }),
    ).not.toBeInTheDocument()

    act(() => {
      useBirthdayStore.getState().addPass(createMasterPass())
    })

    const passesLink = await within(drawer).findByRole('link', {
      name: /mis pases/i,
    })
    expect(passesLink).toHaveAttribute('href', '/pases')
    expect(passesLink).toHaveTextContent('1')
  })

  it('solo muestra la Credencial VIP cuando la casilla 1 está abierta', async () => {
    const user = userEvent.setup()
    renderApp('/inicio')

    await user.click(screen.getByRole('button', { name: /abrir menú/i }))
    const drawer = await screen.findByRole('dialog', {
      name: /menú de navegación/i,
    })

    expect(
      within(drawer).queryByRole('link', { name: /credencial vip/i }),
    ).not.toBeInTheDocument()

    act(() => {
      useBirthdayStore.setState({ openedBoxes: [1] })
    })

    const vipLink = await within(drawer).findByRole('link', {
      name: /credencial vip/i,
    })
    expect(vipLink).toHaveAttribute('href', '/regalo/1')
  })

  it('cierra el panel con el botón de cerrar', async () => {
    const user = userEvent.setup()
    renderApp('/inicio')

    await user.click(screen.getByRole('button', { name: /abrir menú/i }))
    await screen.findByRole('dialog', { name: /menú de navegación/i })

    await user.click(screen.getByRole('button', { name: /cerrar menú/i }))

    await waitFor(() =>
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument(),
    )
  })
})
