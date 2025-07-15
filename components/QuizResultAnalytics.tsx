"use client"

import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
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
  Line
} from 'recharts';
import { 
  Trophy, 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  Bookmark,
  Clock,
  Download,
  Printer,
  Eye,
  ArrowLeft,
  TrendingUp,
  Target,
  Award,
  RotateCcw,
  Star,
  Medal,
  BarChart3,
  PieChart as PieChartIcon,
  Timer,
  FileText
} from 'lucide-react';
import { useCursor, cursorProps } from '../hooks/useCursor'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import { useToast } from './ui/use-toast';

interface QuizResult {
  totalQuestions: number;
  answered: number;
  markedForReview: number;
  correctAnswers: number;
  timeSpent: number;
  questionStates: any[];
  questions: any[];
  completedAt: string;
}

interface QuizResultAnalyticsProps {
  results: QuizResult;
  onBack: () => void;
}

const QuizResultAnalytics: React.FC<QuizResultAnalyticsProps> = ({ results, onBack }) => {
  const { toast } = useToast();
  const [selectedQuestion, setSelectedQuestion] = useState<number | null>(null);
  const [showReviewDialog, setShowReviewDialog] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [activeSubject, setActiveSubject] = useState('All');

  const {
    totalQuestions,
    answered,
    markedForReview,
    correctAnswers,
    timeSpent,
    questionStates,
    questions
  } = results;

  const score = Math.round((correctAnswers / totalQuestions) * 100);
  const skipped = totalQuestions - answered;
  const incorrect = answered - correctAnswers;
  const totalMarks = questions.reduce((sum, q) => sum + q.marks, 0);
  const obtainedMarks = questionStates.reduce((sum, state, index) => {
    if (state.answered && state.selectedAnswer === questions[index].correctAnswer) {
      return sum + questions[index].marks;
    }
    return sum;
  }, 0);

  // Calculate performance metrics
  const getPerformanceRemark = () => {
    if (score >= 90) return { text: 'Excellent', color: 'text-green-500', bg: 'bg-green-500/20', icon: '🏆' };
    if (score >= 80) return { text: 'Very Good', color: 'text-blue-500', bg: 'bg-blue-500/20', icon: '🥇' };
    if (score >= 70) return { text: 'Good', color: 'text-yellow-500', bg: 'bg-yellow-500/20', icon: '🥈' };
    if (score >= 60) return { text: 'Average', color: 'text-orange-500', bg: 'bg-orange-500/20', icon: '🥉' };
    return { text: 'Needs Improvement', color: 'text-red-500', bg: 'bg-red-500/20', icon: '📚' };
  };

  const getEstimatedRank = () => {
    // Mock rank estimation based on score
    const totalCandidates = 100000;
    let estimatedRank;
    
    if (score >= 95) estimatedRank = Math.floor(Math.random() * 1000) + 1;
    else if (score >= 90) estimatedRank = Math.floor(Math.random() * 5000) + 1000;
    else if (score >= 80) estimatedRank = Math.floor(Math.random() * 15000) + 5000;
    else if (score >= 70) estimatedRank = Math.floor(Math.random() * 25000) + 20000;
    else if (score >= 60) estimatedRank = Math.floor(Math.random() * 30000) + 45000;
    else estimatedRank = Math.floor(Math.random() * 20000) + 75000;
    
    return estimatedRank;
  };

  const performanceRemark = getPerformanceRemark();
  const estimatedRank = getEstimatedRank();

  // Prepare data for charts
  const performanceData = questions.map((question, index) => {
    const state = questionStates[index];
    let status = 'Skipped';
    if (state.answered) {
      status = state.selectedAnswer === question.correctAnswer ? 'Correct' : 'Incorrect';
    }
    
    return {
      questionNumber: index + 1,
      status,
      timeSpent: state.timeSpent,
      marks: state.answered && state.selectedAnswer === question.correctAnswer ? question.marks : 0
    };
  });

  const pieChartData = [
    { name: 'Correct', value: correctAnswers, color: '#10B981' },
    { name: 'Incorrect', value: incorrect, color: '#EF4444' },
    { name: 'Skipped', value: skipped, color: '#6B7280' },
    { name: 'Marked for Review', value: markedForReview, color: '#8B5CF6' }
  ];

  const timeData = questions.map((_, index) => ({
    questionNumber: index + 1,
    timeSpent: questionStates[index].timeSpent
  }));

  const handleExportPDF = () => {
    // Mock PDF export functionality
    toast({
      title: "Export PDF",
      description: "PDF export functionality would be implemented here",
    });
  };

  const handlePrint = () => {
    window.print();
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const formatTotalTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}h ${mins}m ${secs}s`;
    }
    return `${mins}m ${secs}s`;
  };

  const getAnswerStatus = (index: number) => {
    const state = questionStates[index];
    if (state.answered) {
      if (state.selectedAnswer === questions[index].correctAnswer) {
        return 'correct';
      } else {
        return 'incorrect';
      }
    }
    return 'skipped';
  };

  const getRemarks = () => {
    if (score >= 80) return 'Well done! Keep up the excellent work.';
    if (score >= 60) return 'Good effort! Keep practicing to improve further.';
    return 'Keep practicing! Focus on understanding the concepts better.';
  };

  const handleReviewAnswers = () => {
    setSelectedQuestion(null);
    setShowReviewDialog(true);
  };

  const allSubjects = Array.from(new Set(questions.map(q => q.subject || 'General')));
  const filteredQuestions = activeSubject === 'All' ? questions : questions.filter(q => (q.subject || 'General') === activeSubject);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={onBack}
              className="text-white border-gray-600 hover:bg-gray-700"
              {...cursorProps.button}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-white">Test Results</h1>
              <p className="text-gray-300">JEE Main Physics Mock Test</p>
            </div>
          </div>
          
          <div className="flex space-x-3">
            <Button
              variant="outline"
              onClick={handleExportPDF}
              className="text-white border-gray-600 hover:bg-gray-700"
              {...cursorProps.button}
            >
              <Download className="w-4 h-4 mr-2" />
              Export PDF
            </Button>
            <Button
              variant="outline"
              onClick={handlePrint}
              className="text-white border-gray-600 hover:bg-gray-700"
              {...cursorProps.button}
            >
              <Printer className="w-4 h-4 mr-2" />
              Print
            </Button>
          </div>
        </div>

        {/* Main Results Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Score Card */}
          <Card className="bg-white/10 backdrop-blur-sm border-gray-700 shadow-xl">
            <CardContent className="p-6 text-center">
              <div className="text-6xl mb-4">{performanceRemark.icon}</div>
              <h2 className="text-2xl font-bold text-white mb-2">{score}%</h2>
              <p className={`text-lg font-medium ${performanceRemark.color}`}>
                {performanceRemark.text}
              </p>
              <div className="mt-4 space-y-2 text-sm text-gray-300">
                <div>Marks: {obtainedMarks}/{totalMarks}</div>
                <div>Correct: {correctAnswers}/{totalQuestions}</div>
                <div>Time: {formatTotalTime(timeSpent)}</div>
              </div>
            </CardContent>
          </Card>

          {/* Performance Stats */}
          <Card className="bg-white/10 backdrop-blur-sm border-gray-700 shadow-xl">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <BarChart3 className="w-5 h-5 mr-2" />
                Performance Stats
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Correct Answers</span>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span className="text-white font-medium">{correctAnswers}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Incorrect Answers</span>
                  <div className="flex items-center space-x-2">
                    <XCircle className="w-4 h-4 text-red-400" />
                    <span className="text-white font-medium">{incorrect}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Skipped Questions</span>
                  <div className="flex items-center space-x-2">
                    <AlertCircle className="w-4 h-4 text-gray-400" />
                    <span className="text-white font-medium">{skipped}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Marked for Review</span>
                  <div className="flex items-center space-x-2">
                    <Bookmark className="w-4 h-4 text-purple-400" />
                    <span className="text-white font-medium">{markedForReview}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Rank Estimation */}
          <Card className="bg-white/10 backdrop-blur-sm border-gray-700 shadow-xl">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <Medal className="w-5 h-5 mr-2" />
                Rank Estimation
              </h3>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400 mb-2">
                  #{estimatedRank.toLocaleString()}
                </div>
                <p className="text-gray-300 text-sm">out of 1,00,000 candidates</p>
                <div className="mt-4 p-3 bg-yellow-900/20 rounded-lg">
                  <p className="text-yellow-300 text-sm">
                    {score >= 80 ? 'Excellent performance!' : 
                     score >= 60 ? 'Good performance!' : 
                     'Keep practicing!'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Analytics Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-gray-800/50">
            <TabsTrigger value="overview" className="text-white">Overview</TabsTrigger>
            <TabsTrigger value="performance" className="text-white">Performance</TabsTrigger>
            <TabsTrigger value="time" className="text-white">Time Analysis</TabsTrigger>
            <TabsTrigger value="review" className="text-white">Review Answers</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Pie Chart */}
              <Card className="bg-white/10 backdrop-blur-sm border-gray-700 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <PieChartIcon className="w-5 h-5 mr-2" />
                    Question Distribution
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={pieChartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }: { name: string; percent: number }) => `${name} ${(percent * 100).toFixed(0)}%`}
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
                </CardContent>
              </Card>

              {/* Remarks */}
              <Card className="bg-white/10 backdrop-blur-sm border-gray-700 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Star className="w-5 h-5 mr-2" />
                    Performance Remarks
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className={`p-4 rounded-lg ${performanceRemark.bg}`}>
                      <h4 className={`font-semibold ${performanceRemark.color}`}>
                        {performanceRemark.text}
                      </h4>
                      <p className="text-gray-300 mt-2">{getRemarks()}</p>
                    </div>
                    
                    <div className="space-y-3">
                      <h4 className="text-white font-medium">Key Insights:</h4>
                      <ul className="space-y-2 text-sm text-gray-300">
                        <li className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-400" />
                          <span>Accuracy: {Math.round((correctAnswers / answered) * 100)}%</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <Clock className="w-4 h-4 text-blue-400" />
                          <span>Average time per question: {formatTime(Math.round(timeSpent / totalQuestions))}</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <Target className="w-4 h-4 text-yellow-400" />
                          <span>Completion rate: {Math.round((answered / totalQuestions) * 100)}%</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="performance" className="mt-6">
            <Card className="bg-white/10 backdrop-blur-sm border-gray-700 shadow-xl">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <BarChart3 className="w-5 h-5 mr-2" />
                  Question-wise Performance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="questionNumber" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1F2937', 
                        border: '1px solid #374151',
                        borderRadius: '8px',
                        color: '#F9FAFB'
                      }}
                    />
                    <Bar dataKey="marks" fill="#10B981" name="Marks Obtained" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="time" className="mt-6">
            <Card className="bg-white/10 backdrop-blur-sm border-gray-700 shadow-xl">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Timer className="w-5 h-5 mr-2" />
                  Time Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={timeData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="questionNumber" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1F2937', 
                        border: '1px solid #374151',
                        borderRadius: '8px',
                        color: '#F9FAFB'
                      }}
                    />
                    <Bar dataKey="timeSpent" fill="#3B82F6" name="Time Spent (seconds)" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="review" className="mt-6">
            <Card className="bg-white/10 backdrop-blur-sm border-gray-700 shadow-xl">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <FileText className="w-5 h-5 mr-2" />
                  Review Answers
                </CardTitle>
              </CardHeader>
              <CardContent>
                {/* Subject Tabs */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <button
                    className={`px-4 py-2 rounded-lg font-semibold transition-all ${activeSubject === 'All' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
                    onClick={() => setActiveSubject('All')}
                  >
                    All
                  </button>
                  {allSubjects.map(subject => (
                    <button
                      key={subject}
                      className={`px-4 py-2 rounded-lg font-semibold transition-all ${activeSubject === subject ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
                      onClick={() => setActiveSubject(subject)}
                    >
                      {subject}
                    </button>
                  ))}
                </div>
                {/* Question Cards */}
                <div className="space-y-4">
                  {filteredQuestions.map((question, index) => {
                    const state = questionStates[index];
                    const status = getAnswerStatus(index);
                    const isCorrect = status === 'correct';
                    const isIncorrect = status === 'incorrect';
                    const isSkipped = status === 'skipped';
                    return (
                      <Card key={index} className="border border-gray-300 dark:border-gray-700 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            {isCorrect && <CheckCircle className="w-6 h-6 text-green-500" />}
                            {isIncorrect && <XCircle className="w-6 h-6 text-red-500" />}
                            {isSkipped && <AlertCircle className="w-6 h-6 text-gray-400" />}
                            <span className="font-semibold text-base">Q{index + 1}:</span>
                            <span className="truncate max-w-xs text-gray-900 dark:text-white">{question.text}</span>
                          </div>
                          <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded" onClick={() => { setSelectedQuestion(index); setShowReviewDialog(true); }}>
                            Detailed Solution
                          </Button>
                        </div>
                        <div className="flex flex-wrap gap-4 text-xs text-gray-600 dark:text-gray-300 mb-2">
                          <span><b>{state.timeSpent}s</b> Time Taken</span>
                          <span><b>50s</b> Avg. Time</span>
                          <span><b>100%</b> Attempted by</span>
                          <span><b>90%</b> Correct by</span>
                        </div>
                        <div className="flex gap-2">
                          {question.options.map((option, optIdx) => (
                            <div key={optIdx} className={`px-2 py-1 rounded border text-xs ${optIdx === question.correctAnswer ? 'border-green-500 bg-green-50 dark:bg-green-900/20' : optIdx === state.selectedAnswer && !isCorrect ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-gray-200 dark:border-gray-600'}`}>{String.fromCharCode(65 + optIdx)}. {option}</div>
                          ))}
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Review Dialog */}
      <Dialog open={showReviewDialog} onOpenChange={setShowReviewDialog}>
        <DialogContent className="bg-gray-800 border-gray-700 max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-white">
              {selectedQuestion !== null 
                ? `Question ${selectedQuestion + 1} Review`
                : 'Review All Answers'
              }
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6">
            {(selectedQuestion !== null ? [selectedQuestion] : Array.from({ length: questions.length }, (_, i) => i)).map((index) => {
              const question = questions[index];
              const state = questionStates[index];
              const status = getAnswerStatus(index);
              
              return (
                <div key={index} className="border border-gray-700 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-white">
                      Question {index + 1}
                    </h3>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant="outline" 
                        className="text-gray-300 border-gray-600"
                      >
                        {question.topic}
                      </Badge>
                      <Badge 
                        className={`${
                          status === 'correct' ? 'bg-green-500' :
                          status === 'incorrect' ? 'bg-red-500' :
                          'bg-gray-500'
                        } text-white`}
                      >
                        {status === 'correct' ? 'Correct' :
                         status === 'incorrect' ? 'Incorrect' :
                         'Skipped'}
                      </Badge>
                    </div>
                  </div>
                  
                  <p className="text-gray-100 mb-4">{question.text}</p>
                  
                  <div className="space-y-2 mb-4">
                    {question.options.map((option: string, optIndex: number) => (
                      <div
                        key={optIndex}
                        className={`p-3 rounded-lg border ${
                          optIndex === question.correctAnswer 
                            ? 'border-green-500 bg-green-500/20' 
                            : optIndex === state.selectedAnswer && state.selectedAnswer !== question.correctAnswer
                            ? 'border-red-500 bg-red-500/20'
                            : 'border-gray-600'
                        }`}
                      >
                        <span className="font-medium text-blue-400 mr-2">
                          {String.fromCharCode(65 + optIndex)}.
                        </span>
                        {option}
                        {optIndex === question.correctAnswer && (
                          <CheckCircle className="w-4 h-4 text-green-400 inline ml-2" />
                        )}
                        {optIndex === state.selectedAnswer && state.selectedAnswer !== question.correctAnswer && (
                          <XCircle className="w-4 h-4 text-red-400 inline ml-2" />
                        )}
                      </div>
                    ))}
                  </div>
                  
                  <div className="bg-gray-700/50 rounded-lg p-3">
                    <h4 className="text-white font-medium mb-2">Explanation:</h4>
                    <p className="text-gray-300 text-sm">{question.explanation}</p>
                  </div>
                  
                  <div className="flex items-center justify-between mt-4 text-sm text-gray-400">
                    <span>Time spent: {formatTime(state.timeSpent)}</span>
                    <span>Marks: {status === 'correct' ? question.marks : 0}/{question.marks}</span>
                  </div>
                </div>
              );
            })}
          </div>
          
          <DialogFooter>
            <Button
              onClick={() => setShowReviewDialog(false)}
              className="bg-blue-600 hover:bg-blue-700"
              {...cursorProps.button}
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default QuizResultAnalytics; 