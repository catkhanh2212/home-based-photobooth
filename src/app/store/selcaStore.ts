// store/selcaStore.ts
import { create } from 'zustand'

type SelcaState = {
  images: string[]
  selectedIndex: number | null
  captureImage: (img: string) => void
  replaceImage: (index: number, img: string) => void
  setSelectedIndex: (index: number | null) => void
}

export const useSelcaStore = create<SelcaState>((set) => ({
  images: Array(4).fill('/alt_selca.png'),
  selectedIndex: null,

  captureImage: (img) =>
    set((state) => {
      const updated = [...state.images]

      if (state.selectedIndex !== null) {
        // Nếu đã chọn slot → thay slot đó
        updated[state.selectedIndex] = img
        return { images: updated, selectedIndex: null }
      }

      // Nếu chưa chọn slot → tìm slot trống đầu tiên
      const emptyIndex = updated.findIndex((src) => src === '/alt_selca.png')
      if (emptyIndex !== -1) {
        updated[emptyIndex] = img
      }
      return { images: updated }
    }),

  replaceImage: (index, img) =>
    set((state) => {
      const updated = [...state.images]
      updated[index] = img
      return { images: updated }
    }),

  setSelectedIndex: (index) => set({ selectedIndex: index })
}))
