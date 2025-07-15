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

// Demo credentials and sample data
import { mockQuizzes, mockQuizResults } from './lib/mockQuizData'

const DEMO_QUIZZES = [
  {
    id: "mathematics-quiz-2024",
    title: "Advanced Mathematics Assessment",
    description: "Comprehensive test covering calculus, algebra, and geometry",
    subject: "Mathematics",
    startTime: "2024-01-15T09:00:00",
    endTime: "2024-01-15T11:00:00",
    timeLimit: 60,
    targetAudience: ["Specific Programme"],
    programme: ["B.Tech"],
    branch: ["Computer Science", "Mechanical Engineering"],
    semester: ["3", "4"],
    year: ["2024"],
    section: ["A", "B"],
    group: [],
    isLive: true,
    totalMarks: 100,
    totalQuestions: 25,
    createdAt: "2024-01-15T10:00:00.000Z",
    updatedAt: "2024-01-15T10:00:00.000Z",
    createdBy: "demo_teacher",
    teacherId: "TEACH001",
    teacherName: "Prof. Sarah Johnson",
    quizCode: "MATH01",
    questions: mockQuizzes[0].questions,
    attempts: [
      {
        id: "attempt-1",
        studentName: "Alex Chen",
        score: 85,
        totalQuestions: 25,
        timeSpent: 2400,
        completedAt: "2024-01-16T14:30:00.000Z",
        answers: mockQuizResults[0].questionStates.map((state, index) => ({
          questionId: `q${index + 1}`,
          selectedAnswer: state.selectedAnswer,
          isCorrect: state.selectedAnswer === mockQuizzes[0].questions[index].correctAnswer,
          timeSpent: state.timeSpent
        }))
      }
    ]
  },
  {
    id: "computer-science-quiz-2024",
    title: "Computer Science Fundamentals",
    description: "Comprehensive test covering programming, algorithms, and computer architecture",
    subject: "Computer Science",
    startTime: "2024-01-16T10:00:00",
    endTime: "2024-01-16T12:00:00",
    timeLimit: 60,
    targetAudience: ["Specific Programme"],
    programme: ["B.Tech"],
    branch: ["Computer Science"],
    semester: ["3", "4"],
    year: ["2024"],
    section: ["A", "B"],
    group: [],
    isLive: true,
    totalMarks: 100,
    totalQuestions: 25,
    createdAt: "2024-01-16T09:00:00.000Z",
    updatedAt: "2024-01-16T09:00:00.000Z",
    createdBy: "demo_teacher_2",
    teacherId: "TEACH002",
    teacherName: "Prof. Michael Brown",
    quizCode: "CS01",
    questions: mockQuizzes[1].questions,
    attempts: [
      {
        id: "attempt-2",
        studentName: "Jane Smith",
        score: 92,
        totalQuestions: 25,
        timeSpent: 2800,
        completedAt: "2024-01-17T14:20:00.000Z",
        answers: mockQuizResults[1].questionStates.map((state, index) => ({
          questionId: `q${index + 1}`,
          selectedAnswer: state.selectedAnswer,
          isCorrect: state.selectedAnswer === mockQuizzes[1].questions[index].correctAnswer,
          timeSpent: state.timeSpent
        }))
      }
    ]
  },
  {
    id: "chemistry-quiz-2024",
    title: "Chemistry Fundamentals",
    description: "Comprehensive test covering organic chemistry, periodic table, and chemical reactions",
    subject: "Chemistry",
    startTime: "2024-01-17T14:00:00",
    endTime: "2024-01-17T16:00:00",
    timeLimit: 60,
    targetAudience: ["Specific Programme"],
    programme: ["B.Tech"],
    branch: ["Chemical Engineering", "Biotechnology"],
    semester: ["3", "4"],
    year: ["2024"],
    section: ["A", "B"],
    group: [],
    isLive: true,
    totalMarks: 100,
    totalQuestions: 25,
    createdAt: "2024-01-17T13:00:00.000Z",
    updatedAt: "2024-01-17T13:00:00.000Z",
    createdBy: "demo_teacher_3",
    teacherId: "TEACH003",
    teacherName: "Prof. Emily Davis",
    quizCode: "CHEM01",
    questions: mockQuizzes[2].questions,
    attempts: [
      {
        id: "attempt-3",
        studentName: "Mike Johnson",
        score: 76,
        totalQuestions: 25,
        timeSpent: 3200,
        completedAt: "2024-01-18T09:15:00.000Z",
        answers: mockQuizResults[2].questionStates.map((state, index) => ({
          questionId: `q${index + 1}`,
          selectedAnswer: state.selectedAnswer,
          isCorrect: state.selectedAnswer === mockQuizzes[2].questions[index].correctAnswer,
          timeSpent: state.timeSpent
        }))
      }
    ]
  }
]

type UserRole = "teacher" | "student" | null
type AppState = "auth" | "roleSelect" | "dashboard" | "quizTaking" | "quizResults"

interface User {
  id: string
  name: string
  email: string
  role: UserRole
  isDemo?: boolean
  // Student fields
  studentId?: string
  programme?: string
  branch?: string
  semester?: string
  year?: string
  section?: string
  group?: string
  // Teacher fields
  teacherId?: string
  department?: string
  qualification?: string
  experience?: string
}

interface Question {
  id: string
  text: string
  options: string[]
  correctAnswer: number
  explanation?: string
  points?: number
  topic?: string
  difficulty?: 'easy' | 'medium' | 'hard'
  marks?: number
}

interface StudentAnswer {
  questionId: string
  selectedAnswer: number
  isCorrect: boolean
  timeSpent: number
}

interface QuizAttempt {
  id: string
  studentName: string
  score: number
  totalQuestions: number
  timeSpent: number
  completedAt: string
  answers: StudentAnswer[]
}

interface Quiz {
  id: string
  title: string
  description: string
  subject: string
  startTime: string
  endTime: string
  timeLimit: number
  targetAudience: string[]
  programme: string[]
  branch: string[]
  semester: string[]
  year: string[]
  section: string[]
  group: string[]
  isLive: boolean
  totalMarks: number
  totalQuestions: number
  createdAt: string
  updatedAt: string
  createdBy: string
  teacherId: string
  teacherName: string
  quizCode: string
  questions: Question[]
  attempts: QuizAttempt[]
}

interface AppContextType {
  currentUser: User | null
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
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [quizzes, setQuizzes] = useState<Quiz[]>(DEMO_QUIZZES)
  const [currentQuiz, setCurrentQuiz] = useState<Quiz | null>(null)
  const [quizResults, setQuizResults] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(false)

  // Apply theme class to document body
  useEffect(() => {
    const theme = localStorage.getItem("theme") || "dark"
    document.documentElement.classList.toggle("dark", theme === "dark")
  }, [])

  const handleLogin = (user: User) => {
    setCurrentUser(user)
    setAppState("dashboard")
  }

  const handleRoleSelect = (role: UserRole) => {
    if (currentUser) {
      setCurrentUser({ ...currentUser, role })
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
        ) : (
          <StudentDashboard onLogout={handleLogout} onStartQuiz={handleStartQuiz} />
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
