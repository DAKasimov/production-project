import { Route, Routes, Link } from "react-router-dom"
import { Suspense } from "react"

import { MainPageAsync } from "./pages/main/mainPage.async"
import { AboutPageAsync } from "./pages/about/aboutPage.async"

import "./styles/index.scss"

import { Theme } from "./styles/themes/storage/theme.storage"
import { useThemeHook } from "./styles/themes/hooks/useTheme"
import { classNames } from "./helpers/classNames/classNames"

export const App: React.FC = () => {
  const { theme, setTheme } = useThemeHook()

  return (
    <div className={classNames("app", {}, [theme])}>
      <button onClick={() => setTheme(Theme.LIGHT)}>Светлая</button>
      <button onClick={() => setTheme(Theme.DARK)}>Тёмная</button>
      <Link to="/">Main</Link>
      <Link to="/about">About</Link>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/" element={<MainPageAsync />} />
          <Route path="/about" element={<AboutPageAsync />} />
        </Routes>
      </Suspense>
    </div>
  )
}
