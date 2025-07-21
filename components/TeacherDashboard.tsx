"use client"

import { useState, useEffect } from "react"
import { useApp } from "../app"
import EnhancedQuizBuilder from "./EnhancedQuizBuilder"
import QuizAnalytics from "./QuizAnalytics"
import QuizLibrary from "./QuizLibrary"
import { useTheme } from "./ThemeProvider"
import PerformanceGraphs from './PerformanceGraphs';
import ReportDownload from './ReportDownload';
import AuditLog from './AuditLog';
import DeviceInfo from './DeviceInfo';
import ChatPanel from './ChatPanel';
import { db } from "../lib/firebase"
import { collection, addDoc, getDocs, query, where, deleteDoc, doc, updateDoc } from "firebase/firestore"

interface TeacherDashboardProps {
  onLogout: () => void
  onStartQuiz: (quiz: any) => void
}

type TabType = "create" | "manage" | "analytics" | "library"

export default function TeacherDashboard({ onLogout, onStartQuiz }: TeacherDashboardProps) {
  const { currentUser, quizzes, setQuizzes } = useApp()
  const [activeTab, setActiveTab] = useState<TabType>("create")
  const [showSuccess, setShowSuccess] = useState(false)
  const [successMessage, setSuccessMessage] = useState("")
  const [stats, setStats] = useState({
    totalQuizzes: 0,
    totalAttempts: 0,
    averageScore: 0,
    activeStudents: 0,
  })

  // Fetch quizzes from Firestore when component mounts
  useEffect(() => {
    if (!currentUser) return
    
    const fetchQuizzes = async () => {
      const quizzesRef = collection(db, "quizzes")
      const q = query(quizzesRef, where("createdBy", "==", currentUser.uid))
      const querySnapshot = await getDocs(q)
      const fetchedQuizzes = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      setQuizzes(fetchedQuizzes)
    }

    fetchQuizzes()
  }, [currentUser])

  const handleQuizSave = async (quiz: any) => {
    try {
      // Add the quiz to Firestore
      const quizzesRef = collection(db, "quizzes")
      const docRef = await addDoc(quizzesRef, quiz)
      
      // Update local state
      const quizWithId = { ...quiz, id: docRef.id }
      setQuizzes([...quizzes, quizWithId])

      setSuccessMessage("Quiz created successfully! 🎉")
      setShowSuccess(true)
      setTimeout(() => setShowSuccess(false), 4000)
    } catch (error) {
      console.error("Error saving quiz:", error)
      setSuccessMessage("Error creating quiz. Please try again.")
      setShowSuccess(true)
      setTimeout(() => setShowSuccess(false), 4000)
    }
  }

  const handleQuickCreateQuiz = () => {
    const quickQuiz = {
      id: `quick-quiz-${Date.now()}`,
      title: "Quick Test Quiz",
      description: "A simple test quiz.",
      subject: "Computer Science",
      startTime: new Date().toISOString(),
      endTime: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // 24 hours from now
      timeLimit: 10,
      targetAudience: ["Specific Programme"],
      programme: ["B.Tech"],
      branch: ["Computer Science"],
      semester: ["3", "4"],
      year: ["2024"],
      section: ["A", "B"],
      group: [],
      isLive: true,
      totalMarks: 4,
      totalQuestions: 2,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: currentUser?.uid,
      teacherId: currentUser?.teacherId || currentUser?.uid,
      teacherName: currentUser?.name,
      quizCode: "QUICK" + Math.random().toString(36).substring(2, 6).toUpperCase(),
      questions: [
        {
          id: "q1",
          text: "What is the capital of France?",
          options: ["London", "Berlin", "Paris", "Madrid"],
          correctAnswer: 2,
          explanation: "Paris is the capital of France",
          points: 2,
        },
        {
          id: "q2",
          text: "Which planet is closest to the Sun?",
          options: ["Venus", "Mars", "Mercury", "Earth"],
          correctAnswer: 2,
          explanation: "Mercury is the closest planet to the Sun",
          points: 2,
        },
      ],
      attempts: [],
    }
    
    handleQuizSave(quickQuiz)
  }

  const tabs = [
    { id: "create", label: "Create Quiz", icon: "📝", color: "from-blue-500 to-purple-500" },
    { id: "manage", label: "Manage", icon: "📚", color: "from-green-500 to-blue-500", count: stats.totalQuizzes },
    { id: "analytics", label: "Analytics", icon: "📊", color: "from-purple-500 to-pink-500" },
    { id: "library", label: "Library", icon: "🏛️", color: "from-yellow-500 to-red-500" },
  ]

  const ThemeToggle = () => {
    const { theme, toggleTheme } = useTheme()

    const getThemeIcon = () => {
      switch (theme) {
        case "light":
          return "☀️"
        case "dark":
          return "🌙"
        case "evolution":
          return "⚡"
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

  if (!currentUser) return null

  return (
    <div className="min-h-screen theme-bg relative overflow-hidden">
      {/* Enhanced background elements */}
      <div className="theme-blob-1"></div>
      <div className="theme-blob-2"></div>
      <div className="theme-blob-3"></div>

      {/* Header */}
      <header className="glass-container mx-4 mt-4 p-6 fade-in">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <div className="text-4xl animate-float">👩‍🏫</div>
            <div>
              <h1 className="text-4xl font-bold text-primary font-mono uppercase tracking-wider glow-text">
                Teacher Dashboard
              </h1>
              <p className="text-secondary text-lg">Welcome back, {currentUser.name}!</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <ThemeToggle />
            <div className="text-right">
              <div className="text-2xl font-bold text-primary">{stats.totalQuizzes}</div>
              <div className="text-sm text-muted">Total Quizzes</div>
            </div>
            <button
              onClick={onLogout}
              className="glow-button-secondary px-6 py-3 text-white font-semibold rounded-lg transition-all duration-300"
            >
              LOGOUT
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          {[
            { label: "Total Quizzes", value: stats.totalQuizzes, icon: "📝", color: "text-blue-400" },
            { label: "Total Attempts", value: stats.totalAttempts, icon: "🎯", color: "text-green-400" },
            { label: "Average Score", value: `${stats.averageScore}%`, icon: "📊", color: "text-purple-400" },
            { label: "Active Students", value: stats.activeStudents, icon: "👥", color: "text-yellow-400" },
          ].map((stat, index) => (
            <div key={index} className="glass-container p-4 text-center hover:glow-subtle transition-all duration-300">
              <div className="text-2xl mb-2">{stat.icon}</div>
              <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
              <div className="text-xs text-muted">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Quick Create Quiz Button */}
        <div className="mt-6 text-center">
          <button
            onClick={handleQuickCreateQuiz}
            className="glow-button-success px-8 py-4 text-white font-bold rounded-lg transition-all duration-300 text-lg"
          >
            🚀 Quick Create Test Quiz
          </button>
          <p className="text-sm text-muted mt-2">Creates a simple 2-question quiz for testing</p>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="mx-4 mt-6">
        <div className="glass-container p-2 inline-flex rounded-xl space-x-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`relative px-6 py-4 rounded-lg font-semibold transition-all duration-300 flex items-center space-x-2 ${
                activeTab === tab.id
                  ? `bg-gradient-to-r ${tab.color} text-white glow-active shadow-lg`
                  : "text-gray-300 hover:text-white hover:bg-muted/50"
              }`}
            >
              <span className="text-xl">{tab.icon}</span>
              <span className="uppercase tracking-wide">{tab.label}</span>
              {tab.count !== undefined && (
                <span className="bg-muted/50 px-2 py-1 rounded-full text-xs">{tab.count}</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="mx-4 mt-6 pb-8">
        {activeTab === "create" && <EnhancedQuizBuilder onSave={handleQuizSave} currentUser={currentUser} />}
        {activeTab === "manage" && <QuizManagement />}
        {activeTab === "analytics" && <QuizAnalytics />}
        {activeTab === "library" && <QuizLibrary onStartQuiz={onStartQuiz} />}
      </div>

      {/* Success Message */}
      {showSuccess && (
        <div className="fixed top-4 right-4 glass-container p-6 text-green-400 font-semibold glow-success fade-in z-50 max-w-sm">
          <div className="flex items-center space-x-3">
            <span className="text-2xl">✅</span>
            <span>{successMessage}</span>
          </div>
        </div>
      )}

      <div className="space-y-8 p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <PerformanceGraphs data={[]} title="Class Performance" />
          </div>
          <div>
            <ReportDownload />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <AuditLog />
          </div>
          <div>
            <DeviceInfo />
          </div>
        </div>
        <ChatPanel />
      </div>
    </div>
  )
}

function QuizManagement() {
  const { currentUser, quizzes, setQuizzes } = useApp()
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState<"date" | "title" | "attempts">("date")

  if (!currentUser) return null

  const teacherQuizzes = quizzes
    .filter((q) => q.createdBy === currentUser.uid)
    .filter(
      (q) =>
        q.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.subject.toLowerCase().includes(searchTerm.toLowerCase()),
    )
    .sort((a, b) => {
      switch (sortBy) {
        case "date":
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        case "title":
          return a.title.localeCompare(b.title)
        case "attempts":
          return b.attempts.length - a.attempts.length
        default:
          return 0
      }
    })

  const handleDeleteQuiz = async (quizId: string) => {
    try {
      // Delete from Firestore
      await deleteDoc(doc(db, "quizzes", quizId))
      
      // Update local state
      const updatedQuizzes = quizzes.filter((q) => q.id !== quizId)
      setQuizzes(updatedQuizzes)
    } catch (error) {
      console.error("Error deleting quiz:", error)
    }
  }

  const handleToggleLive = async (quizId: string) => {
    try {
      const quizToUpdate = quizzes.find(q => q.id === quizId)
      if (!quizToUpdate) return

      // Update in Firestore
      await updateDoc(doc(db, "quizzes", quizId), {
        isLive: !quizToUpdate.isLive
      })

      // Update local state
      const updatedQuizzes = quizzes.map((q) => 
        q.id === quizId ? { ...q, isLive: !q.isLive } : q
      )
      setQuizzes(updatedQuizzes)
    } catch (error) {
      console.error("Error updating quiz:", error)
    }
  }

  return (
    <div className="space-y-6">
      {/* Search and Filter */}
      <div className="glass-container p-6 fade-in">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search quizzes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="glass-input w-full p-4 rounded-lg text-primary placeholder-gray-400 focus:glow-input transition-all duration-300"
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="glass-input p-4 rounded-lg text-primary bg-transparent focus:glow-input transition-all duration-300"
          >
            <option value="date" className="bg-gray-800">
              Sort by Date
            </option>
            <option value="title" className="bg-gray-800">
              Sort by Title
            </option>
            <option value="attempts" className="bg-gray-800">
              Sort by Attempts
            </option>
          </select>
        </div>
      </div>

      {/* Quiz Grid */}
      <div className="glass-container p-6 fade-in">
        <h2 className="text-3xl font-bold text-primary mb-8 font-mono uppercase tracking-wider flex items-center">
          <span className="text-4xl mr-4">📚</span>
          Your Quizzes ({teacherQuizzes.length})
        </h2>

        {teacherQuizzes.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-8xl mb-6 animate-bounce">📝</div>
            <p className="text-secondary text-2xl mb-4">No quizzes found</p>
            <p className="text-muted">Create your first quiz to get started!</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {teacherQuizzes.map((quiz) => (
              <div key={quiz.id} className="glass-container p-6 hover:glow-subtle transition-all duration-300 group">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-4">
                      <h3 className="text-2xl font-bold text-primary group-hover:text-purple-300 transition-colors">
                        {quiz.title}
                      </h3>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          quiz.isLive ? "bg-green-500 text-white" : "bg-gray-500 text-gray-300"
                        }`}
                      >
                        {quiz.isLive ? "LIVE" : "SCHEDULED"}
                      </span>
                      <span className="px-3 py-1 bg-purple-500 text-white rounded-full text-xs font-semibold">
                        {quiz.quizCode}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm mb-4">
                      <div className="flex items-center space-x-2">
                        <span className="text-blue-400">📚</span>
                        <span className="text-muted">Subject:</span>
                        <span className="text-primary font-medium">{quiz.subject}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-green-400">⏱️</span>
                        <span className="text-muted">Duration:</span>
                        <span className="text-primary font-medium">{quiz.timeLimit} min</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-purple-400">❓</span>
                        <span className="text-muted">Questions:</span>
                        <span className="text-primary font-medium">{quiz.totalQuestions}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-yellow-400">📊</span>
                        <span className="text-muted">Total Marks:</span>
                        <span className="text-primary font-medium">{quiz.totalMarks}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-pink-400">🎯</span>
                        <span className="text-muted">Attempts:</span>
                        <span className="text-primary font-medium">{quiz.attempts.length}</span>
                      </div>
                    </div>

                    <p className="text-muted text-sm mb-2">{quiz.description}</p>
                    <p className="text-muted text-sm">
                      Created: {new Date(quiz.createdAt).toLocaleDateString()} • Start:{" "}
                      {new Date(quiz.startTime).toLocaleString()} • End: {new Date(quiz.endTime).toLocaleString()}
                    </p>
                  </div>

                  <div className="flex space-x-2 ml-4">
                    <button
                      onClick={() => handleToggleLive(quiz.id)}
                      className={`px-4 py-2 rounded-lg transition-all duration-300 text-sm font-semibold ${
                        quiz.isLive
                          ? "bg-yellow-600 hover:bg-yellow-700 text-white"
                          : "bg-green-600 hover:bg-green-700 text-white"
                      }`}
                    >
                      {quiz.isLive ? "MAKE SCHEDULED" : "MAKE LIVE"}
                    </button>
                    <button
                      onClick={() => handleDeleteQuiz(quiz.id)}
                      className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-all duration-300 text-sm font-semibold"
                    >
                      DELETE
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
