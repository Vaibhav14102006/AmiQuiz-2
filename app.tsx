"use client"

import * as React from "react"
import { useState, useEffect, createContext, useContext } from "react"
import AuthScreen from "./components/AuthScreen"
import RoleSelector from "./components/RoleSelector"
import TeacherDashboard from "./components/TeacherDashboard"
import StudentDashboard from "./components/StudentDashboard"
import QuizTaking from "./components/QuizTaking"
import EnhancedQuizTaking from "./components/EnhancedQuizTaking"
import QuizResultsAnalytics from "./components/QuizResultsAnalytics"
import LoadingScreen from "./components/LoadingScreen"
import ThemeProvider from "./components/ThemeProvider"

import { Button } from "@/components/ui/button"
import CustomCursor from "./components/CustomCursor"
import { Quiz, Question, StudentAnswer, QuizAttempt } from "./types/quiz"

type UserRole = "teacher" | "student" | null
type AppState = "auth" | "roleSelect" | "dashboard" | "quizTaking" | "quizResults"

interface User {
  id: string
  name: string
  email: string
  role: UserRole
}

interface Student extends User {
  role: "student"
  studentId: string
  programme: string
  branch: string
  semester: string
  year: string
  section: string
  group?: string
}

interface Teacher extends User {
  role: "teacher"
  teacherId: string
  department: string
  qualification: string
  experience: string
}

type AppUser = Student | Teacher

export type { AppUser, Student, Teacher, Quiz, Question, StudentAnswer, QuizAttempt }

interface AppContextType {
  currentUser: AppUser | null
  quizzes: Quiz[]
  setQuizzes: (quizzes: Quiz[]) => void
  currentQuiz: Quiz | null
  setCurrentQuiz: (quiz: Quiz | null) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error("useApp must be used within an AppProvider")
  }
  return context
}

function AppContent() {
  const [appState, setAppState] = useState<AppState>("auth")
  const [currentUser, setCurrentUser] = useState<AppUser | null>(null)
  const [quizzes, setQuizzes] = useState<Quiz[]>([])
  const [currentQuiz, setCurrentQuiz] = useState<Quiz | null>(null)
  const [quizResults, setQuizResults] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(false)

  // Apply theme class to document body
  useEffect(() => {
    const theme = localStorage.getItem("theme") || "dark"
    document.documentElement.classList.toggle("dark", theme === "dark")
  }, [])

  const handleLogin = (user: AppUser) => {
    if (user.role) {
      setCurrentUser(user)
      setAppState("dashboard")
    } else {
      setCurrentUser(user)
      setAppState("roleSelect")
    }
  }

  const handleRoleSelect = (role: "student" | "teacher") => {
    if (currentUser) {
      if (role === "student") {
        setCurrentUser({
          ...currentUser,
          role: "student",
          studentId: "",
          programme: "",
          branch: "",
          semester: "",
          year: "",
          section: "",
        })
      } else {
        setCurrentUser({
          ...currentUser,
          role: "teacher",
          teacherId: "",
          department: "",
          qualification: "",
          experience: "",
        })
      }
      setAppState("dashboard")
    }
  }

  const handleStartQuiz = (quiz: Quiz) => {
    setCurrentQuiz(quiz)
    setAppState("quizTaking")
  }

  const handleQuizComplete = (results: any) => {
    setQuizResults(results)
    setAppState("quizResults")
  }

  const handleQuizExit = () => {
    setCurrentQuiz(null)
    setQuizResults(null)
    setAppState("dashboard")
  }

  const handleBackToDashboard = () => {
    setCurrentQuiz(null)
    setQuizResults(null)
    setAppState("dashboard")
  }



  const handleLogout = () => {
    setCurrentUser(null)
    setCurrentQuiz(null)
    setAppState("auth")
  }

  const contextValue: AppContextType = {
    currentUser,
    quizzes,
    setQuizzes,
    currentQuiz,
    setCurrentQuiz,
  }

  if (isLoading) {
    return <LoadingScreen />
  }



  return (
    <AppContext.Provider value={contextValue}>
      {appState === "auth" && (
        <AuthScreen onLogin={handleLogin} />
      )}
      {appState === "roleSelect" && (
        <RoleSelector onRoleSelect={handleRoleSelect} />
      )}
      {appState === "dashboard" && currentUser && (
        currentUser.role === "teacher" ? (
          <TeacherDashboard onLogout={handleLogout} onStartQuiz={handleStartQuiz} />
        ) : currentUser.role === "student" ? (
          <StudentDashboard onLogout={handleLogout} onStartQuiz={handleStartQuiz} />
        ) : (
          // If role is missing, force role selection
          <RoleSelector onRoleSelect={handleRoleSelect} />
        )
      )}
      {appState === "quizTaking" && currentQuiz && (
        <EnhancedQuizTaking
          quiz={currentQuiz}
          onComplete={handleQuizComplete}
          onExit={handleQuizExit}
          currentUser={currentUser || undefined}
        />
      )}
      {appState === "quizResults" && quizResults && currentQuiz && (
        <QuizResultsAnalytics
          results={quizResults}
          quiz={currentQuiz}
          onBack={handleBackToDashboard}
          onRetake={() => {
            setQuizResults(null)
            setAppState("quizTaking")
          }}
        />
      )}
    </AppContext.Provider>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <CustomCursor>
        <AppContent />
      </CustomCursor>
    </ThemeProvider>
  )
}
