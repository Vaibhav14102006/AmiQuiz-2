"use client"

import { useState } from "react"
import { Button } from "./ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { Badge } from "./ui/badge"
import { Textarea } from "./ui/textarea"
import { Checkbox } from "./ui/checkbox"
import { 
  Plus, 
  Trash2, 
  Save, 
  Eye, 
  Clock, 
  BookOpen,
  Target,
  Users,
  Calendar,
  Settings
} from "lucide-react"

interface Question {
  id: string
  text: string
  options: string[]
  correctAnswer: number
  explanation?: string
  points: number
}

interface QuizData {
  // Basic Info
  title: string
  description: string
  subject: string

  // Timing
  startTime: string
  endTime: string
  timeLimit: number // in minutes

  // Targeting
  targetAudience: string[]
  programme: string[]
  branch: string[]
  semester: string[]
  year: string[]
  section: string[]
  group: string[]

  // Quiz Settings
  isLive: boolean
  totalMarks: number

  // Questions
  questions: Question[]
}

interface EnhancedQuizBuilderProps {
  onSave: (quiz: QuizData) => void
  currentUser: any
}

export default function EnhancedQuizBuilder({ onSave, currentUser }: EnhancedQuizBuilderProps) {
  const [quiz, setQuiz] = useState<QuizData>({
    title: "",
    description: "",
    subject: "",
    startTime: "",
    endTime: "",
    timeLimit: 60,
    targetAudience: [],
    programme: [],
    branch: [],
    semester: [],
    year: [],
    section: [],
    group: [],
    isLive: false,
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

  // Options for dropdowns
  const subjects = ["Mathematics", "Physics", "Chemistry", "Biology", "Computer Science", "English", "History"]
  const programmes = ["B.Tech", "M.Tech", "BCA", "MCA", "B.Sc", "M.Sc", "MBA", "BBA"]
  const branches = ["Computer Science", "Information Technology", "Electronics", "Mechanical", "Civil", "Electrical"]
  const semesters = ["1", "2", "3", "4", "5", "6", "7", "8"]
  const years = ["2024", "2023", "2022", "2021"]
  const sections = ["A", "B", "C", "D", "E"]
  const groups = ["Group 1", "Group 2", "Group 3", "Group 4"]
  const audiences = ["All Students", "Specific Programme", "Specific Branch", "Specific Year"]

  const handleQuizInfoChange = (field: keyof QuizData, value: any) => {
    setQuiz((prev) => ({ ...prev, [field]: value }))
  }

  const handleMultiSelectChange = (field: keyof QuizData, value: string, checked: boolean) => {
    setQuiz((prev) => {
      const currentArray = prev[field] as string[]
      if (checked) {
        return { ...prev, [field]: [...currentArray, value] }
      } else {
        return { ...prev, [field]: currentArray.filter((item) => item !== value) }
      }
    })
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
        totalMarks: prev.totalMarks + currentQuestion.points,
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
    const questionToRemove = quiz.questions.find((q) => q.id === questionId)
    if (questionToRemove) {
      setQuiz((prev) => ({
        ...prev,
        questions: prev.questions.filter((q) => q.id !== questionId),
        totalMarks: prev.totalMarks - questionToRemove.points,
      }))
    }
  }

  const handleSave = () => {
    if (quiz.title && quiz.subject && quiz.questions.length > 0) {
      const completeQuiz = {
        ...quiz,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        createdBy: currentUser.id,
        teacherId: currentUser.teacherId || currentUser.id,
        teacherName: currentUser.name,
        totalQuestions: quiz.questions.length,
        quizCode: Math.random().toString(36).substring(2, 8).toUpperCase(),
        attempts: [],
      }
      onSave(completeQuiz)
    }
  }

  const steps = [
    { number: 1, title: "Basic Info", icon: "📝" },
    { number: 2, title: "Targeting", icon: "🎯" },
    { number: 3, title: "Timing & Settings", icon: "⏰" },
    { number: 4, title: "Questions", icon: "❓" },
    { number: 5, title: "Review", icon: "👀" },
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

      {/* Step 1: Basic Info */}
      {activeStep === 1 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              Basic Information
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
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={quiz.description}
                onChange={(e) => handleQuizInfoChange("description", e.target.value)}
                placeholder="Describe the quiz content and objectives..."
                rows={3}
              />
            </div>

            <div className="flex justify-end">
              <Button
                onClick={() => setActiveStep(2)}
                disabled={!quiz.title || !quiz.subject}
              >
                Next: Targeting
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Targeting */}
      {activeStep === 2 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5" />
              Target Audience
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <Label>Programmes</Label>
                <div className="space-y-2">
                  {programmes.map((programme) => (
                    <div key={programme} className="flex items-center space-x-2">
                      <Checkbox
                        id={programme}
                        checked={quiz.programme.includes(programme)}
                        onCheckedChange={(checked) => 
                          handleMultiSelectChange("programme", programme, checked as boolean)
                        }
                      />
                      <Label htmlFor={programme}>{programme}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <Label>Branches</Label>
                <div className="space-y-2">
                  {branches.map((branch) => (
                    <div key={branch} className="flex items-center space-x-2">
                      <Checkbox
                        id={branch}
                        checked={quiz.branch.includes(branch)}
                        onCheckedChange={(checked) => 
                          handleMultiSelectChange("branch", branch, checked as boolean)
                        }
                      />
                      <Label htmlFor={branch}>{branch}</Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-4">
                <Label>Semesters</Label>
                <div className="grid grid-cols-2 gap-2">
                  {semesters.map((semester) => (
                    <div key={semester} className="flex items-center space-x-2">
                      <Checkbox
                        id={semester}
                        checked={quiz.semester.includes(semester)}
                        onCheckedChange={(checked) => 
                          handleMultiSelectChange("semester", semester, checked as boolean)
                        }
                      />
                      <Label htmlFor={semester}>{semester}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <Label>Years</Label>
                <div className="space-y-2">
                  {years.map((year) => (
                    <div key={year} className="flex items-center space-x-2">
                      <Checkbox
                        id={year}
                        checked={quiz.year.includes(year)}
                        onCheckedChange={(checked) => 
                          handleMultiSelectChange("year", year, checked as boolean)
                        }
                      />
                      <Label htmlFor={year}>{year}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <Label>Sections</Label>
                <div className="grid grid-cols-2 gap-2">
                  {sections.map((section) => (
                    <div key={section} className="flex items-center space-x-2">
                      <Checkbox
                        id={section}
                        checked={quiz.section.includes(section)}
                        onCheckedChange={(checked) => 
                          handleMultiSelectChange("section", section, checked as boolean)
                        }
                      />
                      <Label htmlFor={section}>{section}</Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <Label>Groups</Label>
              <div className="grid grid-cols-4 gap-2">
                {groups.map((group) => (
                  <div key={group} className="flex items-center space-x-2">
                    <Checkbox
                      id={group}
                      checked={quiz.group.includes(group)}
                      onCheckedChange={(checked) =>
                        handleMultiSelectChange("group", group, checked as boolean)
                      }
                    />
                    <Label htmlFor={group}>{group}</Label>
                  </div>
                ))}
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
                onClick={() => setActiveStep(3)}
              >
                Next: Timing & Settings
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Timing & Settings */}
      {activeStep === 3 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Timing & Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="startTime">Start Time</Label>
                <Input
                  id="startTime"
                  type="datetime-local"
                  value={quiz.startTime}
                  onChange={(e) => handleQuizInfoChange("startTime", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="endTime">End Time</Label>
                <Input
                  id="endTime"
                  type="datetime-local"
                  value={quiz.endTime}
                  onChange={(e) => handleQuizInfoChange("endTime", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="timeLimit">Time Limit (Minutes)</Label>
                <Input
                  id="timeLimit"
                  type="number"
                  value={quiz.timeLimit}
                  onChange={(e) => handleQuizInfoChange("timeLimit", Number.parseInt(e.target.value))}
                  min="5"
                  max="180"
                />
              </div>

              <div className="space-y-2">
                <Label>Quiz Status</Label>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="isLive"
                    checked={quiz.isLive}
                    onCheckedChange={(checked) => handleQuizInfoChange("isLive", checked)}
                  />
                  <Label htmlFor="isLive">Live Quiz</Label>
                </div>
              </div>
            </div>

            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={() => setActiveStep(2)}
              >
                Previous
              </Button>
              <Button
                onClick={() => setActiveStep(4)}
              >
                Next: Questions
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 4: Questions */}
      {activeStep === 4 && (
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
                  onChange={(e) => setCurrentQuestion(prev => ({ ...prev, text: e.target.value }))}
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
                      onChange={() => setCurrentQuestion(prev => ({ ...prev, correctAnswer: index }))}
                      className="w-4 h-4"
                    />
                    <Input
                      value={option}
                      onChange={(e) => {
                        const newOptions = [...currentQuestion.options]
                        newOptions[index] = e.target.value
                        setCurrentQuestion(prev => ({ ...prev, options: newOptions }))
                      }}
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
                    onChange={(e) => setCurrentQuestion(prev => ({ ...prev, points: Number.parseInt(e.target.value) }))}
                    min="1"
                    max="10"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="explanation">Explanation (Optional)</Label>
                  <Input
                    id="explanation"
                    value={currentQuestion.explanation}
                    onChange={(e) => setCurrentQuestion(prev => ({ ...prev, explanation: e.target.value }))}
                    placeholder="Explanation for the correct answer..."
                  />
                </div>
              </div>

              <div className="flex justify-between">
                <Button
                  variant="outline"
                  onClick={() => setActiveStep(3)}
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
                    onClick={() => setActiveStep(5)}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Review & Save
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

      {/* Step 5: Review */}
      {activeStep === 5 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Eye className="w-5 h-5" />
              Review & Save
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
                <div className="text-2xl font-bold text-purple-600">{quiz.timeLimit} min</div>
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
                onClick={() => setActiveStep(4)}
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
