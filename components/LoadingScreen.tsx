"use client"

import { useTheme } from "./ThemeProvider"

export default function LoadingScreen() {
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

  const getThemeName = () => {
    switch (theme) {
      case "light":
        return "Light Mode"
      case "dark":
        return "Dark Mode"
      case "evolution":
        return "Evolution-X Mode"
      case "vsr":
        return "VSR Illusion Mode"
      case "neon":
        return "Neon Night Mode"
      case "ai":
        return "AI Circuit Mode"
      default:
        return "Evolution-X Mode"
    }
  }

  return (
    <div className="min-h-screen theme-bg flex items-center justify-center relative overflow-hidden">
      {/* Theme-aware animated background */}
      <div className="theme-blob-1"></div>
      <div className="theme-blob-2"></div>
      <div className="theme-blob-3"></div>

      {/* Theme Toggle Button */}
      <button
        onClick={toggleTheme}
        className="fixed top-6 right-6 glass-container p-3 rounded-full hover:glow-subtle transition-all duration-300 z-50 group"
        title={`Switch to next theme (Current: ${getThemeName()})`}
      >
        <div className="flex items-center space-x-2">
          <span className="text-2xl group-hover:scale-110 transition-transform duration-300">{getThemeIcon()}</span>
          <span className="text-sm font-semibold text-primary hidden md:block">{getThemeName()}</span>
        </div>
      </button>

      <div className="text-center">
        <div className="relative mb-8">
          <div className="text-8xl animate-bounce">🎓</div>
          <div className="absolute inset-0 text-8xl animate-ping opacity-20">🎓</div>
        </div>

        <h1 className="text-4xl font-bold text-primary mb-4 font-mono uppercase tracking-wider glow-text">AmiQuiz</h1>

        <div className="flex justify-center items-center space-x-2 mb-8">
          <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse"></div>
          <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse animation-delay-200"></div>
          <div className="w-3 h-3 bg-pink-500 rounded-full animate-pulse animation-delay-400"></div>
        </div>

        <p className="text-secondary text-lg animate-fade-in">Loading your educational experience...</p>
        <p className="text-accent text-sm mt-2 animate-fade-in">✨ Demo mode with sample data available</p>

        {/* Loading bar */}
        <div className="mt-8 w-64 mx-auto">
          <div className="glass-container p-1 rounded-full">
            <div className="h-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full animate-loading-bar"></div>
          </div>
        </div>
      </div>
    </div>
  )
}
