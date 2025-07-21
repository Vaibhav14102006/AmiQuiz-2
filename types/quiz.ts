export interface Question {
  id: string
  text: string
  options: string[]
  correctAnswer: number
  explanation?: string
  points: number
}

export interface StudentAnswer {
  questionId: string
  selectedAnswer: number
  isCorrect: boolean
  timeSpent: number
}

export interface QuizAttempt {
  id: string
  studentName: string
  score: number
  totalQuestions: number
  timeSpent: number
  completedAt: string
  answers: StudentAnswer[]
}

export interface Quiz {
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
  questions: Question[]
  createdAt: string
  updatedAt: string
  createdBy: string
  teacherId: string
  teacherName: string
  totalQuestions: number
  quizCode: string
  attempts: QuizAttempt[]
} 