// store/selcaStore.ts
import { create } from 'zustand'

type TemplateState = {
  template: string,
  setTemplate: (template: string) => void
}

export const useTemplateStore = create<TemplateState>((set) => ({
  template: '/frame/birthday.png',
  setTemplate: (selected) => set({ template: selected })
}))
