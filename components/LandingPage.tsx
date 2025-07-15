"use client"

import * as React from "react"
import { useState } from "react"
import { Button } from "./ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Badge } from "./ui/badge"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs"
import { Separator } from "./ui/separator"
import { useToast } from "./ui/use-toast"
import ThemeToggle from "./ThemeToggle"

interface LandingPageProps {
  onLogin: (user: any) => void
  onDemoLogin: (role: "student" | "teacher") => void
  onSwitchToAdvanced: () => void
}

export default function LandingPage({ onLogin, onDemoLogin, onSwitchToAdvanced }: LandingPageProps) {
  const [activeTab, setActiveTab] = useState("login")
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
  })

  const [registerForm, setRegisterForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "student" as "student" | "teacher",
  })

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      if (loginForm.email && loginForm.password) {
        const user = {
          id: "user-1",
          name: "Demo User",
          email: loginForm.email,
          role: "student" as const,
          studentId: "STU001",
          programme: "B.Tech",
          branch: "Computer Science",
          semester: "3",
          year: "2024",
          section: "A",
        }
        onLogin(user)
        toast({
          title: "Login successful!",
          description: "Welcome back to AmiQuiz!",
        })
      } else {
        toast({
          title: "Login failed",
          description: "Please check your credentials.",
          variant: "destructive",
        })
      }
      setIsLoading(false)
    }, 1000)
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    if (registerForm.password !== registerForm.confirmPassword) {
      toast({
        title: "Registration failed",
        description: "Passwords do not match.",
        variant: "destructive",
      })
      setIsLoading(false)
      return
    }

    // Simulate API call
    setTimeout(() => {
      const user = {
        id: "user-2",
        name: registerForm.name,
        email: registerForm.email,
        role: registerForm.role,
        ...(registerForm.role === "student" && {
          studentId: "STU002",
          programme: "B.Tech",
          branch: "Computer Science",
          semester: "3",
          year: "2024",
          section: "A",
        }),
        ...(registerForm.role === "teacher" && {
          teacherId: "TCH002",
          department: "Computer Science",
          qualification: "Ph.D.",
          experience: "5 years",
        }),
      }
      onLogin(user)
      toast({
        title: "Registration successful!",
        description: "Welcome to AmiQuiz!",
      })
      setIsLoading(false)
    }, 1000)
  }

  const handleDemoLogin = (role: "student" | "teacher") => {
    onDemoLogin(role)
    toast({
      title: "Demo mode activated!",
      description: `Welcome to AmiQuiz as a ${role}!`,
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
      <div className="absolute top-40 right-20 w-72 h-72 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>

      {/* Header */}
      <header className="relative z-10 p-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="text-4xl">🎓</div>
            <div>
              <h1 className="text-3xl font-bold text-white font-mono">AmiQuiz</h1>
              <p className="text-purple-300 text-sm">Interactive Learning Platform</p>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 font-mono">
              Welcome to{" "}
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                AmiQuiz
              </span>
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Experience interactive learning with real-time quizzes, collaborative study groups, and advanced analytics. 
              Join thousands of students and teachers in the future of education.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <Badge variant="secondary" className="text-lg px-4 py-2">
                🚀 Real-time Quizzes
              </Badge>
              <Badge variant="secondary" className="text-lg px-4 py-2">
                📊 Advanced Analytics
              </Badge>
              <Badge variant="secondary" className="text-lg px-4 py-2">
                👥 Collaborative Learning
              </Badge>
              <Badge variant="secondary" className="text-lg px-4 py-2">
                🏆 Gamification
              </Badge>
            </div>
          </div>

          {/* Demo Buttons */}
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-white mb-6">Try AmiQuiz Now</h3>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => handleDemoLogin("student")}
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 text-lg font-semibold"
              >
                🎓 Demo as Student
              </Button>
              <Button
                onClick={() => handleDemoLogin("teacher")}
                size="lg"
                variant="outline"
                className="border-purple-500 text-purple-300 hover:bg-purple-500 hover:text-white px-8 py-4 text-lg font-semibold"
              >
                👨‍🏫 Demo as Teacher
              </Button>
            </div>
            
            {/* Advanced Auth Access */}
            <div className="mt-8 pt-8 border-t border-purple-500/20">
              <p className="text-gray-400 mb-4">Want to experience the advanced version?</p>
              <Button
                onClick={onSwitchToAdvanced}
                size="lg"
                variant="ghost"
                className="text-purple-300 hover:text-white border border-purple-500/30 hover:border-purple-500 px-6 py-3 text-base font-semibold"
              >
                🚀 Access Advanced Auth Screen
              </Button>
            </div>
          </div>

          <Separator className="my-12 bg-purple-500/20" />

          {/* Auth Section */}
          <div className="max-w-md mx-auto">
            <Card className="backdrop-blur-sm bg-white/10 border-purple-500/20">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl text-white">Get Started</CardTitle>
                <CardDescription className="text-gray-300">
                  Create an account or sign in to access AmiQuiz
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                  <TabsList className="grid w-full grid-cols-2 bg-purple-500/20">
                    <TabsTrigger value="login" className="text-white">Login</TabsTrigger>
                    <TabsTrigger value="register" className="text-white">Register</TabsTrigger>
                  </TabsList>

                  <TabsContent value="login" className="space-y-4 mt-6">
                    <form onSubmit={handleLogin} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-white">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="Enter your email"
                          value={loginForm.email}
                          onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                          className="bg-white/10 border-purple-500/30 text-white placeholder:text-gray-400"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="password" className="text-white">Password</Label>
                        <Input
                          id="password"
                          type="password"
                          placeholder="Enter your password"
                          value={loginForm.password}
                          onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                          className="bg-white/10 border-purple-500/30 text-white placeholder:text-gray-400"
                          required
                        />
                      </div>
                      <Button
                        type="submit"
                        className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                        disabled={isLoading}
                      >
                        {isLoading ? "Signing in..." : "Sign In"}
                      </Button>
                    </form>
                  </TabsContent>

                  <TabsContent value="register" className="space-y-4 mt-6">
                    <form onSubmit={handleRegister} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-white">Full Name</Label>
                        <Input
                          id="name"
                          type="text"
                          placeholder="Enter your full name"
                          value={registerForm.name}
                          onChange={(e) => setRegisterForm({ ...registerForm, name: e.target.value })}
                          className="bg-white/10 border-purple-500/30 text-white placeholder:text-gray-400"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="reg-email" className="text-white">Email</Label>
                        <Input
                          id="reg-email"
                          type="email"
                          placeholder="Enter your email"
                          value={registerForm.email}
                          onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
                          className="bg-white/10 border-purple-500/30 text-white placeholder:text-gray-400"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="reg-password" className="text-white">Password</Label>
                        <Input
                          id="reg-password"
                          type="password"
                          placeholder="Create a password"
                          value={registerForm.password}
                          onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
                          className="bg-white/10 border-purple-500/30 text-white placeholder:text-gray-400"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="confirm-password" className="text-white">Confirm Password</Label>
                        <Input
                          id="confirm-password"
                          type="password"
                          placeholder="Confirm your password"
                          value={registerForm.confirmPassword}
                          onChange={(e) => setRegisterForm({ ...registerForm, confirmPassword: e.target.value })}
                          className="bg-white/10 border-purple-500/30 text-white placeholder:text-gray-400"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-white">Role</Label>
                        <div className="flex gap-4">
                          <Button
                            type="button"
                            variant={registerForm.role === "student" ? "default" : "outline"}
                            onClick={() => setRegisterForm({ ...registerForm, role: "student" })}
                            className="flex-1"
                          >
                            Student
                          </Button>
                          <Button
                            type="button"
                            variant={registerForm.role === "teacher" ? "default" : "outline"}
                            onClick={() => setRegisterForm({ ...registerForm, role: "teacher" })}
                            className="flex-1"
                          >
                            Teacher
                          </Button>
                        </div>
                      </div>
                      <Button
                        type="submit"
                        className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                        disabled={isLoading}
                      >
                        {isLoading ? "Creating account..." : "Create Account"}
                      </Button>
                    </form>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center py-8 text-gray-400">
        <p>&copy; 2024 AmiQuiz. All rights reserved.</p>
      </footer>
    </div>
  )
} 