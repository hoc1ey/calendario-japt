import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const TOTAL_BOXES = 24
export const COUPON_BOXES: readonly number[] = [4, 14, 21]

export type GameProgress = {
  puzzle: { isSolved: boolean; elapsedTime?: number }
  crossword: { isSolved: boolean; userGrid: Record<string, string> }
  personalityTest: { isCompleted: boolean; resultId: string | null; answers: number[] }
  fortuneCookie: { isCracked: boolean; message: string }
  outfitTrivia: { isCompleted: boolean; score: number }
  whatsappAnalysis: { isCompleted: boolean }
}

export type CouponItem = {
  id: string
  boxNumber: number
  title: string
  subtitle: string
  place: string
  description: string
  imageUrl: string
  unlockedAt: string
  code: string
}

export type MusicItem = {
  id: string
  title: string
  type: 'track' | 'playlist'
  spotifyUrl: string
  addedFromBox: number
  note?: string
}

type BirthdayStore = {
  unlockedUpTo: number
  openedBoxes: number[]
  couponsUnlocked: boolean
  unlockedCoupons: CouponItem[]
  redeemedCoupons: string[]
  isMusicLibraryUnlocked: boolean
  hasSeenMusicLibrarySpotlight: boolean
  hasVisitedMusicLibrary: boolean
  savedMusicItems: MusicItem[]
  gamesProgress: GameProgress
  openBox: (boxNumber: number) => boolean
  markGiftVisited: (boxNumber: number) => void
  markGiftOpened: (boxNumber: number) => void
  completeCrossword: (userGrid: Record<string, string>) => void
  completeDecisionWheel: () => void
  completeFortuneCookie: (message: string) => void
  completeWhatsappAnalysis: () => void
  completeSuperheroTest: () => void
  completeConfidentialFile: () => void
  addCoupon: (coupon: CouponItem) => void
  redeemCoupon: (couponId: string) => void
  unlockAndAddMusicItem: (item: MusicItem) => void
  dismissMusicLibrarySpotlight: () => void
  markMusicLibraryVisited: () => void
  updatePuzzle: (progress: Partial<GameProgress['puzzle']>) => void
  updateCrossword: (progress: Partial<GameProgress['crossword']>) => void
  updatePersonalityTest: (progress: Partial<GameProgress['personalityTest']>) => void
  completePersonalityTest: (answers: number[], resultId: string) => void
  updateFortuneCookie: (progress: Partial<GameProgress['fortuneCookie']>) => void
  updateOutfitTrivia: (progress: Partial<GameProgress['outfitTrivia']>) => void
  resetPuzzle: () => void
  resetCrossword: () => void
  resetProgress: () => void
}

const createInitialGamesProgress = (): GameProgress => ({
  puzzle: { isSolved: false },
  crossword: { isSolved: false, userGrid: {} },
  personalityTest: { isCompleted: false, resultId: null, answers: [] },
  fortuneCookie: { isCracked: false, message: '' },
  outfitTrivia: { isCompleted: false, score: 0 },
  whatsappAnalysis: { isCompleted: false },
})

