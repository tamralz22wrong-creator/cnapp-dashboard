import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import initialData from '../data/dashboard.json'

let counter = 0
const newId = () => `w-${Date.now()}-${counter++}`

export const useDashboardStore = create(
  persist(
    (set) => ({
      title: initialData.title,
      categories: initialData.categories,
      search: '',

      setSearch: (search) => set({ search }),

      // Add one widget to a category.
      addWidget: (categoryId, name, text) =>
        set((s) => ({
          categories: s.categories.map((c) =>
            c.id === categoryId
              ? { ...c, widgets: [...c.widgets, { id: newId(), name: name.trim(), text: text.trim() }] }
              : c
          ),
        })),

      // Remove one widget from a category.
      removeWidget: (categoryId, widgetId) =>
        set((s) => ({
          categories: s.categories.map((c) =>
            c.id === categoryId ? { ...c, widgets: c.widgets.filter((w) => w.id !== widgetId) } : c
          ),
        })),

      // Apply the checklist from the "Add Widget" panel.
      // selection: { [categoryId]: [widgetId, ...] } of widgets that stay in each category.
      applySelection: (selection, newWidgets) =>
        set((s) => ({
          categories: s.categories.map((c) => {
            const keep = selection[c.id] ?? []
            const kept = c.widgets.filter((w) => keep.includes(w.id))
            const added = (newWidgets[c.id] ?? []).map((w) => ({ id: newId(), ...w }))
            return { ...c, widgets: [...kept, ...added] }
          }),
        })),

      reset: () => set({ title: initialData.title, categories: initialData.categories, search: '' }),
    }),
    { name: 'cnapp-dashboard' }
  )
)
