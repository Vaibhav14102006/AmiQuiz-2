"use client"

import { useState, useMemo } from "react"
import { Button } from "./ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Badge } from "./ui/badge"
import { Progress } from "./ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs"
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from 'recharts'
import { 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  Bookmark, 
  FileText,
  Printer,
  Eye,
  Trophy,
  Target,
  TrendingUp,
  Award,
  Star,
  Download,
  Share2,
  Clock,
  PieChart as PieChartIcon // Add this line
} from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog'
import { doc, getDoc } from "firebase/firestore";
import { db } from "../lib/firebase";

interface QuizResultsProps {
  results: {
    totalQuestions: number
    answered: number
    markedForReview: number
    correctAnswers: number
    timeSpent: number
    questionStates: any[]
    questions: any[]
    completedAt: string
  }
  quiz: any
  onBack: () => void
  onRetake?: () => void
}

export default function QuizResultsAnalytics({ results, quiz, onBack, onRetake }: QuizResultsProps) {
  const [showReviewDialog, setShowReviewDialog] = useState(false)
  const [reviewQuestionIndex, setReviewQuestionIndex] = useState(0)
  const [showExportDialog, setShowExportDialog] = useState(false)

  const {
    totalQuestions,
    answered,
    markedForReview,
    correctAnswers,
    timeSpent,
    questionStates,
    questions
  } = results

  // Calculate performance metrics
  const performance = useMemo(() => {
    const incorrect = answered - correctAnswers
    const skipped = totalQuestions - answered
    const percentage = Math.round((correctAnswers / totalQuestions) * 100)
    
    let remarks = ""
    if (percentage >= 90) remarks = "Excellent! Outstanding performance!"
    else if (percentage >= 80) remarks = "Very Good! Well done!"
    else if (percentage >= 70) remarks = "Good! Keep improving!"
    else if (percentage >= 60) remarks = "Fair. Need more practice."
    else remarks = "Try Again. Focus on fundamentals."

    return {
      correct: correctAnswers,
      incorrect,
      skipped,
      marked: markedForReview,
      percentage,
      remarks
    }
  }, [correctAnswers, answered, totalQuestions, markedForReview])

  // Prepare data for charts
  const questionPerformanceData = useMemo(() => {
    return questions.map((question, index) => {
      const state = questionStates[index]
      let status = "skipped"
      let color = "#6B7280" // gray
      
      if (state.answered) {
        if (state.selectedAnswer === question.correctAnswer) {
          status = "correct"
          color = "#10B981" // green
        } else {
          status = "incorrect"
          color = "#EF4444" // red
        }
      } else if (state.markedForReview) {
        status = "marked"
        color = "#8B5CF6" // purple
      }
      
      return {
        questionNumber: index + 1,
        status,
        color,
        timeSpent: state.timeSpent,
        isCorrect: state.answered ? state.selectedAnswer === question.correctAnswer : null
      }
    })
  }, [questions, questionStates])

  const pieChartData = useMemo(() => {
    return [
      { name: "Correct", value: performance.correct, color: "#10B981" },
      { name: "Incorrect", value: performance.incorrect, color: "#EF4444" },
      { name: "Skipped", value: performance.skipped, color: "#6B7280" },
      { name: "Marked", value: performance.marked, color: "#8B5CF6" }
    ].filter(item => item.value > 0)
  }, [performance])

  const timeSpentData = useMemo(() => {
    return questions.map((question, index) => ({
      questionNumber: index + 1,
      timeSpent: questionStates[index].timeSpent,
      status: questionStates[index].answered ? "answered" : "skipped"
    }))
  }, [questions, questionStates])

  // Estimated rank simulator
  const estimatedRank = useMemo(() => {
    // Simulate rank based on performance
    const totalParticipants = 100000
    const rankPercentile = (100 - performance.percentage) / 100
    const estimatedRank = Math.round(totalParticipants * rankPercentile)
    return Math.max(1, Math.min(totalParticipants, estimatedRank))
  }, [performance.percentage])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleExportPDF = () => {
    // Simulate PDF export
    toast({
      title: "Exporting PDF",
      description: "Your quiz results are being prepared for download.",
      duration: 3000,
    })
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Quiz Results
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              {quiz.title} - {quiz.subject}
            </p>
          </div>
          <div className="flex space-x-3">
            <Button variant="outline" onClick={() => setShowExportDialog(true)}>
              <FileText className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" onClick={handlePrint}>
              <Printer className="w-4 h-4 mr-2" />
              Print
            </Button>
            <Button onClick={onBack}>
              <Eye className="w-4 h-4 mr-2" />
              Review
            </Button>
          </div>
        </div>

        {/* Score Summary */}
        <Card className="bg-white dark:bg-gray-800">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-2xl">Performance Summary</CardTitle>
              <Badge variant="secondary" className="text-lg px-4 py-2">
                {performance.percentage}%
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <Card className="rounded-xl border border-gray-300 dark:border-gray-700 p-4 flex flex-col items-center text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-full mb-2">
                  <CheckCircle className="w-7 h-7 text-green-600" />
                </div>
                <div className="text-2xl font-bold text-green-600">{performance.correct}</div>
                <div className="text-gray-600 dark:text-gray-400">Correct</div>
              </Card>
              <Card className="rounded-xl border border-gray-300 dark:border-gray-700 p-4 flex flex-col items-center text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-red-100 dark:bg-red-900/20 rounded-full mb-2">
                  <XCircle className="w-7 h-7 text-red-600" />
                </div>
                <div className="text-2xl font-bold text-red-600">{performance.incorrect}</div>
                <div className="text-gray-600 dark:text-gray-400">Incorrect</div>
              </Card>
              <Card className="rounded-xl border border-gray-300 dark:border-gray-700 p-4 flex flex-col items-center text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-gray-100 dark:bg-gray-900/20 rounded-full mb-2">
                  <AlertCircle className="w-7 h-7 text-gray-600" />
                </div>
                <div className="text-2xl font-bold text-gray-600">{performance.skipped}</div>
                <div className="text-gray-600 dark:text-gray-400">Skipped</div>
              </Card>
              <Card className="rounded-xl border border-gray-300 dark:border-gray-700 p-4 flex flex-col items-center text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-full mb-2">
                  <Bookmark className="w-7 h-7 text-purple-600" />
                </div>
                <div className="text-2xl font-bold text-purple-600">{performance.marked}</div>
                <div className="text-gray-600 dark:text-gray-400">Marked</div>
              </Card>
            </div>
            
            <div className="mt-6 text-center">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {performance.remarks}
              </h3>
              <div className="flex items-center justify-center space-x-2 text-gray-600 dark:text-gray-400">
                <Clock className="w-4 h-4" />
                <span>Time Spent: {formatTime(timeSpent)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Rank Simulator */}
        <Card className="bg-white dark:bg-gray-800">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Trophy className="w-5 h-5 mr-2 text-yellow-500" />
              Estimated Rank
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <h3 className="text-3xl font-bold text-blue-600 mb-2">
                #{estimatedRank.toLocaleString()}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                out of 100,000 participants
              </p>
              <div className="mt-4">
                <Progress value={performance.percentage} className="h-3" />
                <p className="text-sm text-gray-500 mt-2">
                  You performed better than {100 - performance.percentage}% of participants
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Comparison Graph */}
        <Card className="bg-white dark:bg-gray-800">
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-blue-500" />
              Comparison: You vs Topper vs Average
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart>
                <XAxis dataKey="label" type="category" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="score" data={[
                  { label: 'You', score: performance.percentage },
                  { label: 'Topper', score: 98 },
                  { label: 'Average', score: 72 }
                ]} stroke="#3B82F6" name="Score (%)" />
              </LineChart>
            </ResponsiveContainer>
            <div className="flex justify-between mt-2 text-sm text-gray-600 dark:text-gray-400">
              <span>Your Score: {performance.percentage}%</span>
              <span>Topper: 98%</span>
              <span>Average: 72%</span>
            </div>
          </CardContent>
        </Card>

        {/* Analytics Tabs */}
        <Tabs defaultValue="performance" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="performance">Performance Graph</TabsTrigger>
            <TabsTrigger value="distribution">Answer Distribution</TabsTrigger>
            <TabsTrigger value="timing">Time Analysis</TabsTrigger>
          </TabsList>

          <TabsContent value="performance" className="space-y-6">
            <Card className="rounded-xl border border-gray-300 dark:border-gray-700 p-4">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><BarChart className="w-5 h-5 text-blue-500" />Question-by-Question Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={questionPerformanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="questionNumber" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="status" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="distribution" className="space-y-6">
            <Card className="rounded-xl border border-gray-300 dark:border-gray-700 p-4">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><PieChartIcon className="w-5 h-5 text-purple-500" />Answer Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={pieChartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {pieChartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Accuracy', value: performance.correct },
                          { name: 'Inaccuracy', value: performance.incorrect + performance.skipped },
                        ]}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#10B981"
                        dataKey="value"
                      >
                        <Cell fill="#10B981" />
                        <Cell fill="#EF4444" />
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  
                  <div className="space-y-4">
                    <h4 className="font-semibold">Breakdown</h4>
                    {pieChartData.map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div 
                            className="w-4 h-4 rounded"
                            style={{ backgroundColor: item.color }}
                          />
                          <span>{item.name}</span>
                        </div>
                        <span className="font-medium">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="timing" className="space-y-6">
            <Card className="rounded-xl border border-gray-300 dark:border-gray-700 p-4">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Clock className="w-5 h-5 text-green-500" />Time Spent Per Question</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={timeSpentData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="questionNumber" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`${value} seconds`, "Time Spent"]} />
                    <Bar dataKey="timeSpent" fill="#3B82F6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Leaderboard */}
        <Card className="rounded-xl border border-gray-300 dark:border-gray-700 p-4 mb-6">
          <CardHeader className="flex flex-row items-center gap-2 mb-2">
            <Trophy className="w-6 h-6 text-yellow-500" />
            <CardTitle className="text-lg font-bold">Leaderboard</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700 text-sm">
                <thead>
                  <tr>
                    <th className="px-4 py-2 text-left font-semibold text-gray-500 uppercase tracking-wider">Rank</th>
                    <th className="px-4 py-2 text-left font-semibold text-gray-500 uppercase tracking-wider">Name</th>
                    <th className="px-4 py-2 text-left font-semibold text-gray-500 uppercase tracking-wider">Score (%)</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { rank: 1, name: 'Topper', score: 98 },
                    { rank: 2, name: 'You', score: performance.percentage },
                    { rank: 3, name: 'Average', score: 72 },
                    { rank: 4, name: 'Student A', score: 65 },
                    { rank: 5, name: 'Student B', score: 60 },
                  ].map((entry, idx) => (
                    <tr key={idx} className={entry.name === 'You' ? 'bg-green-50 dark:bg-green-900/20 font-bold' : ''}>
                      <td className="px-4 py-2">{entry.rank}</td>
                      <td className="px-4 py-2">{entry.name}</td>
                      <td className="px-4 py-2">{entry.score}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4">
          <Button onClick={onBack} variant="outline">
            Back to Dashboard
          </Button>
          {onRetake && (
            <Button onClick={onRetake}>
              <Target className="w-4 h-4 mr-2" />
              Retake Quiz
            </Button>
          )}
        </div>
      </div>

      {/* Review Dialog */}
      <Dialog open={showReviewDialog} onOpenChange={setShowReviewDialog}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Question Review</DialogTitle>
            <DialogDescription>
              Review all questions with your answers and correct solutions
            </DialogDescription>
          </DialogHeader>
          
          {(reviewQuestionIndex !== null ? [reviewQuestionIndex] : Array.from({ length: questions.length }, (_, i) => i)).map((index) => {
            const question = questions[index];
            const state = questionStates[index];
            const status = questionStates[index].answered ? (questionStates[index].selectedAnswer === question.correctAnswer ? 'correct' : 'incorrect') : 'skipped';
            const isCorrect = status === 'correct';
            const isIncorrect = status === 'incorrect';
            const isSkipped = status === 'skipped';
            return (
              <Card key={index} className="border border-gray-300 dark:border-gray-700 rounded-xl p-4 mb-4">
                <div className="flex items-center gap-2 mb-2">
                  {isCorrect && <CheckCircle className="w-6 h-6 text-green-500" />}
                  {isIncorrect && <XCircle className="w-6 h-6 text-red-500" />}
                  {isSkipped && <AlertCircle className="w-6 h-6 text-gray-400" />}
                  <span className="font-semibold text-base">Q{index + 1}:</span>
                  <span className="truncate max-w-xs text-gray-900 dark:text-white">{question.text}</span>
                </div>
                <div className="flex flex-wrap gap-4 text-xs text-gray-600 dark:text-gray-300 mb-2">
                  <span><b>{state.timeSpent}s</b> Time Taken</span>
                  <span><b>50s</b> Avg. Time</span>
                  <span><b>100%</b> Attempted by</span>
                  <span><b>90%</b> Correct by</span>
                </div>
                <div className="flex gap-2 mb-2">
                  {question.options.map((option, optIdx) => (
                    <div key={optIdx} className={`px-2 py-1 rounded border text-xs ${optIdx === question.correctAnswer ? 'border-green-500 bg-green-50 dark:bg-green-900/20' : optIdx === state.selectedAnswer && !isCorrect ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-gray-200 dark:border-gray-600'}`}>{String.fromCharCode(65 + optIdx)}. {option}</div>
                  ))}
                </div>
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3">
                  <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Solution:</h4>
                  <p className="text-blue-800 dark:text-blue-200 text-sm">{question.explanation || 'No detailed solution provided.'}</p>
                </div>
                <div className="flex items-center justify-between mt-4 text-sm text-gray-400">
                  <span>Marks: {status === 'correct' ? question.marks : 0}/{question.marks}</span>
                </div>
              </Card>
            );
          })}
        </DialogContent>
      </Dialog>

      {/* Export Dialog */}
      <Dialog open={showExportDialog} onOpenChange={setShowExportDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Export Results</DialogTitle>
            <DialogDescription>
              Choose how you'd like to export your quiz results
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <Button onClick={handleExportPDF} className="w-full">
              <Download className="w-4 h-4 mr-2" />
              Download PDF Report
            </Button>
            <Button onClick={handlePrint} variant="outline" className="w-full">
              <Printer className="w-4 h-4 mr-2" />
              Print Results
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
} 