"use client"

import { useTheme } from "./ThemeProvider"

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  const getThemeIcon = () => {
    switch (theme) {
      case "light":
        return "☀️"
      case "dark":
        return "🌙"
      case "evolution":
        return "⚡"
      case "vsr":
        return "🌀"
      case "neon":
        return "💡"
      case "ai":
        return "🤖"
      default:
        return "⚡"
    }
  }

  return (
    <button
      onClick={toggleTheme}
      className="glass-container p-2 rounded-full hover:glow-subtle transition-all duration-300 group"
      title="Switch theme"
    >
      <span className="text-xl group-hover:scale-110 transition-transform duration-300">{getThemeIcon()}</span>
    </button>
  )
}
