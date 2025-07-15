"use client"

import { useState } from "react"
import { useTheme } from "./ThemeProvider"

type UserRole = "teacher" | "student"

interface RoleSelectorProps {
  onRoleSelect: (role: UserRole) => void
}

export default function RoleSelector({ onRoleSelect }: RoleSelectorProps) {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null)
  const [isAnimating, setIsAnimating] = useState(false)
  const { theme, toggleTheme } = useTheme()

  const handleRoleClick = (role: UserRole) => {
    setSelectedRole(role)
    setIsAnimating(true)
    setTimeout(() => {
      onRoleSelect(role)
    }, 600)
  }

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

  const roles = [
    {
      type: "teacher" as UserRole,
      emoji: "👩‍🏫",
      title: "Teacher",
      description: "Create quizzes, manage classes, and track student progress",
      features: [
        { icon: "📝", text: "Create Custom Quizzes", color: "bg-green-400" },
        { icon: "👥", text: "Manage Students", color: "bg-blue-400" },
        { icon: "📊", text: "Analytics Dashboard", color: "bg-purple-400" },
        { icon: "🎯", text: "Performance Tracking", color: "bg-yellow-400" },
      ],
      gradient: "from-blue-600 to-purple-600",
    },
    {
      type: "student" as UserRole,
      emoji: "🎓",
      title: "Student",
      description: "Take quizzes, track your progress, and improve your knowledge",
      features: [
        { icon: "🧠", text: "Interactive Quizzes", color: "bg-green-400" },
        { icon: "📈", text: "Progress Tracking", color: "bg-blue-400" },
        { icon: "🏆", text: "Achievement System", color: "bg-purple-400" },
        { icon: "⚡", text: "Real-time Results", color: "bg-yellow-400" },
      ],
      gradient: "from-purple-600 to-pink-600",
    },
  ]

  return (
    <div className="min-h-screen theme-bg flex items-center justify-center relative overflow-hidden">
      {/* Theme-aware enhanced animated background elements */}
      <div className="theme-blob-1"></div>
      <div className="theme-blob-2"></div>
      <div className="theme-blob-3"></div>
      <div className="theme-blob-4"></div>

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

      <div
        className={`container mx-auto px-4 transition-all duration-600 ${isAnimating ? "scale-95 opacity-50" : "fade-in"}`}
      >
        <div className="text-center mb-16">
          <div className="text-7xl mb-6 animate-float">⚡</div>
          <h1 className="text-6xl font-bold text-primary mb-6 font-mono uppercase tracking-wider glow-text">
            Choose Your Role
          </h1>
          <p className="text-2xl text-secondary mb-4">Select how you want to use AmiQuiz</p>
          <div className="flex justify-center space-x-6 text-sm text-muted">
            <span className="flex items-center">
              <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>Secure Platform
            </span>
            <span className="flex items-center">
              <span className="w-2 h-2 bg-blue-400 rounded-full mr-2 animate-pulse"></span>Real-time Sync
            </span>
            <span className="flex items-center">
              <span className="w-2 h-2 bg-purple-400 rounded-full mr-2 animate-pulse"></span>Advanced Analytics
            </span>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {roles.map((role) => (
            <div
              key={role.type}
              onClick={() => handleRoleClick(role.type)}
              className={`role-card group cursor-pointer transform transition-all duration-700 hover:scale-105 ${
                selectedRole === role.type ? "scale-105 glow-selected animate-pulse" : ""
              }`}
            >
              <div className="glass-container p-10 text-center h-full flex flex-col justify-between relative overflow-hidden">
                {/* Background gradient overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${role.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                ></div>

                <div className="relative z-10">
                  <div className="text-8xl mb-8 group-hover:scale-125 transition-transform duration-500 animate-float">
                    {role.emoji}
                  </div>
                  <h2 className="text-4xl font-bold text-primary mb-6 font-mono uppercase tracking-wider">
                    {role.title}
                  </h2>
                  <p className="text-secondary mb-8 text-lg leading-relaxed">{role.description}</p>
                </div>

                <div className="space-y-4 relative z-10">
                  {role.features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center space-x-3 p-3 rounded-lg glass-container hover:glow-subtle transition-all duration-300"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <span className="text-2xl">{feature.icon}</span>
                      <span className={`w-3 h-3 ${feature.color} rounded-full animate-pulse`}></span>
                      <span className="text-secondary font-medium">{feature.text}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 relative z-10">
                  <div
                    className={`glow-button-role bg-gradient-to-r ${role.gradient} py-4 px-8 rounded-lg font-bold text-white uppercase tracking-wider transition-all duration-300 group-hover:shadow-2xl`}
                  >
                    Select {role.title}
                  </div>
                </div>

                {/* Selection indicator */}
                {selectedRole === role.type && (
                  <div className="absolute top-4 right-4 text-green-400 text-3xl animate-bounce">✓</div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-muted text-sm">🔒 Your data is secure and private • 🚀 Powered by advanced AI</p>
        </div>
      </div>
    </div>
  )
}
