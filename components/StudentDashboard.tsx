"use client"

import * as React from "react"
import { useState, useEffect } from "react"
import { useApp } from "../app"
import { useRouter } from 'next/navigation'
import { db } from "../lib/firebase"
import { collection, getDocs, query, where } from "firebase/firestore"
import {
  SidebarProvider,
  Sidebar,
  SidebarTrigger,
} from "./ui/sidebar"
import { Button } from "./ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Badge } from "./ui/badge"
import { Progress } from "./ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import {
  LayoutDashboard,
  Settings,
  LogOut,
  ChevronLeft,
  Trophy,
  BarChart3,
  TrendingUp,
  Target,
  BookOpen,
  Clock,
  Calendar,
  ArrowRight,
  User,
  Award,
  Activity,
  Brain,
  Zap,
  Star,
  CheckCircle,
  AlertCircle,
  XCircle,
  Plus
} from "lucide-react"
import MyQuizzesPanel from './MyQuizzesPanel'
import ProfileSettingsPanel from './ProfileSettingsPanel'
import TopBar from './TopBar'
import QuizHistoryTable from './QuizHistoryTable'
import PerformanceGraphs from './PerformanceGraphs'
import ThemeToggle from './ThemeToggle'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts'
import { Quiz } from "../types/quiz"
import { AppUser } from "../app"

