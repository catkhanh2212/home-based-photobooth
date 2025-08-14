import { create } from 'zustand'

type NavState = {
  nav: string,
  setNav: (nav: string) => void
}

export const useNavStore = create<NavState>((set) => ({
  nav: '',
  setNav: (selected) => set({ nav: selected })
}))
