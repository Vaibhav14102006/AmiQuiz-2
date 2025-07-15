"use client"

import { useState, useEffect } from "react"
import { Button } from "./ui/button"
import { Card, CardContent } from "./ui/card"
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
  Target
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

export default function QuizTaking({ quiz, onComplete, onExit, currentUser }: QuizTakingProps) {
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
  }, [])

  // Update question time spent
  useEffect(() => {
    const interval = setInterval(() => {
      setQuestionStates(prev => {
        const newStates = [...prev]
        newStates[currentQuestionIndex].timeSpent += 1
        return newStates
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [currentQuestionIndex])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const handleAnswerSelect = (answerIndex: number) => {
    setQuestionStates(prev => {
      const newStates = [...prev]
      newStates[currentQuestionIndex] = {
        ...newStates[currentQuestionIndex],
        answered: true,
        selectedAnswer: answerIndex
      }
      return newStates
    })
  }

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
    if (state.markedForReview) return 'marked'
    if (state.answered) return 'answered'
    if (state.visited) return 'not-answered'
    return 'not-visited'
  }

  const getQuestionStatusColor = (status: string) => {
    switch (status) {
      case 'answered': return 'bg-green-500 hover:bg-green-600'
      case 'marked': return 'bg-purple-500 hover:bg-purple-600'
      case 'not-answered': return 'bg-red-500 hover:bg-red-600'
      case 'not-visited': return 'bg-gray-400 hover:bg-gray-500'
      default: return 'bg-gray-400 hover:bg-gray-500'
    }
  }

  const answeredCount = questionStates.filter(q => q.answered).length
  const markedCount = questionStates.filter(q => q.markedForReview).length
  const notAnsweredCount = questionStates.filter(q => q.visited && !q.answered).length
  const notVisitedCount = questionStates.filter(q => !q.visited).length

  // Instructions Dialog
  if (showInstructions) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex items-center justify-center p-4">
        <Card className="bg-white/10 backdrop-blur-sm border-gray-700 max-w-2xl w-full">
          <CardContent className="p-8">
            <div className="text-center mb-6">
              <h1 className="text-3xl font-bold text-white mb-2">{quiz.title}</h1>
              <p className="text-white text-lg">Read the instructions carefully before starting</p>
            </div>
            
            <div className="space-y-4 mb-6">
              <div className="flex items-center space-x-3 text-white">
                <Clock className="w-5 h-5 text-blue-400" />
                <span>Duration: {quiz.timeLimit} minutes</span>
              </div>
              <div className="flex items-center space-x-3 text-white">
                <BookOpen className="w-5 h-5 text-green-400" />
                <span>Total Questions: {quiz.questions.length}</span>
              </div>
              <div className="flex items-center space-x-3 text-white">
                <Target className="w-5 h-5 text-yellow-400" />
                <span>Total Marks: {quiz.totalMarks}</span>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-4 mb-6">
              <h3 className="text-lg font-semibold text-white mb-3">Instructions:</h3>
              <ul className="space-y-2 text-white">
                {quiz.instructions.map((instruction: string, index: number) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="text-blue-400 mt-1">•</span>
                    <span className="text-base">{instruction}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-blue-900/20 border border-blue-500/30 p-4 rounded-lg mb-6">
              <div className="flex items-center space-x-2 text-blue-400 mb-2">
                <BookOpen className="w-4 h-4" />
                <span className="font-medium">Quiz Rules & Information:</span>
              </div>
              <ul className="text-sm text-blue-300 space-y-1">
                <li>• Each question carries {quiz.questions[0]?.marks || 4} marks</li>
                <li>• There is no negative marking for incorrect answers</li>
                <li>• You can attempt all questions in any order</li>
                <li>• Use the question palette to navigate between questions</li>
                <li>• Mark questions for review to return to them later</li>
                <li>• All answers are auto-saved as you proceed</li>
                <li>• Timer will auto-submit the test when time expires</li>
                <li>• You cannot return to the test after submission</li>
              </ul>
            </div>

            <div className="bg-yellow-900/20 border border-yellow-500/30 p-4 rounded-lg mb-6">
              <div className="flex items-center space-x-2 text-yellow-400 mb-2">
                <AlertTriangle className="w-4 h-4" />
                <span className="font-medium">Important Notes:</span>
              </div>
              <ul className="text-sm text-yellow-300 space-y-1">
                <li>• Ensure stable internet connection during the test</li>
                <li>• Do not refresh or close the browser window</li>
                <li>• Use the "Exit" button if you need to leave the test</li>
                <li>• Your progress will be lost if you exit the test</li>
              </ul>
            </div>

            <div className="flex justify-center space-x-4">
              <Button
                variant="outline"
                onClick={onExit}
                className="text-white border-gray-600 hover:bg-gray-700"
                {...cursorProps.button}
              >
                Exit
              </Button>
              <Button
                onClick={() => setShowInstructions(false)}
                className="bg-blue-600 hover:bg-blue-700"
                {...cursorProps.button}
              >
                Start Test
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (isSubmitting) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex items-center justify-center">
        <div className="text-center text-white">
          <div className="text-6xl mb-4 animate-bounce">📊</div>
          <h2 className="text-2xl font-bold mb-2 text-white">Submitting Test</h2>
          <p className="text-white text-lg font-medium">Calculating your results...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-gray-900/95 backdrop-blur-sm border-b border-gray-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <BookOpen className="w-6 h-6 text-blue-400" />
                <h1 className="text-xl font-bold text-white">{quiz.subject}</h1>
              </div>
              <Badge variant="outline" className="text-white border-white">
                Q.{currentQuestionIndex + 1} of {quiz.questions.length}
              </Badge>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-white">
                <Clock className="w-5 h-5 text-red-400" />
                <span className={`text-xl font-mono font-bold ${
                  timeLeft < 300 ? 'text-red-400 animate-pulse' : 'text-white'
                }`}>
                  {formatTime(timeLeft)}
                </span>
              </div>
              
              {/* Student Profile Corner */}
              <div className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-lg px-3 py-2 border border-gray-600">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <div className="text-left">
                  <div className="text-sm font-medium text-white">{currentUser?.name || 'Student'}</div>
                  <div className="text-xs text-gray-300">{currentUser?.studentId || 'ID: STU001'}</div>
                </div>
              </div>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowExitDialog(true)}
                className="text-white border-white hover:bg-red-600 hover:border-red-600"
                {...cursorProps.button}
              >
                Exit
              </Button>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="mt-3">
            <div className="flex justify-between text-sm text-gray-300 mb-1">
              <span>Progress</span>
              <span>{answeredCount}/{quiz.questions.length} answered</span>
            </div>
            <Progress 
              value={(answeredCount / quiz.questions.length) * 100} 
              className="h-2"
            />
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Question Area */}
          <div className="lg:col-span-3">
            <Card className="bg-white/10 backdrop-blur-sm border-gray-700 shadow-xl">
              <CardContent className="p-6">
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <h2 className="text-xl font-semibold text-white">
                        Question {currentQuestionIndex + 1}
                      </h2>
                      <Badge variant="secondary" className="bg-blue-600 text-white">
                        {currentQuestion.marks} marks
                      </Badge>
                      <Badge variant="outline" className="text-gray-300 border-gray-600">
                        {currentQuestion.topic}
                      </Badge>
                    </div>
                    <Badge 
                      variant="outline" 
                      className={`${
                        currentQuestion.difficulty === 'easy' ? 'text-green-400 border-green-400' :
                        currentQuestion.difficulty === 'medium' ? 'text-yellow-400 border-yellow-400' :
                        'text-red-400 border-red-400'
                      }`}
                    >
                      {currentQuestion.difficulty}
                    </Badge>
                  </div>
                  {/* Per-question timer */}
                  <div className="flex items-center space-x-2 mb-2">
                    <Clock className="w-5 h-5 text-green-400" />
                    <span className="text-green-300 font-mono font-semibold">Time on this question: {formatTime(currentState.timeSpent)}</span>
                  </div>
                  <p className="text-lg text-gray-100 leading-relaxed">
                    {currentQuestion.text}
                  </p>
                </div>

                <RadioGroup
                  value={currentState.selectedAnswer?.toString() || ''}
                  onValueChange={(value) => handleAnswerSelect(parseInt(value))}
                  className="space-y-3"
                >
                  {currentQuestion.options.map((option: string, index: number) => (
                    <div key={index} className="flex items-center space-x-3">
                      <RadioGroupItem
                        value={index.toString()}
                        id={`option-${index}`}
                        className={
                          currentState.selectedAnswer === index
                            ? "bg-green-600 border-green-600 text-white"
                            : "text-blue-600"
                        }
                      />
                      <Label
                        htmlFor={`option-${index}`}
                        className={`text-gray-100 cursor-pointer flex-1 p-4 rounded-lg border transition-colors
                          ${currentState.selectedAnswer === index ? 'border-green-600 bg-green-600/20 text-green-200' : 'border-gray-600 hover:bg-gray-700/50'}
                        `}
                        {...cursorProps.option}
                      >
                        <span className="font-medium text-blue-400 mr-2">
                          {String.fromCharCode(65 + index)}.
                        </span>
                        {option}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 mt-8 pt-6 border-t border-gray-700">
                  <Button
                    variant="outline"
                    onClick={handleClearResponse}
                    className="text-white border-gray-600 hover:bg-gray-700"
                    {...cursorProps.button}
                  >
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Clear Response
                  </Button>
                  
                  <Button
                    variant="outline"
                    onClick={handleMarkForReview}
                    className={`${
                      currentState.markedForReview 
                        ? 'bg-purple-600 text-white border-purple-600' 
                        : 'text-white border-gray-600 hover:bg-gray-700'
                    }`}
                    {...cursorProps.button}
                  >
                    <Bookmark className="w-4 h-4 mr-2" />
                    {currentState.markedForReview ? 'Unmark Review' : 'Mark for Review'}
                  </Button>
                  
                  <Button
                    variant="outline"
                    onClick={handlePrevious}
                    disabled={currentQuestionIndex === 0}
                    className="text-white border-gray-600 hover:bg-gray-700 disabled:opacity-50"
                    {...cursorProps.button}
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Previous
                  </Button>
                  
                  <Button
                    onClick={handleSaveAndNext}
                    disabled={currentQuestionIndex === quiz.questions.length - 1}
                    className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
                    {...cursorProps.button}
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Save & Next
                  </Button>
                  
                  {currentQuestionIndex === quiz.questions.length - 1 && (
                    <Button
                      onClick={() => setShowSubmitDialog(true)}
                      className="bg-green-600 hover:bg-green-700"
                      {...cursorProps.button}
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
            <Card className="bg-white/10 backdrop-blur-sm border-gray-700 shadow-xl">
              <CardContent className="p-4">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                  <Eye className="w-5 h-5 mr-2" />
                  Question Palette
                </h3>
                
                <div className="grid grid-cols-5 gap-2 mb-4">
                  {quiz.questions.map((_: any, index: number) => {
                    const status = getQuestionStatus(index)
                    const isCurrent = index === currentQuestionIndex
                    
                    return (
                      <button
                        key={index}
                        onClick={() => handleQuestionPaletteClick(index)}
                        className={`
                          w-10 h-10 rounded-lg text-sm font-medium transition-all
                          ${getQuestionStatusColor(status)}
                          ${isCurrent ? 'ring-2 ring-blue-400 ring-offset-2 ring-offset-gray-900' : ''}
                          hover:scale-105 text-white
                        `}
                        {...cursorProps.button}
                      >
                        {index + 1}
                      </button>
                    )
                  })}
                </div>

                {/* Legend */}
                <div className="space-y-2 text-sm mb-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-gray-400 rounded"></div>
                    <span className="text-white">Not Visited</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-red-500 rounded"></div>
                    <span className="text-white">Not Answered</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-green-500 rounded"></div>
                    <span className="text-white">Answered</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-purple-500 rounded"></div>
                    <span className="text-white">Marked for Review</span>
                  </div>
                </div>

                {/* Performance Preview */}
                <div className="mt-4 p-3 bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-lg border border-blue-500/30">
                  <h4 className="text-sm font-semibold text-white mb-2 flex items-center">
                    <Target className="w-4 h-4 mr-1" />
                    Performance Preview
                  </h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-300">Progress:</span>
                      <span className="text-xs font-medium text-blue-400">
                        {Math.round((answeredCount / quiz.questions.length) * 100)}%
                      </span>
                    </div>
                    <Progress 
                      value={(answeredCount / quiz.questions.length) * 100} 
                      className="h-1"
                    />
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="text-center p-1 bg-green-500/20 rounded">
                        <div className="text-green-400 font-medium">{answeredCount}</div>
                        <div className="text-gray-400">Answered</div>
                      </div>
                      <div className="text-center p-1 bg-red-500/20 rounded">
                        <div className="text-red-400 font-medium">{notAnsweredCount}</div>
                        <div className="text-gray-400">Pending</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Summary */}
                <div className="mt-4 p-3 bg-gray-800/50 rounded-lg">
                  <h4 className="text-sm font-semibold text-white mb-2">Summary</h4>
                  <div className="space-y-1 text-xs text-white">
                    <div className="flex justify-between">
                      <span>Total:</span>
                      <span className="font-medium">{quiz.questions.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Answered:</span>
                      <span className="font-medium text-green-400">{answeredCount}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Not Answered:</span>
                      <span className="font-medium text-red-400">{notAnsweredCount}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Marked:</span>
                      <span className="font-medium text-purple-400">{markedCount}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Not Visited:</span>
                      <span className="font-medium text-gray-400">{notVisitedCount}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Submit Confirmation Dialog */}
      <Dialog open={showSubmitDialog} onOpenChange={setShowSubmitDialog}>
        <DialogContent className="bg-gray-800 border-gray-700">
          <DialogHeader>
            <DialogTitle className="text-white font-semibold">Submit Test</DialogTitle>
            <DialogDescription className="text-white">
              Are you sure you want to submit your quiz? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm text-white">
              <div>
                <span className="font-medium">Answered:</span> {answeredCount}/{quiz.questions.length}
              </div>
              <div>
                <span className="font-medium">Marked for Review:</span> {markedCount}
              </div>
              <div>
                <span className="font-medium">Time Remaining:</span> {formatTime(timeLeft)}
              </div>
              <div>
                <span className="font-medium">Progress:</span> {Math.round((answeredCount / quiz.questions.length) * 100)}%
              </div>
            </div>
            
            <div className="bg-yellow-900/20 border border-yellow-500/30 p-3 rounded-lg">
              <div className="flex items-center space-x-2 text-yellow-400 mb-2">
                <AlertTriangle className="w-4 h-4" />
                <span className="font-medium">Important</span>
              </div>
              <ul className="text-sm text-yellow-300 space-y-1">
                <li>• You cannot return to the test after submission</li>
                <li>• All answers will be final</li>
                <li>• Your results will be calculated immediately</li>
              </ul>
            </div>
          </div>
          
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowSubmitDialog(false)}
              className="text-white border-gray-600 hover:bg-gray-700"
              {...cursorProps.button}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              className="bg-green-600 hover:bg-green-700"
              {...cursorProps.button}
            >
              Submit Test
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Exit Confirmation Dialog */}
      <Dialog open={showExitDialog} onOpenChange={setShowExitDialog}>
        <DialogContent className="bg-gray-800 border-gray-700">
          <DialogHeader>
            <DialogTitle className="text-white font-semibold">Exit Test</DialogTitle>
            <DialogDescription className="text-white">
              Are you sure you want to exit? Your progress will be lost.
            </DialogDescription>
          </DialogHeader>
          
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowExitDialog(false)}
              className="text-white border-gray-600 hover:bg-gray-700"
              {...cursorProps.button}
            >
              Cancel
            </Button>
            <Button
              onClick={onExit}
              className="bg-red-600 hover:bg-red-700"
              {...cursorProps.button}
            >
              Exit Test
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
