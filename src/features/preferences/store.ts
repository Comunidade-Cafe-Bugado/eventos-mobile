import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import { createSafeStorage } from '@/services/storage'

export const THEME_PREFERENCES = ['system', 'light', 'dark'] as const
export type ThemePreference = (typeof THEME_PREFERENCES)[number]

type PreferencesState = {
  theme: ThemePreference
  setTheme: (theme: ThemePreference) => void
}

const isThemePreference = (value: unknown): value is ThemePreference =>
  THEME_PREFERENCES.includes(value as ThemePreference)

export const usePreferences = create<PreferencesState>()(
  persist(
    (set) => ({
      theme: 'system',
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: 'preferences',
      version: 1,
      storage: createSafeStorage<Pick<PreferencesState, 'theme'>>(),
      partialize: ({ theme }) => ({ theme }),
      merge: (persisted, current) => {
        const theme = (persisted as { theme?: unknown } | undefined)?.theme
        return isThemePreference(theme) ? { ...current, theme } : current
      },
    }
  )
)
