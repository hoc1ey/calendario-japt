import { act, render, screen, within } from '@testing-library/react'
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

const QUESTION_TITLES = [
  /el incidente del metro en hora pico/i,
  /el secuestro de rocky/i,
  /la multa por demora en whatsapp/i,
  /el veredicto sobre josé/i,
  /la ley del antojo y los regalos/i,
]

function renderGift() {
  return render(
    <MemoryRouter initialEntries={['/regalo/3']}>
      <App />
    </MemoryRouter>,
  )
}

type User = ReturnType<typeof userEvent.setup>

async function chooseOption(user: User, optionIndex: number) {
  const letter = String.fromCharCode(65 + optionIndex)
  await user.click(
    screen.getByRole('button', {
      name: new RegExp(`^opción ${letter}`, 'i'),
    }),
  )
}

async function finishTest(user: User, choices: number[] = [0, 0, 0, 0, 0]) {
  for (let index = 0; index < choices.length; index += 1) {
    await chooseOption(user, choices[index])
    await user.click(
      screen.getByRole('button', {
        name:
          index === choices.length - 1
            ? /analizar respuestas/i
            : /siguiente pregunta/i,
      }),
    )
  }
}

describe('Regalo 3 — Test Científico de Personalidad', () => {
  beforeEach(() => {
    localStorage.clear()
    useBirthdayStore.getState().resetProgress()
    useBirthdayStore.setState({ openedBoxes: [1, 2], unlockedUpTo: 3 })
    vi.mocked(celebrate).mockClear()
  })

  it('muestra las 5 preguntas en orden y no deja avanzar sin elegir', async () => {
    const user = userEvent.setup()
    renderGift()

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /test científico de personalidad/i,
      }),
    ).toBeInTheDocument()

    for (let index = 0; index < QUESTION_TITLES.length; index += 1) {
      expect(
        screen.getByRole('heading', {
          level: 2,
          name: QUESTION_TITLES[index],
        }),
      ).toBeInTheDocument()
      expect(
        screen.getByText(new RegExp(`pregunta ${index + 1} / 5`, 'i')),
      ).toBeInTheDocument()

      const advance = screen.getByRole('button', {
        name:
          index === QUESTION_TITLES.length - 1
            ? /analizar respuestas/i
            : /siguiente pregunta/i,
      })
      expect(advance).toBeDisabled()

      await chooseOption(user, 0)

      expect(advance).toBeEnabled()
      await user.click(advance)
    }

    expect(
      await screen.findByRole('heading', {
        level: 2,
        name: /¡felicidades! eres una niña malcriada y caprichosa/i,
      }),
    ).toBeInTheDocument()
  })

  it('mantiene el diagnóstico fijo al 100% y cambia porcentajes y rasgos según las respuestas', async () => {
    const user = userEvent.setup()
    const first = renderGift()

    await finishTest(user, [0, 0, 0, 0, 0])

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /¡felicidades! eres una niña malcriada y caprichosa/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('progressbar', {
        name: /niña malcriada y caprichosa/i,
      }),
    ).toHaveAttribute('aria-valuenow', '100')
    expect(
      screen.getByRole('progressbar', {
        name: /nivel de drama digno de dorama coreano/i,
      }),
    ).toHaveAttribute('aria-valuenow', '22')
    expect(
      screen.getByText(/talento natural para reírte de las desgracias ajenas/i),
    ).toBeInTheDocument()
    expect(
      screen.queryByText(/reflejos heroicos con tarifa de rescate/i),
    ).not.toBeInTheDocument()

    first.unmount()
    act(() => {
      localStorage.clear()
      useBirthdayStore.getState().resetProgress()
      useBirthdayStore.setState({ openedBoxes: [1, 2], unlockedUpTo: 3 })
    })
    renderGift()

    await finishTest(user, [1, 1, 1, 1, 1])

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /¡felicidades! eres una niña malcriada y caprichosa/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('progressbar', {
        name: /niña malcriada y caprichosa/i,
      }),
    ).toHaveAttribute('aria-valuenow', '100')
    expect(
      screen.getByRole('progressbar', {
        name: /nivel de drama digno de dorama coreano/i,
      }),
    ).toHaveAttribute('aria-valuenow', '48')
    expect(
      screen.getByText(/reflejos heroicos con tarifa de rescate en kinder/i),
    ).toBeInTheDocument()
    expect(
      screen.queryByText(/talento natural para reírte de las desgracias ajenas/i),
    ).not.toBeInTheDocument()
  })

  it('lanza confeti y desbloquea la casilla 4 al terminar el test', async () => {
    const user = userEvent.setup()
    renderGift()

    await finishTest(user, [0, 0, 0, 0, 0])

    expect(celebrate).toHaveBeenCalledTimes(1)

    const state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(3)
    expect(state.openedBoxes).not.toContain(4)
    expect(state.unlockedUpTo).toBe(4)
    expect(state.gamesProgress.personalityTest).toMatchObject({
      isCompleted: true,
      resultId: 'chantaje',
      answers: [0, 0, 0, 0, 0],
    })
  })

  it('abre el modal con el veredicto del peluche y su marco de foto', async () => {
    const user = userEvent.setup()
    renderGift()

    await finishTest(user, [0, 0, 0, 0, 0])

    await user.click(
      screen.getByRole('button', {
        name: /¿crees que este análisis es incorrecto\? presiona aquí para un resultado más certero/i,
      }),
    )

    const dialog = await screen.findByRole('dialog')
    expect(
      within(dialog).getByRole('heading', { name: /seamos honestos/i }),
    ).toBeInTheDocument()
    expect(
      within(dialog).getByText(/no tiene caso negarlo/i),
    ).toBeInTheDocument()
    expect(
      within(dialog).getByText(/foto del peluche \(evidencia irrefutable\)/i),
    ).toBeInTheDocument()
    expect(
      within(dialog).getByText(/tu retrato oficial, sin filtros/i),
    ).toBeInTheDocument()

    await user.click(
      within(dialog).getByRole('link', {
        name: /aceptar mi destino y volver al calendario/i,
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
