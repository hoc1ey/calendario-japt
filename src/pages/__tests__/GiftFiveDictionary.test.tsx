import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import App from '../../App'
import { josselynDictionary } from '../../data/josselynDictionary'
import { useBirthdayStore } from '../../store/useBirthdayStore'

function renderGift() {
  return render(
    <MemoryRouter initialEntries={['/regalo/5']}>
      <App />
    </MemoryRouter>,
  )
}

describe('Regalo 5 — Diccionario Oficial de Josselyn', () => {
  beforeEach(() => {
    localStorage.clear()
    useBirthdayStore.getState().resetProgress()
  })

  it('renderiza el título y las 15 expresiones con traducción real y ejemplo', () => {
    renderGift()

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /diccionario oficial de josselyn/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/edición especial • guía de traducción/i),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        /manual de supervivencia y traducción simultánea para entender lo que realmente dice/i,
      ),
    ).toBeInTheDocument()

    expect(screen.getAllByRole('article')).toHaveLength(15)

    for (const entry of josselynDictionary) {
      const card = screen.getByRole('article', { name: entry.expression })

      expect(
        within(card).getByRole('heading', {
          level: 2,
          name: entry.expression,
        }),
      ).toBeInTheDocument()
      expect(within(card).getByText(entry.phonetic)).toBeInTheDocument()
      expect(within(card).getByText(entry.realMeaning)).toBeInTheDocument()
      expect(card).toHaveTextContent(entry.example)
      expect(card).toHaveTextContent(entry.category)
      expect(
        within(card).getByRole('img', {
          name: `Nivel de drama: ${entry.danger} de 5`,
        }),
      ).toBeInTheDocument()
    }

    expect(document.body.textContent).not.toMatch(
      /\p{Extended_Pictographic}/u,
    )
  })

  it('filtra por búsqueda y categoría, y muestra un mensaje sin coincidencias', async () => {
    const user = userEvent.setup()
    renderGift()
    const search = screen.getByPlaceholderText(
      /buscar expresión \(ej\. me caes mal, odioso, yaaamm\)/i,
    )

    await user.type(search, 'odioso')
    expect(screen.getAllByRole('article')).toHaveLength(1)
    expect(
      screen.getByRole('article', { name: /odioso \/ groserote/i }),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /limpiar búsqueda/i }))
    await user.type(search, 'cascanueces')
    expect(screen.getAllByRole('article')).toHaveLength(1)
    expect(
      screen.getByRole('article', {
        name: /solo por existir y alegrar tu vida\. de nada\./i,
      }),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /limpiar búsqueda/i }))
    await user.click(
      screen.getByRole('button', { name: /^modo oficina$/i }),
    )

    expect(screen.getAllByRole('article')).toHaveLength(2)
    expect(
      screen.getByRole('article', {
        name: /estimado \/ estimado amiguito/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('article', { name: /ing, ¿qué procede\?/i }),
    ).toBeInTheDocument()

    await user.type(search, 'unicornio')
    expect(screen.queryAllByRole('article')).toHaveLength(0)
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /no encontramos esa expresión en el archivo/i,
      }),
    ).toBeInTheDocument()

    await user.click(
      screen.getByRole('button', { name: /mostrar las 15 expresiones/i }),
    )
    expect(screen.getAllByRole('article')).toHaveLength(15)
    expect(search).toHaveValue('')
  })

  it('marca la casilla 5 como abierta y desbloquea la casilla 6 al entrar', async () => {
    renderGift()

    await waitFor(() => {
      const state = useBirthdayStore.getState()
      expect(state.openedBoxes).toContain(5)
      expect(state.unlockedUpTo).toBe(6)
    })

    const persisted = JSON.parse(
      localStorage.getItem('anahi-birthday-progress-v1') ?? '{}',
    ) as {
      state?: { openedBoxes?: number[]; unlockedUpTo?: number }
    }

    expect(persisted.state?.openedBoxes).toContain(5)
    expect(persisted.state?.unlockedUpTo).toBe(6)
  })

  it('permite ocultar la traducción real, marcar favoritas y sortear una frase', async () => {
    const user = userEvent.setup()
    renderGift()

    const firstCard = screen.getByRole('article', {
      name: /me caes mal \/ te caigo re mal/i,
    })

    await user.click(
      within(firstCard).getByRole('button', {
        name: /ocultar traducción real de me caes mal/i,
      }),
    )
    expect(
      within(firstCard).getByText(/traducción archivada por seguridad emocional/i),
    ).toBeInTheDocument()

    await user.click(
      within(firstCard).getByRole('button', {
        name: /revelar traducción real de me caes mal/i,
      }),
    )
    expect(
      within(firstCard).getByText(
        /me caes súper bien y me divierte mucho hablar contigo/i,
      ),
    ).toBeInTheDocument()

    const favorite = within(firstCard).getByRole('button', {
      name: /guardar me caes mal \/ te caigo re mal en favoritos/i,
    })
    await user.click(favorite)

    expect(favorite).toHaveAttribute('aria-pressed', 'true')
    expect(
      JSON.parse(localStorage.getItem('anahi-josselyn-favorites-v1') ?? '[]'),
    ).toContain('me-caes-mal')

    await user.click(
      screen.getByRole('button', {
        name: /sacar frase aleatoria de josselyn/i,
      }),
    )

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /generador de excusas/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.queryByText(/presiona el botón y el diccionario elegirá/i),
    ).not.toBeInTheDocument()
  })
})
