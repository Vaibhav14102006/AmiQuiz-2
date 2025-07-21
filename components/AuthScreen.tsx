"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { useTheme } from "./ThemeProvider"
import { Button } from "@/components/ui/button"
import { auth, db } from "../lib/firebase"
import { GoogleAuthProvider, signInWithPopup, createUserWithEmailAndPassword } from "firebase/auth"
import { doc, setDoc, getDoc } from "firebase/firestore"

interface AuthScreenProps {
  onLogin: (user: any) => void
  onBack?: () => void
}

interface UserRegistrationData {
  // Common fields
  name: string
  email: string
  password: string
  role: "teacher" | "student"

  // Student-specific fields
  studentId?: string
  programme?: string
  branch?: string
  semester?: string
  year?: string
  section?: string
  group?: string

  // Teacher-specific fields
  teacherId?: string
  department?: string
  qualification?: string
  experience?: string
}

export default function AuthScreen({ onLogin, onBack }: AuthScreenProps) {
  const [isLogin, setIsLogin] = useState(true)
  const [isAnimating, setIsAnimating] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)
  const { theme, toggleTheme } = useTheme()

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  })

  const [registrationData, setRegistrationData] = useState<UserRegistrationData>({
    name: "",
    email: "",
    password: "",
    role: "student",
  })

  const illusionRef = useRef<HTMLDivElement>(null)

  // VSR 3D tilt effect
  useEffect(() => {
    if (theme !== "vsr") return
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20
      const y = (e.clientY / window.innerHeight - 0.5) * 20
      if (illusionRef.current) {
        illusionRef.current.style.transform = `rotateX(${y}deg) rotateY(${-x}deg)`
      }
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [theme])

  // Generate VSR particles
  const vsrParticles =
    theme === "vsr"
      ? Array.from({ length: 120 }).map((_, i) => {
          const left = Math.random() * 100
          const top = Math.random() * 100
          const duration = (Math.random() * 1.2 + 0.3).toFixed(2)
          return (
            <div
              key={i}
              className="vsr-particle"
              style={{ left: `${left}vw`, top: `${top}vh`, animationDuration: `${duration}s` }}
            />
          )
        })
      : null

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

  const getThemeName = () => {
    switch (theme) {
      case "light":
        return "Light Mode"
      case "dark":
        return "Dark Mode"
      case "evolution":
        return "Evolution-X Mode"
      default:
        return "Evolution-X Mode"
    }
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (loginData.email && loginData.password) {
      setIsAnimating(true)
      try {
        // Sign in with Firebase Auth
        const { signInWithEmailAndPassword } = await import("firebase/auth")
        const userCredential = await signInWithEmailAndPassword(auth, loginData.email, loginData.password)
        const user = userCredential.user
        // Fetch user profile from Firestore
        const userDoc = await getDoc(doc(db, "users", user.uid))
        if (userDoc.exists()) {
          onLogin({ uid: user.uid, ...userDoc.data() })
        } else {
          // fallback: minimal user object
          onLogin({ uid: user.uid, email: user.email })
        }
      } catch (error) {
        console.error("Error during login:", error)
        setIsAnimating(false)
      }
    }
  }

  const handleRegistration = async (e: React.FormEvent) => {
    e.preventDefault()
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1)
      return
    }

    setIsAnimating(true)
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, registrationData.email, registrationData.password)
      const user = userCredential.user
      const userData = {
        uid: user.uid,
        ...registrationData,
      }
      await setDoc(doc(db, "users", user.uid), userData)
      onLogin(userData)
    } catch (error) {
      console.error("Error during registration:", error)
      setIsAnimating(false)
    }
  }

  const handleGoogleSignIn = async () => {
    const provider = new GoogleAuthProvider()
    try {
      const result = await signInWithPopup(auth, provider)
      const user = result.user
      // Fetch user profile from Firestore
      const userDoc = await getDoc(doc(db, "users", user.uid))
      if (userDoc.exists()) {
        onLogin({ uid: user.uid, ...userDoc.data() })
      } else {
        // fallback: minimal user object
        onLogin({ uid: user.uid, email: user.email, name: user.displayName })
      }
    } catch (error) {
      console.error("Error during Google sign-in:", error)
    }
  }

  const programmes = ["B.Tech", "M.Tech", "BCA", "MCA", "B.Sc", "M.Sc", "MBA", "BBA"]
  const branches = ["Computer Science", "Information Technology", "Electronics", "Mechanical", "Civil", "Electrical"]
  const semesters = ["1", "2", "3", "4", "5", "6", "7", "8"]
  const years = ["2024", "2023", "2022", "2021", "2020"]
  const sections = ["A", "B", "C", "D", "E"]
  const groups = ["Group 1", "Group 2", "Group 3", "Group 4"]

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    form: "login" | "registration"
  ) => {
    const { name, value } = e.target
    if (form === "login") {
      setLoginData((prev) => ({ ...prev, [name]: value }))
    } else {
      setRegistrationData((prev) => ({ ...prev, [name]: value as any }))
    }
  }

  return (
    <div className="min-h-screen theme-bg flex items-center justify-center relative overflow-hidden">
      {/* Neon Animated Background */}
      {theme === "neon" && (
        <>
          <div className="neon-anim-bg">
            <div className="neon-line" style={{ top: "10%" }}></div>
            <div className="neon-line neon-line2"></div>
            <div className="neon-line neon-line3"></div>
          </div>
          <div className="neon-wave-bg">
            <svg viewBox="0 0 1440 320" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                fill="#00fff7"
                fillOpacity="0.4"
                d="M0,160L60,170.7C120,181,240,203,360,197.3C480,192,600,160,720,154.7C840,149,960,171,1080,181.3C1200,192,1320,192,1380,192L1440,192L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
              ></path>
              <path
                fill="#ff00cc"
                fillOpacity="0.3"
                d="M0,224L60,197.3C120,171,240,117,360,117.3C480,117,600,171,720,186.7C840,203,960,181,1080,154.7C1200,128,1320,96,1380,80L1440,64L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
              ></path>
            </svg>
          </div>
          <div className="neon-lightning-bg">
            <svg className="lightning" viewBox="0 0 80 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              <polyline
                points="10,10 40,60 20,60 60,110 40,70 70,70 30,10"
                stroke="#00fff7"
                strokeWidth="6"
                strokeLinejoin="round"
                strokeLinecap="round"
                filter="url(#neon-glow)"
              />
              <defs>
                <filter id="neon-glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#00fff7" />
                  <feDropShadow dx="0" dy="0" stdDeviation="12" floodColor="#ff00cc" />
                </filter>
              </defs>
            </svg>
            <svg className="lightning lightning2" viewBox="0 0 80 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              <polyline
                points="10,10 40,60 20,60 60,110 40,70 70,70 30,10"
                stroke="#ff00cc"
                strokeWidth="6"
                strokeLinejoin="round"
                strokeLinecap="round"
                filter="url(#neon-glow2)"
              />
              <defs>
                <filter id="neon-glow2" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#ff00cc" />
                  <feDropShadow dx="0" dy="0" stdDeviation="12" floodColor="#00fff7" />
                </filter>
              </defs>
            </svg>
          </div>
        </>
      )}
      {/* AI Animated Background */}
      {theme === "ai" && (
        <div className="ai-anim-bg">
          <div className="ai-circuit"></div>
        </div>
      )}
      {/* Evolution-X Animated Background */}
      {theme === "evolution" && (
        <>
          <div className="evo-anim-bg">
            <div className="evo-blob evo-blob1"></div>
            <div className="evo-blob evo-blob2"></div>
            <div className="evo-blob evo-blob3"></div>
          </div>
          <div className="evo-gradient-overlay"></div>
        </>
      )}
      {/* Theme-aware background elements */}
      <div className="theme-blob-1"></div>
      <div className="theme-blob-2"></div>
      <div className="theme-blob-3"></div>
      <div className="theme-blob-4"></div>

      {/* VSR Illusion Animated Background */}
      {theme === "vsr" && (
        <>
          <div ref={illusionRef} className="vsr-illusion-tilt">
            <div className="illusion-bg-layer layer1"></div>
            <div className="illusion-bg-layer layer2"></div>
          </div>
          <div className="vsr-particles">{vsrParticles}</div>
          <div className="vsr-waves-bg">
            <svg viewBox="0 0 1440 320" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                fill="#00ffff"
                fillOpacity="0.3"
                d="M0,160 Q180,240 360,160 T720,160 T1080,160 T1440,160 V320 H0 Z"
              />
            </svg>
            <svg className="wave2" viewBox="0 0 1440 320" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                fill="#ff00cc"
                fillOpacity="0.2"
                d="M0,200 Q240,100 480,200 T960,200 T1440,200 V320 H0 Z"
              />
            </svg>
            <svg className="wave3" viewBox="0 0 1440 320" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                fill="#ffcc00"
                fillOpacity="0.15"
                d="M0,240 Q360,320 720,240 T1440,240 V320 H0 Z"
              />
            </svg>
          </div>
          <div className="vsr-gradient-overlay"></div>
          <div className="vsr-scanlines"></div>
        </>
      )}

      {/* Theme Toggle Button */}
      <button
        onClick={toggleTheme}
        className="fixed top-6 right-6 glass-container p-3 rounded-full hover:glow-subtle transition-all duration-300 z-50 group"
        title={getThemeName()}
      >
        <div className="flex items-center space-x-2">
          <span className="text-2xl group-hover:scale-110 transition-transform duration-300">{getThemeIcon()}</span>
          <span className="text-sm font-semibold text-primary hidden md:block">{getThemeName()}</span>
        </div>
      </button>

      {/* Back Button */}
      {onBack && (
        <button
          onClick={onBack}
          className="fixed top-6 left-6 glass-container p-3 rounded-full hover:glow-subtle transition-all duration-300 z-50 group"
          title="Back to Simple Landing Page"
        >
          <div className="flex items-center space-x-2">
            <span className="text-2xl group-hover:scale-110 transition-transform duration-300">←</span>
            <span className="text-sm font-semibold text-primary hidden md:block">Back</span>
          </div>
        </button>
      )}

      <div
        ref={illusionRef}
        className={`glass-container p-10 max-w-2xl w-full mx-4 text-center transition-all duration-800 ${
          isAnimating ? "scale-110 opacity-50" : "fade-in"
        }`}
      >
        <div className="mb-8">
          <div className="text-6xl mb-4 animate-pulse">🎓</div>
          <h1 className="text-5xl font-bold text-primary mb-3 font-mono uppercase tracking-wider">AmiQuiz</h1>
          <p className="text-secondary text-lg">Next-Generation Educational Platform</p>
        </div>

        {/* Auth Mode Toggle */}
        <div className="flex justify-center mb-6">
          <div className="glass-container p-1 rounded-lg flex">
            <button
              onClick={() => setIsLogin(true)}
              className={`px-6 py-2 rounded-lg transition-all duration-300 ${
                isLogin ? "bg-purple-600 text-white" : "text-secondary"
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`px-6 py-2 rounded-lg transition-all duration-300 ${
                !isLogin ? "bg-purple-600 text-white" : "text-secondary"
              }`}
            >
              Sign Up
            </button>
          </div>
        </div>

        <div>
          {isLogin ? (
            /* Login Form */
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="text-center mb-6">
                <h3 className="text-xl font-semibold text-primary mb-2 font-mono uppercase tracking-wider">
                  Account Login
                </h3>
                <p className="text-muted text-sm">Welcome back! Please sign in to continue.</p>
              </div>

              {/* Email Input */}
              <div className="relative">
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={loginData.email}
                  onChange={(e) => handleInputChange(e, "login")}
                  className="w-full p-4 pl-12 bg-transparent border-b-2 border-primary/20 text-white focus:border-primary/80 outline-none transition-colors"
                />
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/50">📧</span>
              </div>

              {/* Password Input */}
              <div className="relative">
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={loginData.password}
                  onChange={(e) => handleInputChange(e, "login")}
                  className="w-full p-4 pl-12 bg-transparent border-b-2 border-primary/20 text-white focus:border-primary/80 outline-none transition-colors"
                />
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/50">🔒</span>
              </div>
              <Button
                type="submit"
                disabled={isAnimating}
                className="w-full glow-button px-8 py-4 text-white font-semibold rounded-lg transition-all duration-300 disabled:opacity-50"
              >
                {isAnimating ? "SIGNING IN..." : "SIGN IN"}
              </Button>
              <div className="my-4 text-center text-muted">OR</div>
              <Button
                type="button"
                onClick={handleGoogleSignIn}
                className="w-full glow-button-secondary px-8 py-4 text-white font-semibold rounded-lg transition-all duration-300 disabled:opacity-50"
              >
                Sign In with Google
              </Button>
            </form>
          ) : (
            /* Registration Form */
            <form onSubmit={handleRegistration} className="space-y-4">
              {/* Step Progress */}
              <div className="flex justify-center space-x-4 mb-6">
                {[1, 2, 3].map((step) => (
                  <div
                    key={step}
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                      currentStep >= step ? "bg-green-600 text-white" : "bg-gray-600 text-gray-300"
                    }`}
                  >
                    {currentStep > step ? "✓" : step}
                  </div>
                ))}
              </div>

              {/* Step 1: Basic Info */}
              {currentStep === 1 && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-primary mb-4">Basic Information</h3>

                  <div>
                    <label className="block text-secondary text-sm font-semibold mb-2 text-left">FULL NAME</label>
                    <input
                      type="text"
                      name="name"
                      value={registrationData.name}
                      onChange={(e) => handleInputChange(e, "registration")}
                      className="glass-input w-full p-4 rounded-lg text-primary placeholder-muted focus:glow-input transition-all duration-300"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-secondary text-sm font-semibold mb-2 text-left">EMAIL</label>
                    <input
                      type="email"
                      name="email"
                      value={registrationData.email}
                      onChange={(e) => handleInputChange(e, "registration")}
                      className="glass-input w-full p-4 rounded-lg text-primary placeholder-muted focus:glow-input transition-all duration-300"
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-secondary text-sm font-semibold mb-2 text-left">PASSWORD</label>
                    <input
                      type="password"
                      name="password"
                      value={registrationData.password}
                      onChange={(e) => handleInputChange(e, "registration")}
                      className="glass-input w-full p-4 rounded-lg text-primary placeholder-muted focus:glow-input transition-all duration-300"
                      placeholder="Create a strong password"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-secondary text-sm font-semibold mb-2 text-left">ROLE</label>
                    <select
                      name="role"
                      value={registrationData.role}
                      onChange={(e) => handleInputChange(e, "registration")}
                      className="glass-input w-full p-4 rounded-lg text-primary bg-transparent focus:glow-input transition-all duration-300"
                      required
                    >
                      <option value="student" className="bg-gray-800">
                        Student
                      </option>
                      <option value="teacher" className="bg-gray-800">
                        Teacher
                      </option>
                    </select>
                  </div>
                </div>
              )}

              {/* Step 2: Role-specific Info */}
              {currentStep === 2 && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-primary mb-4">
                    {registrationData.role === "student" ? "Student Details" : "Teacher Details"}
                  </h3>

                  {registrationData.role === "student" ? (
                    <>
                      <div>
                        <label className="block text-secondary text-sm font-semibold mb-2 text-left">
                          STUDENT ID
                        </label>
                        <input
                          type="text"
                          name="studentId"
                          value={registrationData.studentId || ""}
                          onChange={(e) => handleInputChange(e, "registration")}
                          className="glass-input w-full p-4 rounded-lg text-primary placeholder-muted focus:glow-input transition-all duration-300"
                          placeholder="Enter your student ID"
                          required
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-secondary text-sm font-semibold mb-2 text-left">
                            PROGRAMME
                          </label>
                          <select
                            name="programme"
                            value={registrationData.programme || ""}
                            onChange={(e) => handleInputChange(e, "registration")}
                            className="glass-input w-full p-4 rounded-lg text-primary bg-transparent focus:glow-input transition-all duration-300"
                            required
                          >
                            <option value="" className="bg-gray-800">
                              Select Programme
                            </option>
                            {programmes.map((prog) => (
                              <option key={prog} value={prog} className="bg-gray-800">
                                {prog}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-secondary text-sm font-semibold mb-2 text-left">BRANCH</label>
                          <select
                            name="branch"
                            value={registrationData.branch || ""}
                            onChange={(e) => handleInputChange(e, "registration")}
                            className="glass-input w-full p-4 rounded-lg text-primary bg-transparent focus:glow-input transition-all duration-300"
                            required
                          >
                            <option value="" className="bg-gray-800">
                              Select Branch
                            </option>
                            {branches.map((branch) => (
                              <option key={branch} value={branch} className="bg-gray-800">
                                {branch}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-secondary text-sm font-semibold mb-2 text-left">
                            SEMESTER
                          </label>
                          <select
                            name="semester"
                            value={registrationData.semester || ""}
                            onChange={(e) => handleInputChange(e, "registration")}
                            className="glass-input w-full p-4 rounded-lg text-primary bg-transparent focus:glow-input transition-all duration-300"
                            required
                          >
                            <option value="" className="bg-gray-800">
                              Select Semester
                            </option>
                            {semesters.map((sem) => (
                              <option key={sem} value={sem} className="bg-gray-800">
                                Semester {sem}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-secondary text-sm font-semibold mb-2 text-left">YEAR</label>
                          <select
                            name="year"
                            value={registrationData.year || ""}
                            onChange={(e) => handleInputChange(e, "registration")}
                            className="glass-input w-full p-4 rounded-lg text-primary bg-transparent focus:glow-input transition-all duration-300"
                            required
                          >
                            <option value="" className="bg-gray-800">
                              Select Year
                            </option>
                            {years.map((year) => (
                              <option key={year} value={year} className="bg-gray-800">
                                {year}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-secondary text-sm font-semibold mb-2 text-left">SECTION</label>
                          <select
                            name="section"
                            value={registrationData.section || ""}
                            onChange={(e) => handleInputChange(e, "registration")}
                            className="glass-input w-full p-4 rounded-lg text-primary bg-transparent focus:glow-input transition-all duration-300"
                            required
                          >
                            <option value="" className="bg-gray-800">
                              Select Section
                            </option>
                            {sections.map((section) => (
                              <option key={section} value={section} className="bg-gray-800">
                                Section {section}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-secondary text-sm font-semibold mb-2 text-left">GROUP</label>
                        <select
                          name="group"
                          value={registrationData.group || ""}
                          onChange={(e) => handleInputChange(e, "registration")}
                          className="glass-input w-full p-4 rounded-lg text-primary bg-transparent focus:glow-input transition-all duration-300"
                        >
                          <option value="" className="bg-gray-800">
                            Select Group (Optional)
                          </option>
                          {groups.map((group) => (
                            <option key={group} value={group} className="bg-gray-800">
                              {group}
                            </option>
                          ))}
                        </select>
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <label className="block text-secondary text-sm font-semibold mb-2 text-left">
                          TEACHER ID
                        </label>
                        <input
                          type="text"
                          name="teacherId"
                          value={registrationData.teacherId || ""}
                          onChange={(e) => handleInputChange(e, "registration")}
                          className="glass-input w-full p-4 rounded-lg text-primary placeholder-muted focus:glow-input transition-all duration-300"
                          placeholder="Enter your teacher ID"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-secondary text-sm font-semibold mb-2 text-left">
                          DEPARTMENT
                        </label>
                        <select
                          name="department"
                          value={registrationData.department || ""}
                          onChange={(e) => handleInputChange(e, "registration")}
                          className="glass-input w-full p-4 rounded-lg text-primary bg-transparent focus:glow-input transition-all duration-300"
                          required
                        >
                          <option value="" className="bg-gray-800">
                            Select Department
                          </option>
                          {branches.map((dept) => (
                            <option key={dept} value={dept} className="bg-gray-800">
                              {dept}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-secondary text-sm font-semibold mb-2 text-left">
                          QUALIFICATION
                        </label>
                        <input
                          type="text"
                          name="qualification"
                          value={registrationData.qualification || ""}
                          onChange={(e) => handleInputChange(e, "registration")}
                          className="glass-input w-full p-4 rounded-lg text-primary placeholder-muted focus:glow-input transition-all duration-300"
                          placeholder="e.g., M.Tech, Ph.D"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-secondary text-sm font-semibold mb-2 text-left">
                          EXPERIENCE (Years)
                        </label>
                        <input
                          type="number"
                          name="experience"
                          value={registrationData.experience || ""}
                          onChange={(e) => handleInputChange(e, "registration")}
                          className="glass-input w-full p-4 rounded-lg text-primary placeholder-muted focus:glow-input transition-all duration-300"
                          placeholder="Years of teaching experience"
                          min="0"
                          required
                        />
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Step 3: Confirmation */}
              {currentStep === 3 && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-primary mb-4">Confirm Registration</h3>

                  <div className="glass-container p-6 text-left space-y-2">
                    <div>
                      <strong className="text-secondary">Name:</strong>{" "}
                      <span className="text-primary">{registrationData.name}</span>
                    </div>
                    <div>
                      <strong className="text-secondary">Email:</strong>{" "}
                      <span className="text-primary">{registrationData.email}</span>
                    </div>
                    <div>
                      <strong className="text-secondary">Role:</strong>{" "}
                      <span className="text-primary capitalize">{registrationData.role}</span>
                    </div>

                    {registrationData.role === "student" ? (
                      <>
                        <div>
                          <strong className="text-secondary">Student ID:</strong>{" "}
                          <span className="text-primary">{registrationData.studentId}</span>
                        </div>
                        <div>
                          <strong className="text-secondary">Programme:</strong>{" "}
                          <span className="text-primary">{registrationData.programme}</span>
                        </div>
                        <div>
                          <strong className="text-secondary">Branch:</strong>{" "}
                          <span className="text-primary">{registrationData.branch}</span>
                        </div>
                        <div>
                          <strong className="text-secondary">Semester:</strong>{" "}
                          <span className="text-primary">{registrationData.semester}</span>
                        </div>
                        <div>
                          <strong className="text-secondary">Year:</strong>{" "}
                          <span className="text-primary">{registrationData.year}</span>
                        </div>
                        <div>
                          <strong className="text-secondary">Section:</strong>{" "}
                          <span className="text-primary">{registrationData.section}</span>
                        </div>
                        {registrationData.group && (
                          <div>
                            <strong className="text-secondary">Group:</strong>{" "}
                            <span className="text-primary">{registrationData.group}</span>
                          </div>
                        )}
                      </>
                    ) : (
                      <>
                        <div>
                          <strong className="text-secondary">Teacher ID:</strong>{" "}
                          <span className="text-primary">{registrationData.teacherId}</span>
                        </div>
                        <div>
                          <strong className="text-secondary">Department:</strong>{" "}
                          <span className="text-primary">{registrationData.department}</span>
                        </div>
                        <div>
                          <strong className="text-secondary">Qualification:</strong>{" "}
                          <span className="text-primary">{registrationData.qualification}</span>
                        </div>
                        <div>
                          <strong className="text-secondary">Experience:</strong>{" "}
                          <span className="text-primary">{registrationData.experience} years</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between">
                {currentStep > 1 && (
                  <button
                    type="button"
                    onClick={() => setCurrentStep(currentStep - 1)}
                    className="glow-button-secondary px-6 py-3 text-white font-semibold rounded-lg transition-all duration-300"
                  >
                    ← BACK
                  </button>
                )}

                <button
                  type="submit"
                  disabled={isAnimating}
                  className="glow-button px-8 py-3 text-white font-semibold rounded-lg transition-all duration-300 disabled:opacity-50 ml-auto"
                >
                  {isAnimating ? "REGISTERING..." : currentStep === 3 ? "COMPLETE REGISTRATION" : "NEXT →"}
                </button>
              </div>
            </form>
          )}
        </div>

        <div className="mt-8 text-xs text-muted">
          <p>🔒 Secure • 🎯 Private • 📚 Educational</p>
        </div>
      </div>
    </div>
  )
}
