import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Link, MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ScrollToTop } from '../ScrollToTop'

function TestRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route
          path="/inicio"
          element={<Link to="/calendario">Ir al calendario</Link>}
        />
        <Route path="/calendario" element={<p>Calendario</p>} />
      </Routes>
    </>
  )
}

describe('ScrollToTop', () => {
  beforeEach(() => {
    vi.mocked(window.scrollTo).mockClear()
  })

  it('sube al inicio al entrar a una página y al navegar a otra', async () => {
    const user = userEvent.setup()

    render(
      <MemoryRouter initialEntries={['/inicio']}>
        <TestRoutes />
      </MemoryRouter>,
    )

    expect(window.scrollTo).toHaveBeenCalledTimes(1)
    expect(window.scrollTo).toHaveBeenLastCalledWith({
      top: 0,
      left: 0,
      behavior: 'smooth',
    })

    await user.click(
      screen.getByRole('link', { name: /ir al calendario/i }),
    )

    expect(window.scrollTo).toHaveBeenCalledTimes(2)
    expect(window.scrollTo).toHaveBeenLastCalledWith({
      top: 0,
      left: 0,
      behavior: 'smooth',
    })
  })
})
