"use client"

import { useApp } from "../app"

export default function QuizAnalytics() {
  const { currentUser, quizzes } = useApp()

  const teacherQuizzes = quizzes.filter((q) => q.createdBy === currentUser?.id)
  const allAttempts = teacherQuizzes.flatMap((q) => q.attempts)

  const stats = {
    totalQuizzes: teacherQuizzes.length,
    totalAttempts: allAttempts.length,
    averageScore:
      allAttempts.length > 0
        ? Math.round((allAttempts.reduce((sum, a) => sum + a.score, 0) / allAttempts.length) * 100) / 100
        : 0,
    uniqueStudents: new Set(allAttempts.map((a) => a.studentName)).size,
  }

  return (
    <div className="space-y-6">
      <div className="glass-container p-8 fade-in">
        <h2 className="text-3xl font-bold text-white mb-8 font-mono uppercase tracking-wider flex items-center">
          <span className="text-4xl mr-4">📊</span>
          Analytics Dashboard
        </h2>

        {/* Overview Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: "Total Quizzes", value: stats.totalQuizzes, icon: "📝", color: "text-blue-400" },
            { label: "Total Attempts", value: stats.totalAttempts, icon: "🎯", color: "text-green-400" },
            { label: "Average Score", value: `${stats.averageScore}%`, icon: "📈", color: "text-purple-400" },
            { label: "Unique Students", value: stats.uniqueStudents, icon: "👥", color: "text-yellow-400" },
          ].map((stat, index) => (
            <div key={index} className="glass-container p-6 text-center hover:glow-subtle transition-all duration-300">
              <div className="text-4xl mb-3">{stat.icon}</div>
              <div className={`text-3xl font-bold ${stat.color} mb-2`}>{stat.value}</div>
              <div className="text-sm text-gray-400 uppercase tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Quiz Performance */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-white font-mono uppercase tracking-wider">Quiz Performance</h3>

          {teacherQuizzes.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📈</div>
              <p className="text-gray-300 text-lg">No quiz data available</p>
              <p className="text-gray-400">Create quizzes to see analytics!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {teacherQuizzes.map((quiz) => {
                const quizAttempts = quiz.attempts
                const avgScore =
                  quizAttempts.length > 0
                    ? Math.round((quizAttempts.reduce((sum, a) => sum + a.score, 0) / quizAttempts.length) * 100) / 100
                    : 0

                return (
                  <div key={quiz.id} className="glass-container p-6 hover:glow-subtle transition-all duration-300">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="text-xl font-bold text-white mb-2">{quiz.title}</h4>
                        <p className="text-gray-400">
                          {quiz.subject} • {quiz.teacherName}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-purple-400">{avgScore}%</div>
                        <div className="text-sm text-gray-400">Average Score</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 md:grid-cols-6 gap-4 text-sm">
                      <div className="text-center">
                        <div className="text-lg font-bold text-blue-400">{quiz.questions.length}</div>
                        <div className="text-gray-400">Questions</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-green-400">{quizAttempts.length}</div>
                        <div className="text-gray-400">Attempts</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-yellow-400">
                          {new Set(quizAttempts.map((a) => a.studentName)).size}
                        </div>
                        <div className="text-gray-400">Students</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-purple-400">{quiz.timeLimit}</div>
                        <div className="text-gray-400">Minutes</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-pink-400">
                          {quizAttempts.length > 0 ? Math.max(...quizAttempts.map((a) => a.score)) : 0}%
                        </div>
                        <div className="text-gray-400">Best Score</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-red-400">
                          {quizAttempts.length > 0 ? Math.min(...quizAttempts.map((a) => a.score)) : 0}%
                        </div>
                        <div className="text-gray-400">Lowest Score</div>
                      </div>
                    </div>

                    {/* Recent Attempts */}
                    {quizAttempts.length > 0 && (
                      <div className="mt-6">
                        <h5 className="text-lg font-semibold text-white mb-3">Recent Attempts</h5>
                        <div className="space-y-2 max-h-32 overflow-y-auto">
                          {quizAttempts
                            .slice(-5)
                            .reverse()
                            .map((attempt) => (
                              <div
                                key={attempt.id}
                                className="flex justify-between items-center p-3 bg-muted/50 rounded-lg"
                              >
                                <div>
                                  <span className="text-white font-medium">{attempt.studentName}</span>
                                  <span className="text-gray-400 text-sm ml-2">
                                    {new Date(attempt.completedAt).toLocaleDateString()}
                                  </span>
                                </div>
                                <div className="flex items-center space-x-4">
                                  <span
                                    className={`font-bold ${
                                      attempt.score >= 80
                                        ? "text-green-400"
                                        : attempt.score >= 60
                                          ? "text-yellow-400"
                                          : "text-red-400"
                                    }`}
                                  >
                                    {attempt.score}%
                                  </span>
                                  <span className="text-gray-400 text-sm">
                                    {Math.floor(attempt.timeSpent / 60)}m {attempt.timeSpent % 60}s
                                  </span>
                                </div>
                              </div>
                            ))}
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
