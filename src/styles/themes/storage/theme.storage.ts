import { create } from "zustand"

export enum Theme {
  LIGHT = "light",
  DARK = "dark",
}

interface ThemeState {
  theme: Theme
  setTheme: (theme: Theme) => void
}

export const LOCAL_STORAGE_THEME_KEY = "theme"

export const useTheme = create<ThemeState>((set) => ({
  theme: Theme.LIGHT,
  setTheme: (theme: Theme) =>
    set(() => {
      localStorage.setItem(LOCAL_STORAGE_THEME_KEY, theme)
      return {
        theme: theme,
      }
    }),
}))
