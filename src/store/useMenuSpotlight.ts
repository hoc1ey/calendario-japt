import { create } from 'zustand'

type MenuSpotlightStore = {
  isOpen: boolean
  openSpotlight: () => void
  closeSpotlight: () => void
}

export const useMenuSpotlight = create<MenuSpotlightStore>((set) => ({
  isOpen: false,
  openSpotlight: () => set({ isOpen: true }),
  closeSpotlight: () => set({ isOpen: false }),
}))
