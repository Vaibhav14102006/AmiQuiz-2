"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"

type Theme = "light" | "dark" | "evolution" | "vsr" | "neon" | "ai"

interface ThemeContextType {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }
  return context
}

interface ThemeProviderProps {
  children: React.ReactNode
}

export default function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>("evolution")

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as Theme
    if (savedTheme && ["light", "dark", "evolution", "vsr", "neon", "ai"].includes(savedTheme)) {
      setTheme(savedTheme)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("theme", theme)
    document.documentElement.classList.remove("dark", "light", "evolution", "vsr", "neon", "ai", "theme-dark", "theme-light", "theme-evolution", "theme-vsr", "theme-neon", "theme-ai")
    document.documentElement.classList.add(`theme-${theme}`)
    if (theme === "dark") {
      document.documentElement.classList.add("dark")
    }
    if (theme === "light") {
      document.documentElement.classList.add("light")
    }
    console.log(document.documentElement.className)
  }, [theme])

  const toggleTheme = () => {
    const themes: Theme[] = ["light", "dark", "evolution", "vsr", "neon", "ai"]
    const currentIndex = themes.indexOf(theme)
    const nextIndex = (currentIndex + 1) % themes.length
    setTheme(themes[nextIndex])
  }

  const value = {
    theme,
    setTheme,
    toggleTheme,
  }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function ThemeTest() {
  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
      <div className="p-8 rounded-xl shadow bg-card text-card-foreground">
        Theme test: This box should change color with the theme.
      </div>
    </div>
  )
}
