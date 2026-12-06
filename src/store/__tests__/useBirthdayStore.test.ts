import { beforeEach, describe, expect, it } from 'vitest'
import { useBirthdayStore } from '../useBirthdayStore'

const STORAGE_KEY = 'anahi-birthday-progress-v1'

describe('useBirthdayStore', () => {
  beforeEach(() => {
    localStorage.clear()
    useBirthdayStore.getState().resetProgress()
  })

  it('desbloquea las casillas en orden hasta la 24', () => {
    expect(useBirthdayStore.getState().openBox(2)).toBe(false)

    for (let box = 1; box <= 24; box += 1) {
      expect(useBirthdayStore.getState().openBox(box)).toBe(true)
    }

    const state = useBirthdayStore.getState()
    expect(state.unlockedUpTo).toBe(24)
    expect(state.openedBoxes).toHaveLength(24)
  })

  it('activa los cupones al abrir la casilla 4', () => {
    const store = useBirthdayStore.getState()

    store.openBox(1)
    store.openBox(2)
    store.openBox(3)
    expect(useBirthdayStore.getState().couponsUnlocked).toBe(false)

    expect(store.openBox(4)).toBe(true)
    expect(useBirthdayStore.getState().couponsUnlocked).toBe(true)
  })

  it('completa el test de personalidad y desbloquea la casilla 4', () => {
    const store = useBirthdayStore.getState()

    store.openBox(1)
    store.openBox(2)
    store.completePersonalityTest([0, 1, 2, 0, 1], 'drama')

    const state = useBirthdayStore.getState()
    expect(state.openedBoxes).toEqual([1, 2, 3])
    expect(state.unlockedUpTo).toBe(4)
    expect(state.gamesProgress.personalityTest).toEqual({
      isCompleted: true,
      resultId: 'drama',
      answers: [0, 1, 2, 0, 1],
    })
  })

  it('marca abierta la casilla 7 sin desbloquear el Regalo 8 hasta completar el crucigrama', () => {
    const store = useBirthdayStore.getState()

    store.markGiftOpened(7)

    let state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(7)
    expect(state.unlockedUpTo).toBe(7)
    expect(state.gamesProgress.crossword.isSolved).toBe(false)

    store.completeCrossword({ '0-3': 'C' })

    state = useBirthdayStore.getState()
    expect(state.unlockedUpTo).toBe(8)
    expect(state.gamesProgress.crossword).toEqual({
      isSolved: true,
      userGrid: { '0-3': 'C' },
    })
  })

  it('marca la casilla 8 y desbloquea el Regalo 9 al completar la ruleta', () => {
    const store = useBirthdayStore.getState()

    store.markGiftOpened(8)

    let state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(8)
    expect(state.unlockedUpTo).toBe(8)

    store.completeDecisionWheel()

    state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(8)
    expect(state.unlockedUpTo).toBe(9)

    const persisted = JSON.parse(
      localStorage.getItem(STORAGE_KEY) ?? '{}',
    ) as {
      state?: { openedBoxes?: number[]; unlockedUpTo?: number }
    }

    expect(persisted.state?.openedBoxes).toContain(8)
    expect(persisted.state?.unlockedUpTo).toBe(9)
  })

  it('marca la casilla 9 y desbloquea el Regalo 10 al romper la galleta', () => {
    const store = useBirthdayStore.getState()

    store.markGiftOpened(9)

    let state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(9)
    expect(state.unlockedUpTo).toBe(9)
    expect(state.gamesProgress.fortuneCookie.isCracked).toBe(false)

    store.completeFortuneCookie('Una fortuna de prueba')

    state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(9)
    expect(state.unlockedUpTo).toBe(10)
    expect(state.gamesProgress.fortuneCookie).toEqual({
      isCracked: true,
      message: 'Una fortuna de prueba',
    })

    const persisted = JSON.parse(
      localStorage.getItem(STORAGE_KEY) ?? '{}',
    ) as {
      state?: {
        unlockedUpTo?: number
        gamesProgress?: { fortuneCookie?: { isCracked?: boolean } }
      }
    }

    expect(persisted.state?.unlockedUpTo).toBe(10)
    expect(persisted.state?.gamesProgress?.fortuneCookie?.isCracked).toBe(
      true,
    )
  })

  it('marca la casilla 11 y desbloquea la 12 al completar el análisis de WhatsApp', () => {
    const store = useBirthdayStore.getState()

    store.markGiftOpened(11)

    let state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(11)
    expect(state.unlockedUpTo).toBe(11)
    expect(state.gamesProgress.whatsappAnalysis.isCompleted).toBe(false)

    store.completeWhatsappAnalysis()

    state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(11)
    expect(state.unlockedUpTo).toBe(12)
    expect(state.gamesProgress.whatsappAnalysis.isCompleted).toBe(true)

    const persisted = JSON.parse(
      localStorage.getItem(STORAGE_KEY) ?? '{}',
    ) as {
      state?: {
        unlockedUpTo?: number
        gamesProgress?: { whatsappAnalysis?: { isCompleted?: boolean } }
      }
    }

    expect(persisted.state?.unlockedUpTo).toBe(12)
    expect(
      persisted.state?.gamesProgress?.whatsappAnalysis?.isCompleted,
    ).toBe(true)
  })

  it('marca la casilla 12 y desbloquea la 13 al visitar el buzón de voz', () => {
    const store = useBirthdayStore.getState()

    store.markGiftVisited(12)

    const state = useBirthdayStore.getState()
    expect(state.openedBoxes).toContain(12)
    expect(state.unlockedUpTo).toBe(13)

    const persisted = JSON.parse(
      localStorage.getItem(STORAGE_KEY) ?? '{}',
    ) as {
      state?: { openedBoxes?: number[]; unlockedUpTo?: number }
    }

    expect(persisted.state?.openedBoxes).toContain(12)
    expect(persisted.state?.unlockedUpTo).toBe(13)
  })

  it('persiste y reinicia el rompecabezas', () => {
    useBirthdayStore
      .getState()
      .updatePuzzle({ isSolved: true, elapsedTime: 42 })

    expect(
      useBirthdayStore.getState().gamesProgress.puzzle.isSolved,
    ).toBe(true)

    const persisted = JSON.parse(
      localStorage.getItem(STORAGE_KEY) ?? '{}',
    ) as {
      state?: {
        gamesProgress?: { puzzle?: { isSolved?: boolean } }
      }
    }

    expect(persisted.state?.gamesProgress?.puzzle?.isSolved).toBe(true)

    useBirthdayStore.getState().resetPuzzle()

    expect(
      useBirthdayStore.getState().gamesProgress.puzzle.isSolved,
    ).toBe(false)
    expect(
      useBirthdayStore.getState().gamesProgress.puzzle.elapsedTime,
    ).toBeUndefined()
  })

  it('desbloquea la biblioteca musical, evita duplicados y controla el spotlight', () => {
    const store = useBirthdayStore.getState()

    store.unlockAndAddMusicItem({
      id: 'cancion-6',
      title: 'Nuestra canción',
      type: 'track',
      spotifyUrl: 'https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT9',
      addedFromBox: 6,
      note: 'La melodía que me recuerda a ti.',
    })

    let state = useBirthdayStore.getState()
    expect(state.isMusicLibraryUnlocked).toBe(true)
    expect(state.savedMusicItems).toHaveLength(1)
    expect(state.hasSeenMusicLibrarySpotlight).toBe(false)
    expect(state.hasVisitedMusicLibrary).toBe(false)

    state.unlockAndAddMusicItem({
      id: 'cancion-6',
      title: 'Título repetido',
      type: 'track',
      spotifyUrl: 'https://open.spotify.com/track/otro',
      addedFromBox: 6,
    })

    state = useBirthdayStore.getState()
    expect(state.savedMusicItems).toHaveLength(1)
    expect(state.savedMusicItems[0].title).toBe('Nuestra canción')

    state.dismissMusicLibrarySpotlight()
    expect(useBirthdayStore.getState().hasSeenMusicLibrarySpotlight).toBe(true)

    state.markMusicLibraryVisited()
    expect(useBirthdayStore.getState().hasVisitedMusicLibrary).toBe(true)

    const persisted = JSON.parse(
      localStorage.getItem(STORAGE_KEY) ?? '{}',
    ) as {
      state?: {
        isMusicLibraryUnlocked?: boolean
        savedMusicItems?: unknown[]
      }
    }

    expect(persisted.state?.isMusicLibraryUnlocked).toBe(true)
    expect(persisted.state?.savedMusicItems).toHaveLength(1)
  })

  it('reinicia también los estados de la biblioteca musical', () => {
    useBirthdayStore.getState().unlockAndAddMusicItem({
      id: 'cancion-6',
      title: 'Nuestra canción',
      type: 'track',
      spotifyUrl: 'https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT9',
      addedFromBox: 6,
    })
    useBirthdayStore.getState().dismissMusicLibrarySpotlight()
    useBirthdayStore.getState().markMusicLibraryVisited()

    useBirthdayStore.getState().resetProgress()

    const state = useBirthdayStore.getState()
    expect(state.isMusicLibraryUnlocked).toBe(false)
    expect(state.hasSeenMusicLibrarySpotlight).toBe(false)
    expect(state.hasVisitedMusicLibrary).toBe(false)
    expect(state.savedMusicItems).toEqual([])
  })
})
