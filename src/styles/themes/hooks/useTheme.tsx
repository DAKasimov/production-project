import { useEffect } from "react"
import {
  LOCAL_STORAGE_THEME_KEY,
  Theme,
  useTheme,
} from "../storage/theme.storage"

interface useThemeHookResult {
  theme: Theme
  setTheme: (theme: Theme) => void
}

export const useThemeHook = (): useThemeHookResult => {
  const defaultTheme =
    (localStorage.getItem(LOCAL_STORAGE_THEME_KEY) as Theme) || Theme.LIGHT
  const { setTheme, theme } = useTheme()

  useEffect(() => {
    setTheme(defaultTheme)
  }, [])

  return {
    theme,
    setTheme,
  }
}
