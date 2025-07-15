"use client"

import { useState } from "react"
import { Button } from "./ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { Badge } from "./ui/badge"
import { Textarea } from "./ui/textarea"
import { 
  Plus, 
  Trash2, 
  Save, 
  Eye, 
  Clock, 
  BookOpen,
  Target,
  Users,
  Calendar
} from "lucide-react"

interface Question {
  id: string
  text: string
  options: string[]
  correctAnswer: number
  explanation?: string
  points: number
}

interface Quiz {
  title: string
  subject: string
  description: string
  duration: number
  totalMarks: number
  questions: Question[]
}

interface QuizBuilderProps {
  onSave: (quiz: Quiz) => void
}

export default function QuizBuilder({ onSave }: QuizBuilderProps) {
  const [quiz, setQuiz] = useState<Quiz>({
    title: "",
    subject: "",
    description: "",
    duration: 60,
    totalMarks: 0,
    questions: [],
  })

  const [currentQuestion, setCurrentQuestion] = useState({
    text: "",
    options: ["", "", "", ""],
    correctAnswer: 0,
    explanation: "",
    points: 4,
  })

  const [activeStep, setActiveStep] = useState(1)

  const subjects = [
    "Mathematics",
    "Physics", 
    "Chemistry",
    "Biology",
    "Computer Science",
    "English",
    "History",
    "Geography"
  ]

  const handleQuizInfoChange = (field: keyof Quiz, value: string | number) => {
    setQuiz((prev) => ({ ...prev, [field]: value }))
  }

  const handleQuestionChange = (field: string, value: string | number) => {
    setCurrentQuestion((prev) => ({ ...prev, [field]: value }))
  }

  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...currentQuestion.options]
    newOptions[index] = value
    setCurrentQuestion((prev) => ({ ...prev, options: newOptions }))
  }

  const addQuestion = () => {
    if (currentQuestion.text && currentQuestion.options.every((opt) => opt.trim())) {
      const newQuestion: Question = {
        id: Date.now().toString(),
        ...currentQuestion,
      }
      setQuiz((prev) => ({ 
        ...prev, 
        questions: [...prev.questions, newQuestion],
        totalMarks: prev.totalMarks + currentQuestion.points
      }))
      setCurrentQuestion({
        text: "",
        options: ["", "", "", ""],
        correctAnswer: 0,
        explanation: "",
        points: 4,
      })
    }
  }

  const removeQuestion = (questionId: string) => {
    const questionToRemove = quiz.questions.find(q => q.id === questionId)
    if (questionToRemove) {
      setQuiz((prev) => ({
        ...prev,
        questions: prev.questions.filter((q) => q.id !== questionId),
        totalMarks: prev.totalMarks - questionToRemove.points
      }))
    }
  }

  const handleSave = () => {
    if (quiz.title && quiz.subject && quiz.questions.length > 0) {
      onSave(quiz)
      setQuiz({
        title: "",
        subject: "",
        description: "",
        duration: 60,
        totalMarks: 0,
        questions: [],
      })
      setActiveStep(1)
    }
  }

  const steps = [
    { number: 1, title: "Quiz Info", icon: "📝" },
    { number: 2, title: "Add Questions", icon: "❓" },
    { number: 3, title: "Preview & Save", icon: "👀" },
  ]

  return (
    <div className="space-y-6">
      {/* Progress Steps */}
      <Card>
        <CardContent className="p-6">
          <div className="flex justify-center space-x-8">
            {steps.map((step) => (
              <div
                key={step.number}
                className={`flex items-center space-x-3 cursor-pointer transition-all duration-300 ${
                  activeStep >= step.number ? "text-foreground" : "text-muted-foreground"
                }`}
                onClick={() => setActiveStep(step.number)}
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold transition-all duration-300 ${
                    activeStep >= step.number
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {activeStep > step.number ? "✓" : step.icon}
                </div>
                <span className="font-semibold uppercase tracking-wide">{step.title}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Step 1: Quiz Information */}
      {activeStep === 1 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              Quiz Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="title">Quiz Title</Label>
                <Input
                  id="title"
                  value={quiz.title}
                  onChange={(e) => handleQuizInfoChange("title", e.target.value)}
                  placeholder="Enter quiz title..."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <select
                  id="subject"
                  value={quiz.subject}
                  onChange={(e) => handleQuizInfoChange("subject", e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="">Select Subject</option>
                  {subjects.map((subject) => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="duration">Duration (Minutes)</Label>
                <Input
                  id="duration"
                  type="number"
                  value={quiz.duration}
                  onChange={(e) => handleQuizInfoChange("duration", Number.parseInt(e.target.value))}
                  min="5"
                  max="180"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Input
                  id="description"
                  value={quiz.description}
                  onChange={(e) => handleQuizInfoChange("description", e.target.value)}
                  placeholder="Brief description of the quiz..."
                />
              </div>
            </div>

            <div className="flex justify-end">
              <Button
                onClick={() => setActiveStep(2)}
                disabled={!quiz.title || !quiz.subject}
              >
                Next: Add Questions
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Question Builder */}
      {activeStep === 2 && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5" />
                Add Question
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="question">Question Text</Label>
                <Textarea
                  id="question"
                  value={currentQuestion.text}
                  onChange={(e) => handleQuestionChange("text", e.target.value)}
                  placeholder="Enter your question..."
                  rows={3}
                />
              </div>

              <div className="space-y-4">
                <Label>Options</Label>
                {currentQuestion.options.map((option, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <input
                      type="radio"
                      name="correctAnswer"
                      checked={currentQuestion.correctAnswer === index}
                      onChange={() => handleQuestionChange("correctAnswer", index)}
                      className="w-4 h-4"
                    />
                    <Input
                      value={option}
                      onChange={(e) => handleOptionChange(index, e.target.value)}
                      placeholder={`Option ${String.fromCharCode(65 + index)}`}
                    />
                  </div>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="points">Points</Label>
                  <Input
                    id="points"
                    type="number"
                    value={currentQuestion.points}
                    onChange={(e) => handleQuestionChange("points", Number.parseInt(e.target.value))}
                    min="1"
                    max="10"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="explanation">Explanation (Optional)</Label>
                  <Input
                    id="explanation"
                    value={currentQuestion.explanation}
                    onChange={(e) => handleQuestionChange("explanation", e.target.value)}
                    placeholder="Explanation for the correct answer..."
                  />
                </div>
              </div>

              <div className="flex justify-between">
                <Button
                  variant="outline"
                  onClick={() => setActiveStep(1)}
                >
                  Previous
                </Button>
                <Button
                  onClick={addQuestion}
                  disabled={!currentQuestion.text || currentQuestion.options.some(opt => !opt.trim())}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Question
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Added Questions */}
          {quiz.questions.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Added Questions ({quiz.questions.length})</span>
                  <Button
                    onClick={() => setActiveStep(3)}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Preview & Save
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {quiz.questions.map((question, index) => (
                    <div key={question.id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start mb-3">
                        <h4 className="text-lg font-semibold">
                          Q{index + 1}: {question.text.substring(0, 100)}
                          {question.text.length > 100 && "..."}
                        </h4>
                        <div className="flex space-x-2">
                          <Badge variant="secondary">
                            {question.points} pts
                          </Badge>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => removeQuestion(question.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="grid md:grid-cols-2 gap-2">
                        {question.options.map((option, optIndex) => (
                          <div
                            key={optIndex}
                            className={`p-2 rounded text-sm ${
                              question.correctAnswer === optIndex
                                ? "bg-green-100 text-green-800 border border-green-200"
                                : "bg-gray-50 text-gray-700"
                            }`}
                          >
                            {String.fromCharCode(65 + optIndex)}: {option}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Step 3: Preview & Save */}
      {activeStep === 3 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Eye className="w-5 h-5" />
              Quiz Preview
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Quiz Summary */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{quiz.title}</div>
                <div className="text-sm text-blue-500">Title</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{quiz.questions.length}</div>
                <div className="text-sm text-green-500">Questions</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">{quiz.duration} min</div>
                <div className="text-sm text-purple-500">Duration</div>
              </div>
              <div className="text-center p-4 bg-yellow-50 rounded-lg">
                <div className="text-2xl font-bold text-yellow-600">{quiz.totalMarks}</div>
                <div className="text-sm text-yellow-500">Total Points</div>
              </div>
            </div>

            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={() => setActiveStep(2)}
              >
                Back to Questions
              </Button>
              <Button
                onClick={handleSave}
                disabled={!quiz.title || !quiz.subject || quiz.questions.length === 0}
                className="bg-green-600 hover:bg-green-700"
              >
                <Save className="w-4 h-4 mr-2" />
                Save Quiz
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
