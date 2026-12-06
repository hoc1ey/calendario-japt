import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../../App'
import { useBirthdayStore } from '../../store/useBirthdayStore'
import type { BeforeInstallPromptEvent } from '../../utils/pwaInstall'

vi.mock('../../utils/confetti', () => ({
  celebrate: vi.fn(),
  BIRTHDAY_CONFETTI_COLORS: ['#D49A9E', '#EED6D8', '#C86D7C', '#FAF5F6'],
}))

function renderApp(initialEntry = '/inicio') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <App />
    </MemoryRouter>,
  )
}

function createInstallPromptEvent(
  outcome: 'accepted' | 'dismissed' = 'accepted',
) {
  const prompt = vi.fn().mockResolvedValue(undefined)
  const event = Object.assign(
    new Event('beforeinstallprompt', { cancelable: true }),
    {
      platforms: ['web'],
      prompt,
      userChoice: Promise.resolve({ outcome, platform: 'web' }),
    },
  ) as BeforeInstallPromptEvent

  return { event, prompt }
}

describe('InicioPage', () => {
  beforeEach(() => {
    localStorage.clear()
    useBirthdayStore.getState().resetProgress()
  })

  it('muestra el saludo de cumpleaños', () => {
    renderApp()

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /feliz cumpleaños, anahí/i,
      }),
    ).toBeInTheDocument()
  })

  it('muestra las reglas del calendario', () => {
    renderApp()

    expect(screen.getByText(/orden estricto/i)).toBeInTheDocument()
    expect(screen.getByText(/progreso guardado/i)).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: /abrir menú/i }),
    ).toBeInTheDocument()
  })

  it('muestra la regla 3 con el botón para instalar la app', () => {
    renderApp()

    expect(screen.getByText(/regla 3/i)).toBeInTheDocument()
    expect(screen.getByText(/te recomiendo instalar la aplicación/i)).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: /instalar/i }),
    ).toBeInTheDocument()
  })

  it('explica cómo instalar la app si el navegador no ofrece el aviso', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.click(screen.getByRole('button', { name: /instalar/i }))

    expect(await screen.findByRole('status')).toHaveTextContent(
      /abre su menú/i,
    )
  })

  it('pregunta al navegador si se puede instalar y confirma el resultado', async () => {
    const user = userEvent.setup()
    const { event, prompt } = createInstallPromptEvent()

    act(() => {
      window.dispatchEvent(event)
    })
    renderApp()

    await user.click(
      screen.getByRole('button', { name: /instalar la aplicación/i }),
    )

    expect(event.defaultPrevented).toBe(true)
    expect(prompt).toHaveBeenCalledTimes(1)
    expect(await screen.findByRole('status')).toHaveTextContent(
      /quedó instalada/i,
    )
  })

  it('oculta la opción Cupones hasta que se desbloquean', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.click(screen.getByRole('button', { name: /abrir menú/i }))
    const drawer = await screen.findByRole('dialog', {
      name: /menú de navegación/i,
    })

    expect(
      within(drawer).queryByRole('link', { name: /cupones/i }),
    ).not.toBeInTheDocument()

    act(() => {
      useBirthdayStore.setState({ couponsUnlocked: true })
    })

    expect(
      await within(drawer).findByRole('link', { name: /mis cupones/i }),
    ).toBeInTheDocument()
  })

  it('navega al calendario al pulsar el CTA', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.click(
      screen.getByRole('button', {
        name: /ir a abrir mi primera casilla/i,
      }),
    )

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /tu calendario de 24 casillas/i,
      }),
    ).toBeInTheDocument()
  })
})