export const useBirthdayStore = create<BirthdayStore>()(
  persist(
    (set, get) => ({
      unlockedUpTo: 1,
      openedBoxes: [],
      couponsUnlocked: false,
      unlockedCoupons: [],
      redeemedCoupons: [],
      isMusicLibraryUnlocked: false,
      hasSeenMusicLibrarySpotlight: false,
      hasVisitedMusicLibrary: false,
      savedMusicItems: [],
      gamesProgress: createInitialGamesProgress(),
      openBox: (boxNumber) => {
        const { unlockedUpTo, openedBoxes } = get()

        if (
          !Number.isInteger(boxNumber) ||
          boxNumber < 1 ||
          boxNumber > TOTAL_BOXES ||
          boxNumber > unlockedUpTo
        ) {
          return false
        }

        set({
          openedBoxes: openedBoxes.includes(boxNumber)
            ? openedBoxes
            : [...openedBoxes, boxNumber].sort((a, b) => a - b),
          unlockedUpTo: Math.min(
            TOTAL_BOXES,
            Math.max(unlockedUpTo, boxNumber + 1),
          ),
          couponsUnlocked: get().couponsUnlocked || boxNumber === 4,
        })

        return true
      },
      markGiftVisited: (boxNumber) => {
        if (
          !Number.isInteger(boxNumber) ||
          boxNumber < 1 ||
          boxNumber > TOTAL_BOXES
        ) {
          return
        }

        set((state) => ({
          openedBoxes: state.openedBoxes.includes(boxNumber)
            ? state.openedBoxes
            : [...state.openedBoxes, boxNumber].sort((a, b) => a - b),
          unlockedUpTo: Math.min(
            TOTAL_BOXES,
            Math.max(state.unlockedUpTo, boxNumber + 1),
          ),
          couponsUnlocked:
            state.couponsUnlocked ||
            COUPON_BOXES.includes(boxNumber),
        }))
      },
      markGiftOpened: (boxNumber) => {
        if (
          !Number.isInteger(boxNumber) ||
          boxNumber < 1 ||
          boxNumber > TOTAL_BOXES
        ) {
          return
        }

        set((state) => ({
          openedBoxes: state.openedBoxes.includes(boxNumber)
            ? state.openedBoxes
            : [...state.openedBoxes, boxNumber].sort((a, b) => a - b),
          unlockedUpTo: Math.min(
            TOTAL_BOXES,
            Math.max(state.unlockedUpTo, boxNumber),
          ),
        }))
      },
      completeCrossword: (userGrid) =>
        set((state) => ({
          openedBoxes: state.openedBoxes.includes(7)
            ? state.openedBoxes
            : [...state.openedBoxes, 7].sort((a, b) => a - b),
          unlockedUpTo: Math.min(
            TOTAL_BOXES,
            Math.max(state.unlockedUpTo, 8),
          ),
          gamesProgress: {
            ...state.gamesProgress,
            crossword: { isSolved: true, userGrid },
          },
        })),
      completeDecisionWheel: () =>
        set((state) => ({
          openedBoxes: state.openedBoxes.includes(8)
            ? state.openedBoxes
            : [...state.openedBoxes, 8].sort((a, b) => a - b),
          unlockedUpTo: Math.min(
            TOTAL_BOXES,
            Math.max(state.unlockedUpTo, 9),
          ),
        })),
      completeFortuneCookie: (message) =>
        set((state) => ({
          openedBoxes: state.openedBoxes.includes(9)
            ? state.openedBoxes
            : [...state.openedBoxes, 9].sort((a, b) => a - b),
          unlockedUpTo: Math.min(
            TOTAL_BOXES,
            Math.max(state.unlockedUpTo, 10),
          ),
          gamesProgress: {
            ...state.gamesProgress,
            fortuneCookie: { isCracked: true, message },
          },
        })),
      completeWhatsappAnalysis: () =>
        set((state) => ({
          openedBoxes: state.openedBoxes.includes(11)
            ? state.openedBoxes
            : [...state.openedBoxes, 11].sort((a, b) => a - b),
          unlockedUpTo: Math.min(
            TOTAL_BOXES,
            Math.max(state.unlockedUpTo, 12),
          ),
          gamesProgress: {
            ...state.gamesProgress,
            whatsappAnalysis: { isCompleted: true },
          },
        })),
      completeSuperheroTest: () =>
        set((state) => ({
          openedBoxes: state.openedBoxes.includes(15)
            ? state.openedBoxes
            : [...state.openedBoxes, 15].sort((a, b) => a - b),
          unlockedUpTo: Math.min(
            TOTAL_BOXES,
            Math.max(state.unlockedUpTo, 16),
          ),
        })),
      completeConfidentialFile: () =>
        set((state) => ({
          openedBoxes: state.openedBoxes.includes(17)
            ? state.openedBoxes
            : [...state.openedBoxes, 17].sort((a, b) => a - b),
          unlockedUpTo: Math.min(
            TOTAL_BOXES,
            Math.max(state.unlockedUpTo, 18),
          ),
        })),
      addCoupon: (coupon) =>
        set((state) => ({
          couponsUnlocked: true,
          unlockedCoupons: state.unlockedCoupons.some(
            (stored) => stored.id === coupon.id,
          )
            ? state.unlockedCoupons
            : [...state.unlockedCoupons, coupon],
          openedBoxes: state.openedBoxes.includes(coupon.boxNumber)
            ? state.openedBoxes
            : [...state.openedBoxes, coupon.boxNumber].sort((a, b) => a - b),
          unlockedUpTo: Math.min(
            TOTAL_BOXES,
            Math.max(state.unlockedUpTo, coupon.boxNumber + 1),
          ),
        })),
      redeemCoupon: (couponId) =>
        set((state) => ({
          redeemedCoupons: state.redeemedCoupons.includes(couponId)
            ? state.redeemedCoupons
            : [...state.redeemedCoupons, couponId],
        })),
      unlockAndAddMusicItem: (item) =>
        set((state) => ({
          isMusicLibraryUnlocked: true,
          savedMusicItems: state.savedMusicItems.some(
            (saved) => saved.id === item.id,
          )
            ? state.savedMusicItems
            : [...state.savedMusicItems, item],
        })),
      dismissMusicLibrarySpotlight: () =>
        set({ hasSeenMusicLibrarySpotlight: true }),
      markMusicLibraryVisited: () => set({ hasVisitedMusicLibrary: true }),
      updatePuzzle: (progress) =>
        set((state) => ({
          gamesProgress: {
            ...state.gamesProgress,
            puzzle: { ...state.gamesProgress.puzzle, ...progress },
          },
        })),
      updateCrossword: (progress) =>
        set((state) => ({
          gamesProgress: {
            ...state.gamesProgress,
            crossword: { ...state.gamesProgress.crossword, ...progress },
          },
        })),
      updatePersonalityTest: (progress) =>
        set((state) => ({
          gamesProgress: {
            ...state.gamesProgress,
            personalityTest: {
              ...state.gamesProgress.personalityTest,
              ...progress,
            },
          },
        })),
      completePersonalityTest: (answers, resultId) =>
        set((state) => ({
          openedBoxes: state.openedBoxes.includes(3)
            ? state.openedBoxes
            : [...state.openedBoxes, 3].sort((a, b) => a - b),
          unlockedUpTo: Math.max(state.unlockedUpTo, 4),
          gamesProgress: {
            ...state.gamesProgress,
            personalityTest: {
              isCompleted: true,
              resultId,
              answers,
            },
          },
        })),
      updateFortuneCookie: (progress) =>
        set((state) => ({
          gamesProgress: {
            ...state.gamesProgress,
            fortuneCookie: {
              ...state.gamesProgress.fortuneCookie,
              ...progress,
            },
          },
        })),
      updateOutfitTrivia: (progress) =>
        set((state) => ({
          gamesProgress: {
            ...state.gamesProgress,
            outfitTrivia: {
              ...state.gamesProgress.outfitTrivia,
              ...progress,
            },
          },
        })),
      resetPuzzle: () =>
        set((state) => ({
          gamesProgress: {
            ...state.gamesProgress,
            puzzle: { isSolved: false },
          },
        })),
      resetCrossword: () =>
        set((state) => ({
          gamesProgress: {
            ...state.gamesProgress,
            crossword: { isSolved: false, userGrid: {} },
          },
        })),
      resetProgress: () =>
        set({
          unlockedUpTo: 1,
          openedBoxes: [],
          couponsUnlocked: false,
          unlockedCoupons: [],
          redeemedCoupons: [],
          isMusicLibraryUnlocked: false,
          hasSeenMusicLibrarySpotlight: false,
          hasVisitedMusicLibrary: false,
          savedMusicItems: [],
          gamesProgress: createInitialGamesProgress(),
        }),
    }),
    {
      name: 'anahi-birthday-progress-v1',
      version: 1,
    },
  ),
)
