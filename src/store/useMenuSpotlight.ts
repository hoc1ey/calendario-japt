import { create } from 'zustand'

type MenuSpotlightStore = {
  isOpen: boolean
  target: 'coupons' | 'passes' | null
  openSpotlight: () => void
  openPassSpotlight: () => void
  closeSpotlight: () => void
}

export const useMenuSpotlight = create<MenuSpotlightStore>((set) => ({
  isOpen: false,
  target: null,
  openSpotlight: () => set({ isOpen: true, target: 'coupons' }),
  openPassSpotlight: () => set({ isOpen: true, target: 'passes' }),
  closeSpotlight: () => set({ isOpen: false, target: null }),
}))