interface StudentDashboardProps {
  onLogout: () => void
  onStartQuiz: (quiz: any) => void
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ onLogout, onStartQuiz }) => {
  const { currentUser, quizzes, setQuizzes } = useApp() as { currentUser: AppUser & { role: 'student' }, quizzes: Quiz[], setQuizzes: (quizzes: Quiz[]) => void }
  const [activeView, setActiveView] = useState('dashboard')
  const [loading, setLoading] = useState(true)

  // Fetch quizzes from Firestore
  useEffect(() => {
    if (!currentUser || currentUser.role !== 'student') return

    const fetchQuizzes = async () => {
      try {
        setLoading(true)
        const quizzesRef = collection(db, "quizzes")
        
        // Query Firestore with a single array-contains filter (e.g., programme)
        const q = query(
          quizzesRef,
          where("programme", "array-contains", currentUser.programme)
        )
        
        const querySnapshot = await getDocs(q)
        let fetchedQuizzes = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Quiz[]

        // Perform additional filtering on the client-side
        fetchedQuizzes = fetchedQuizzes.filter(quiz => {
          return (
            quiz.branch.includes(currentUser.branch) &&
            quiz.semester.includes(currentUser.semester) &&
            quiz.year.includes(currentUser.year) &&
            quiz.section.includes(currentUser.section)
          );
        });
        
        setQuizzes(fetchedQuizzes)
      } catch (error) {
        console.error("Error fetching quizzes:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchQuizzes()
  }, [currentUser])

  if (!currentUser || currentUser.role !== 'student') return null

  // Mock data for insights
  const insightsData = {
    courseCompletion: 78,
    quizTrend: 12,
    swotScore: 85,
    successIndex: 87
  }

  // Mock performance data
  const performanceData = [
    { week: 'Week 1', marks: 75, subject: 'Math' },
    { week: 'Week 2', marks: 82, subject: 'Physics' },
    { week: 'Week 3', marks: 78, subject: 'Chemistry' },
    { week: 'Week 4', marks: 85, subject: 'Computer Science' },
    { week: 'Week 5', marks: 90, subject: 'English' },
    { week: 'Week 6', marks: 87, subject: 'Biology' },
  ]

  // Filter quizzes for live and upcoming
  const liveQuizzes = quizzes.filter(q => q.isLive).slice(0, 3)
  const upcomingQuizzes = quizzes.filter(q => !q.isLive).slice(0, 3)

  // Minimal SidebarItem for navigation
  const SidebarItem = ({ icon, text, active, onClick }: { icon: React.ReactNode, text: string, active: boolean, onClick: () => void }) => (
    <Button
      variant={active ? "secondary" : "ghost"}
      className="w-full justify-start gap-3 h-12 text-base"
      onClick={onClick}
    >
      {icon}
      {text}
    </Button>
  );

  const InsightCard = ({ title, value, icon, color, subtitle, onClick }: {
    title: string
    value: string | number
    icon: React.ReactNode
    color: string
    subtitle?: string
    onClick?: () => void
  }) => (
    <Card className="bg-card border border-border shadow-xl hover:shadow-lg transition-all duration-300 cursor-pointer group" onClick={onClick}>
      <CardContent className="p-6 text-card-foreground">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className={`p-3 rounded-xl ${color} bg-opacity-10`}>
              {icon}
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">{title}</p>
              <p className="text-2xl font-bold">{value}</p>
              {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
        </div>
      </CardContent>
    </Card>
  )

  const QuizCard = ({ title, date, subject, status, onClick }: {
    title: string
    date: string
    subject: string
    status: 'live' | 'upcoming' | 'completed'
    onClick?: () => void
  }) => {
    const statusConfig = {
      live: { color: 'bg-green-500', icon: <Activity className="w-4 h-4" />, text: 'Live' },
      upcoming: { color: 'bg-blue-500', icon: <Clock className="w-4 h-4" />, text: 'Upcoming' },
      completed: { color: 'bg-gray-500', icon: <CheckCircle className="w-4 h-4" />, text: 'Completed' }
    }

    const config = statusConfig[status]

    return (
      <Card className="bg-card border border-border shadow-xl hover:shadow-md transition-all duration-300 cursor-pointer group" onClick={onClick}>
        <CardContent className="p-4 text-card-foreground">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h3 className="font-semibold text-sm mb-1">{title}</h3>
              <p className="text-xs text-muted-foreground mb-2">{subject}</p>
              <div className="flex items-center space-x-2">
                <Calendar className="w-3 h-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{date}</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge className={`${config.color} text-white text-xs`}>
                <div className="flex items-center space-x-1">
                  {config.icon}
                  <span>{config.text}</span>
                </div>
              </Badge>
              <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  const DashboardView = () => (
    <div className="space-y-6">
      {loading ? (
        <div className="text-center py-8">
          <div className="animate-spin text-4xl mb-4">🔄</div>
          <p className="text-muted-foreground">Loading your quizzes...</p>
        </div>
      ) : (
        <>
          {/* Student Profile Card - Top Left */}
          <div className="flex items-start justify-between">
            <Card className="w-80 bg-card border border-border shadow-xl">
              <CardContent className="p-6 text-card-foreground">
                <div className="flex items-center space-x-4">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src="/placeholder-user.jpg" />
                    <AvatarFallback className="text-lg font-semibold">
                      {currentUser?.name?.charAt(0) || 'S'}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold">{currentUser?.name}</h3>
                    <p className="text-sm text-muted-foreground">Enrollment: {currentUser?.studentId}</p>
                    <Badge variant="secondary" className="mt-2">
                      {currentUser?.programme} • {currentUser?.branch} • Year {currentUser?.year}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Top Section: 4 Insight Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <InsightCard
              title="Course Completion"
              value={`${insightsData.courseCompletion}%`}
              icon={<BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />}
              color="text-blue-600 dark:text-blue-400"
              subtitle="Progress this semester"
              onClick={() => setActiveView('dashboard')}
            />
            <InsightCard
              title="Quiz Attempt Trend"
              value={`+${insightsData.quizTrend}`}
              icon={<TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />}
              color="text-green-600 dark:text-green-400"
              subtitle="This month"
              onClick={() => setActiveView('quizzes')}
            />
            <InsightCard
              title="SWOT Analysis"
              value={`${insightsData.swotScore}/100`}
              icon={<Brain className="w-6 h-6 text-purple-600 dark:text-purple-400" />}
              color="text-purple-600 dark:text-purple-400"
              subtitle="Strengths & Weaknesses"
              onClick={() => setActiveView('performance')}
            />
            <InsightCard
              title="Success Index"
              value={`${insightsData.successIndex}/100`}
              icon={<Trophy className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />}
              color="text-yellow-600 dark:text-yellow-400"
              subtitle="Overall performance"
              onClick={() => setActiveView('settings')}
            />
          </div>

          {/* Bottom Section: Live Quizzes + Analytics */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Side: Quiz Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center space-x-2 text-card-foreground mb-4">
                <Zap className="w-5 h-5 text-green-600" />
                <span>Live Quizzes</span>
              </h3>
              <div className="space-y-3">
                {liveQuizzes.length > 0 ? (
                  liveQuizzes.map((quiz, index) => (
                    <QuizCard
                      key={quiz.id}
                      title={quiz.title}
                      date={new Date(quiz.startTime).toLocaleDateString()}
                      subject={quiz.subject}
                      status="live"
                      onClick={() => onStartQuiz(quiz)}
                    />
                  ))
                ) : (
                  <Card className="bg-card border border-border shadow-xl">
                    <CardContent className="p-6 text-card-foreground text-center">
                      <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">No live quizzes available</p>
                    </CardContent>
                  </Card>
                )}
              </div>

              <h3 className="text-lg font-semibold flex items-center space-x-2 text-card-foreground mt-6 mb-4">
                <Calendar className="w-5 h-5 text-blue-600" />
                <span>Upcoming Quizzes</span>
              </h3>
              <div className="space-y-3">
                {upcomingQuizzes.length > 0 ? (
                  upcomingQuizzes.map((quiz, index) => (
                    <QuizCard
                      key={quiz.id}
                      title={quiz.title}
                      date={new Date(quiz.startTime).toLocaleDateString()}
                      subject={quiz.subject}
                      status="upcoming"
                    />
                  ))
                ) : (
                  <Card className="bg-card border border-border shadow-xl">
                    <CardContent className="p-6 text-card-foreground text-center">
                      <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">No upcoming quizzes</p>
                    </CardContent>
                  </Card>
                )}
              </div>

              <Button className="w-full" variant="outline">
                <Plus className="w-4 h-4 mr-2" />
                View All Quizzes & Revisions
              </Button>
            </div>

            {/* Right Side: Growth Graph */}
            <div>
              <h3 className="text-lg font-semibold flex items-center space-x-2 text-card-foreground mb-4">
                <BarChart3 className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                <span>Performance Growth</span>
              </h3>
              <Card className="bg-card border border-border shadow-xl">
                <CardContent className="p-6 text-card-foreground">
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={performanceData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis 
                        dataKey="week" 
                        stroke="#6b7280"
                        fontSize={12}
                      />
                      <YAxis 
                        stroke="#6b7280"
                        fontSize={12}
                        domain={[0, 100]}
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'var(--background)', 
                          color: 'var(--foreground)',
                          border: '1px solid var(--border)',
                          borderRadius: '8px',
                          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                        }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="marks" 
                        stroke="#8b5cf6" 
                        strokeWidth={3}
                        dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 4 }}
                        activeDot={{ r: 6, stroke: '#8b5cf6', strokeWidth: 2 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </div>
        </>
      )}
    </div>
  )

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <SidebarProvider>
        <Sidebar className="bg-sidebar text-sidebar-foreground">
          <div className="flex flex-col h-full justify-between">
            <div className="flex-1 space-y-2">
              <SidebarItem
                icon={<LayoutDashboard size={20} />}
                text="Dashboard"
                active={activeView === "dashboard"}
                onClick={() => setActiveView("dashboard")}
              />
              <SidebarItem
                icon={<Trophy size={20} />}
                text="Quizzes"
                active={activeView === "quizzes"}
                onClick={() => setActiveView("quizzes")}
              />
              <SidebarItem
                icon={<BarChart3 size={20} />}
                text="Past Performance"
                active={activeView === "performance"}
                onClick={() => setActiveView("performance")}
              />
              <SidebarItem
                icon={<Settings size={20} />}
                text="Profile"
                active={activeView === "settings"}
                onClick={() => setActiveView("settings")}
              />
            </div>
            <div className="space-y-2 pt-4 border-t border-border">
              <SidebarItem 
                icon={<LogOut size={20} />} 
                text="Logout" 
                onClick={onLogout} 
                active={false} 
              />
            </div>
          </div>
        </Sidebar>

        <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto bg-background">
          <header className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <SidebarTrigger>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <ChevronLeft className="w-5 h-5" />
                </Button>
              </SidebarTrigger>
              <div>
                <h2 className="text-2xl font-bold text-card-foreground">
                  {activeView === "dashboard" && "Dashboard"}
                  {activeView === "quizzes" && "My Quizzes"}
                  {activeView === "performance" && "Past Performance"}
                  {activeView === "settings" && "Profile & Settings"}
                </h2>
                <p className="text-muted-foreground text-sm">
                  {activeView === "dashboard" && "Welcome to your learning dashboard"}
                  {activeView === "quizzes" && "Manage and track your quiz activities"}
                  {activeView === "performance" && "View your quiz history and analytics"}
                  {activeView === "settings" && "Manage your account and preferences"}
                </p>
              </div>
            </div>
            <ThemeToggle />
          </header>

          <div className="max-w-7xl mx-auto">
            {activeView === "dashboard" && <DashboardView />}
            {activeView === "quizzes" && <MyQuizzesPanel onStartQuiz={onStartQuiz} />}
            {activeView === "performance" && <PerformanceGraphs data={[]} />}
            {activeView === "settings" && <ProfileSettingsPanel />}
          </div>
        </main>
      </SidebarProvider>
    </div>
  )
}
export default StudentDashboard

