import { create } from 'zustand'

type MenuSpotlightStore = {
  isOpen: boolean
  target: 'coupons' | 'passes' | 'vip' | null
  openSpotlight: () => void
  openPassSpotlight: () => void
  openVipSpotlight: () => void
  closeSpotlight: () => void
}

export const useMenuSpotlight = create<MenuSpotlightStore>((set) => ({
  isOpen: false,
  target: null,
  openSpotlight: () => set({ isOpen: true, target: 'coupons' }),
  openPassSpotlight: () => set({ isOpen: true, target: 'passes' }),
  openVipSpotlight: () => set({ isOpen: true, target: 'vip' }),
  closeSpotlight: () => set({ isOpen: false, target: null }),
}))
