"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "./ui/button"
import { Card, CardContent, CardHeader } from "./ui/card"
import { Badge } from "./ui/badge"
import { Progress } from "./ui/progress"
import { RadioGroup, RadioGroupItem } from "./ui/radio-group"
import { Label } from "./ui/label"
import { 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  Bookmark, 
  Eye,
  ArrowLeft,
  ArrowRight,
  Save,
  RotateCcw,
  BookOpen,
  Send,
  AlertTriangle,
  User,
  Settings,
  Target,
  Play,
  Pause,
  Square,
  Check,
  X,
  FileText,
  Printer
} from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog'
import { useToast } from './ui/use-toast'
import { useCursor, cursorProps } from '../hooks/useCursor'
import ThemeToggle from "./ThemeToggle"

interface QuestionState {
  answered: boolean;
  markedForReview: boolean;
  selectedAnswer: number | null;
  timeSpent: number;
  visited: boolean;
}

interface QuizTakingProps {
  quiz: any
  onComplete: (attempt: any) => void
  onExit: () => void
  currentUser?: {
    name: string
    studentId?: string
    email?: string
  }
}

export default function EnhancedQuizTaking({ quiz, onComplete, onExit, currentUser }: QuizTakingProps) {
  const { toast } = useToast()
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [timeLeft, setTimeLeft] = useState(quiz.timeLimit * 60) // Convert to seconds
  const [questionStates, setQuestionStates] = useState<QuestionState[]>(
    quiz.questions.map(() => ({
      answered: false,
      markedForReview: false,
      selectedAnswer: null,
      timeSpent: 0,
      visited: false
    }))
  )
  const [startTime] = useState(Date.now())
  const [questionStartTime, setQuestionStartTime] = useState(Date.now())
  const [showSubmitDialog, setShowSubmitDialog] = useState(false)
  const [showExitDialog, setShowExitDialog] = useState(false)
  const [showInstructions, setShowInstructions] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [autoSaveEnabled, setAutoSaveEnabled] = useState(true)

  const currentQuestion = quiz.questions[currentQuestionIndex]
  const currentState = questionStates[currentQuestionIndex]

  // Mark current question as visited
  useEffect(() => {
    setQuestionStates(prev => {
      const newStates = [...prev]
      newStates[currentQuestionIndex].visited = true
      return newStates
    })
  }, [currentQuestionIndex])

  // Timer effect
  useEffect(() => {
    if (isPaused) return
    
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleSubmit()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [isPaused])

  // Update question time spent
  useEffect(() => {
    if (isPaused) return
    
    const interval = setInterval(() => {
      setQuestionStates(prev => {
        const newStates = [...prev]
        newStates[currentQuestionIndex].timeSpent += 1
        return newStates
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [currentQuestionIndex, isPaused])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const handleAnswerSelect = useCallback((answerIndex: number) => {
    setQuestionStates(prev => {
      const newStates = [...prev]
      newStates[currentQuestionIndex] = {
        ...newStates[currentQuestionIndex],
        answered: true,
        selectedAnswer: answerIndex
      }
      return newStates
    })

    // Auto-save on selection
    if (autoSaveEnabled) {
      toast({
        title: "Answer saved",
        description: "Your response has been automatically saved.",
        duration: 2000,
      })
    }
  }, [currentQuestionIndex, autoSaveEnabled, toast])

  const handleClearResponse = () => {
    setQuestionStates(prev => {
      const newStates = [...prev]
      newStates[currentQuestionIndex] = {
        ...newStates[currentQuestionIndex],
        answered: false,
        selectedAnswer: null
      }
      return newStates
    })
    
    toast({
      title: "Response cleared",
      description: "Your answer has been cleared.",
      duration: 2000,
    })
  }

  const handleMarkForReview = () => {
    setQuestionStates(prev => {
      const newStates = [...prev]
      newStates[currentQuestionIndex] = {
        ...newStates[currentQuestionIndex],
        markedForReview: !newStates[currentQuestionIndex].markedForReview
      }
      return newStates
    })
    
    const isMarked = !currentState.markedForReview
    toast({
      title: isMarked ? "Marked for review" : "Removed from review",
      description: isMarked ? "Question marked for review." : "Question removed from review.",
      duration: 2000,
    })
  }

  const handleSaveAndNext = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
      setQuestionStartTime(Date.now())
    }
  }

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
      setQuestionStartTime(Date.now())
    }
  }

  const handleQuestionPaletteClick = (index: number) => {
    setCurrentQuestionIndex(index)
    setQuestionStartTime(Date.now())
  }

  const handleSubmit = () => {
    setIsSubmitting(true)
    
    // Calculate results
    const results = {
      totalQuestions: quiz.questions.length,
      answered: questionStates.filter(q => q.answered).length,
      markedForReview: questionStates.filter(q => q.markedForReview).length,
      correctAnswers: questionStates.filter((q, index) => 
        q.selectedAnswer === quiz.questions[index].correctAnswer
      ).length,
      timeSpent: Math.round((Date.now() - startTime) / 1000),
      questionStates,
      questions: quiz.questions,
      completedAt: new Date().toISOString()
    }

    setTimeout(() => {
      onComplete(results)
    }, 1000)
  }

  const getQuestionStatus = (index: number) => {
    const state = questionStates[index]
    if (state.markedForReview) return "marked"
    if (state.answered) return "answered"
    if (state.visited) return "visited"
    return "not-visited"
  }

  const getQuestionStatusColor = (status: string) => {
    switch (status) {
      case "not-visited": return "bg-gray-300"
      case "visited": return "bg-red-500"
      case "answered": return "bg-green-500"
      case "marked": return "bg-orange-500"
      default: return "bg-gray-300"
    }
  }

  const getQuestionStatusIcon = (status: string) => {
    switch (status) {
      case "not-visited": return null
      case "visited": return <AlertCircle className="w-3 h-3 text-white" />
      case "answered": return <CheckCircle className="w-3 h-3 text-white" />
      case "marked": return <Bookmark className="w-3 h-3 text-white" />
      default: return null
    }
  }

  const getProgressPercentage = () => {
    return (questionStates.filter(q => q.answered).length / quiz.questions.length) * 100
  }

  const getAnsweredCount = () => questionStates.filter(q => q.answered).length
  const getMarkedCount = () => questionStates.filter(q => q.markedForReview).length
  const getVisitedCount = () => questionStates.filter(q => q.visited).length

  if (showInstructions) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-4">
        <Card className="max-w-4xl mx-auto">
          <CardHeader className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Quiz Instructions
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              {quiz.title} - {quiz.subject}
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Quiz Details</h3>
                <div className="space-y-2 text-sm">
                  <p><strong>Duration:</strong> {quiz.timeLimit} minutes</p>
                  <p><strong>Questions:</strong> {quiz.questions.length}</p>
                  <p><strong>Total Marks:</strong> {quiz.totalMarks}</p>
                  <p><strong>Subject:</strong> {quiz.subject}</p>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Instructions</h3>
                <ul className="space-y-2 text-sm">
                  <li>• Read each question carefully</li>
                  <li>• Select only one answer per question</li>
                  <li>• Use "Mark for Review" to revisit later</li>
                  <li>• Timer will auto-submit when time expires</li>
                  <li>• You can navigate between questions freely</li>
                </ul>
              </div>
            </div>
            <div className="flex justify-center space-x-4">
              <Button 
                onClick={() => setShowInstructions(false)}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Start Quiz
              </Button>
              <Button 
                variant="outline"
                onClick={onExit}
              >
                Exit
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Sticky Top Navigation Bar */}
      <div className="sticky top-0 z-50 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div>
                <h1 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {quiz.subject}
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Question {currentQuestionIndex + 1} of {quiz.questions.length}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <ThemeToggle />
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-red-500" />
                <span className="text-lg font-mono font-bold text-red-600 dark:text-red-400">
                  {formatTime(timeLeft)}
                </span>
              </div>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsPaused(!isPaused)}
              >
                {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowExitDialog(true)}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="mt-3">
            <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-1">
              <span>Progress: {getAnsweredCount()}/{quiz.questions.length}</span>
              <span>{Math.round(getProgressPercentage())}%</span>
            </div>
            <Progress value={getProgressPercentage()} className="h-2" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Main Question Area */}
          <div className="lg:col-span-3">
            <Card className="h-full">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary">
                      Question {currentQuestionIndex + 1}
                    </Badge>
                    <Badge variant="outline">
                      {currentQuestion.points} points
                    </Badge>
                  </div>
                  <div className="flex items-center space-x-2">
                    {currentState.markedForReview && (
                      <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                        <Bookmark className="w-3 h-3 mr-1" />
                        Marked
                      </Badge>
                    )}
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-6">
                {/* Question Text */}
                <div className="prose dark:prose-invert max-w-none">
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                    {currentQuestion.text}
                  </h3>
                </div>

                {/* Options */}
                <RadioGroup
                  value={currentState.selectedAnswer?.toString() || ""}
                  onValueChange={(value) => handleAnswerSelect(parseInt(value))}
                  className="space-y-3"
                >
                  {currentQuestion.options.map((option: string, index: number) => (
                    <div key={index} className="flex items-center space-x-3">
                      <RadioGroupItem value={index.toString()} id={`option-${index}`} className={currentState.selectedAnswer === index ? 'bg-green-600 border-green-600 text-white' : ''} />
                      <Label 
                        htmlFor={`option-${index}`}
                        className={`flex-1 cursor-pointer transition-colors rounded-lg p-4 border
                          ${currentState.selectedAnswer === index ? 'border-green-600 bg-green-600/20 text-green-900 dark:text-green-200' : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white border-gray-300 dark:border-gray-600'}
                        `}
                      >
                        {option}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 pt-6 border-t">
                  <Button
                    variant="outline"
                    onClick={handleClearResponse}
                    disabled={!currentState.answered}
                  >
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Clear Response
                  </Button>
                  
                  <Button
                    variant="outline"
                    onClick={handleMarkForReview}
                    className={currentState.markedForReview ? "bg-orange-100 text-orange-800" : ""}
                  >
                    <Bookmark className="w-4 h-4 mr-2" />
                    {currentState.markedForReview ? "Unmark Review" : "Mark for Review"}
                  </Button>
                  
                  <div className="flex-1" />
                  
                  <Button
                    variant="outline"
                    onClick={handlePrevious}
                    disabled={currentQuestionIndex === 0}
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Previous
                  </Button>
                  
                  {currentQuestionIndex < quiz.questions.length - 1 ? (
                    <Button onClick={handleSaveAndNext}>
                      Save & Next
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  ) : (
                    <Button 
                      onClick={() => setShowSubmitDialog(true)}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Submit Test
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Question Palette */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <h3 className="text-lg font-semibold">Question Palette</h3>
                <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-gray-300 rounded"></div>
                    <span>Not Visited</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-red-500 rounded"></div>
                    <span>Not Answered</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-green-500 rounded"></div>
                    <span>Answered</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-orange-500 rounded"></div>
                    <span>Marked for Review</span>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="grid grid-cols-5 gap-2">
                  {quiz.questions.map((question: any, index: number) => {
                    const status = getQuestionStatus(index)
                    const isCurrent = index === currentQuestionIndex
                    
                    return (
                      <button
                        key={index}
                        onClick={() => handleQuestionPaletteClick(index)}
                        className={`
                          relative w-10 h-10 rounded-lg border-2 transition-all
                          ${isCurrent ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-200 dark:border-gray-600'}
                          ${getQuestionStatusColor(status)}
                          hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500
                        `}
                        title={`Question ${index + 1} - ${status.replace('-', ' ')}`}
                      >
                        <span className="text-xs font-medium text-white">
                          {index + 1}
                        </span>
                        {getQuestionStatusIcon(status)}
                      </button>
                    )
                  })}
                </div>
                
                <div className="mt-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Answered:</span>
                    <span className="font-medium">{getAnsweredCount()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Marked:</span>
                    <span className="font-medium">{getMarkedCount()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Visited:</span>
                    <span className="font-medium">{getVisitedCount()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Submit Dialog */}
      <Dialog open={showSubmitDialog} onOpenChange={setShowSubmitDialog}>
        <DialogContent className="bg-gray-800 border-gray-700">
          <DialogHeader>
            <DialogTitle className="text-white font-semibold">Submit Quiz</DialogTitle>
            <DialogDescription className="text-white">
              Are you sure you want to submit your quiz? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm text-white">
              <div>
                <span className="font-medium">Answered:</span> {getAnsweredCount()}/{quiz.questions.length}
              </div>
              <div>
                <span className="font-medium">Marked for Review:</span> {getMarkedCount()}
              </div>
              <div>
                <span className="font-medium">Time Remaining:</span> {formatTime(timeLeft)}
              </div>
              <div>
                <span className="font-medium">Progress:</span> {Math.round(getProgressPercentage())}%
              </div>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowSubmitDialog(false)} className="text-white border-gray-600 hover:bg-gray-700">
              Cancel
            </Button>
            <Button onClick={handleSubmit} disabled={isSubmitting} className="bg-green-600 hover:bg-green-700">
              {isSubmitting ? "Submitting..." : "Submit Quiz"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Exit Dialog */}
      <Dialog open={showExitDialog} onOpenChange={setShowExitDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Exit Quiz</DialogTitle>
            <DialogDescription>
              Are you sure you want to exit? Your progress will be lost.
            </DialogDescription>
          </DialogHeader>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowExitDialog(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={onExit}>
              Exit Quiz
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
} 