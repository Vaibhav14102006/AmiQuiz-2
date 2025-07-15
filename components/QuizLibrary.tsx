"use client"

import { useState } from "react"

interface QuizLibraryProps {
  onStartQuiz?: (quiz: any) => void
}

export default function QuizLibrary({ onStartQuiz }: QuizLibraryProps) {
  const [selectedCategory, setSelectedCategory] = useState("all")

  const categories = [
    { id: "all", name: "All Categories", icon: "📚" },
    { id: "math", name: "Mathematics", icon: "🔢" },
    { id: "science", name: "Science", icon: "🔬" },
    { id: "english", name: "English", icon: "📖" },
    { id: "history", name: "History", icon: "🏛️" },
    { id: "geography", name: "Geography", icon: "🌍" },
  ]

  const templateQuizzes = [
    {
      id: "template-1",
      title: "Basic Algebra Quiz",
      category: "math",
      description: "Fundamental algebraic concepts and equations",
      questions: 15,
      difficulty: "Beginner",
      estimatedTime: 20,
    },
    {
      id: "template-2",
      title: "World War II History",
      category: "history",
      description: "Key events and figures from WWII",
      questions: 20,
      difficulty: "Intermediate",
      estimatedTime: 25,
    },
    {
      id: "template-3",
      title: "Cell Biology Basics",
      category: "science",
      description: "Introduction to cellular structure and function",
      questions: 18,
      difficulty: "Beginner",
      estimatedTime: 22,
    },
    {
      id: "template-4",
      title: "Shakespeare's Plays",
      category: "english",
      description: "Famous works and characters by Shakespeare",
      questions: 12,
      difficulty: "Advanced",
      estimatedTime: 18,
    },
  ]

  const filteredQuizzes =
    selectedCategory === "all" ? templateQuizzes : templateQuizzes.filter((q) => q.category === selectedCategory)

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "text-green-400 bg-green-400/20"
      case "Intermediate":
        return "text-yellow-400 bg-yellow-400/20"
      case "Advanced":
        return "text-red-400 bg-red-400/20"
      default:
        return "text-gray-400 bg-gray-400/20"
    }
  }

  return (
    <div className="space-y-6">
      <div className="glass-container p-8 fade-in">
        <h2 className="text-3xl font-bold text-white mb-8 font-mono uppercase tracking-wider flex items-center">
          <span className="text-4xl mr-4">🏛️</span>
          Quiz Library
        </h2>

        {/* Categories */}
        <div className="flex flex-wrap gap-3 mb-8">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center space-x-2 ${
                selectedCategory === category.id
                  ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white glow-active"
                  : "glass-container text-gray-300 hover:text-white hover:glow-subtle"
              }`}
            >
              <span className="text-xl">{category.icon}</span>
              <span className="uppercase tracking-wide">{category.name}</span>
            </button>
          ))}
        </div>

        {/* Template Quizzes */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredQuizzes.map((quiz) => (
            <div key={quiz.id} className="glass-container p-6 hover:glow-subtle transition-all duration-300 group">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors">
                  {quiz.title}
                </h3>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getDifficultyColor(quiz.difficulty)}`}>
                  {quiz.difficulty}
                </span>
              </div>

              <p className="text-gray-300 mb-6 leading-relaxed">{quiz.description}</p>

              <div className="grid grid-cols-3 gap-4 text-sm mb-6">
                <div className="text-center">
                  <div className="text-lg font-bold text-blue-400">{quiz.questions}</div>
                  <div className="text-gray-400">Questions</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-green-400">{quiz.estimatedTime}</div>
                  <div className="text-gray-400">Minutes</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-purple-400">
                    {categories.find((c) => c.id === quiz.category)?.icon}
                  </div>
                  <div className="text-gray-400">Category</div>
                </div>
              </div>

              <div className="flex space-x-3">
                <button className="flex-1 glow-button px-4 py-3 text-white font-semibold rounded-lg transition-all duration-300">
                  USE TEMPLATE
                </button>
                <button className="px-4 py-3 glass-container text-gray-300 hover:text-white rounded-lg transition-all duration-300">
                  PREVIEW
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredQuizzes.length === 0 && (
          <div className="text-center py-16">
            <div className="text-8xl mb-6">📚</div>
            <p className="text-gray-300 text-2xl mb-4">No templates found</p>
            <p className="text-gray-400">Try selecting a different category!</p>
          </div>
        )}
      </div>

      {/* Coming Soon Features */}
      <div className="glass-container p-8 fade-in">
        <h3 className="text-2xl font-bold text-white mb-6 font-mono uppercase tracking-wider flex items-center">
          <span className="text-3xl mr-3">🚀</span>
          Coming Soon
        </h3>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: "🤖", title: "AI Quiz Generator", description: "Generate quizzes automatically using AI" },
            { icon: "🌐", title: "Community Library", description: "Share and discover quizzes from other teachers" },
            { icon: "📊", title: "Advanced Analytics", description: "Detailed performance insights and reports" },
          ].map((feature, index) => (
            <div key={index} className="glass-container p-6 text-center opacity-75">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h4 className="text-lg font-bold text-white mb-2">{feature.title}</h4>
              <p className="text-gray-400 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
