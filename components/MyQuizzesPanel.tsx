import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Clock, BookOpen, Trophy, AlertCircle, Play, Eye } from 'lucide-react';
import { useApp } from '../app';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import QuizResultsAnalytics from './QuizResultsAnalytics';

interface MyQuizzesPanelProps {
  onStartQuiz?: (quiz: any) => void;
}

const MyQuizzesPanel: React.FC<MyQuizzesPanelProps> = ({ onStartQuiz }) => {
  const { currentUser, quizzes } = useApp();
  const [selectedQuiz, setSelectedQuiz] = useState<any>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [viewQuizAttempt, setViewQuizAttempt] = useState<any>(null);

  // Get available quizzes for the current user
  const availableQuizzes = quizzes.filter(quiz => {
    // Check if user matches the target audience
    const matchesProgramme = !quiz.programme.length || quiz.programme.includes(currentUser?.programme || '');
    const matchesBranch = !quiz.branch.length || quiz.branch.includes(currentUser?.branch || '');
    const matchesSemester = !quiz.semester.length || quiz.semester.includes(currentUser?.semester || '');
    const matchesYear = !quiz.year.length || quiz.year.includes(currentUser?.year || '');
    const matchesSection = !quiz.section.length || quiz.section.includes(currentUser?.section || '');
    const matchesGroup = !quiz.group.length || quiz.group.includes(currentUser?.group || '');
    
    return matchesProgramme && matchesBranch && matchesSemester && matchesYear && matchesSection && matchesGroup;
  });

  // Get user's quiz attempts
  const userAttempts = quizzes.flatMap(quiz => 
    quiz.attempts
      .filter(attempt => attempt.studentName === currentUser?.name)
      .map(attempt => ({
        ...attempt,
        quizTitle: quiz.title,
        quizSubject: quiz.subject,
        quizId: quiz.id
      }))
  );

  // Calculate stats
  const stats = {
    totalAttempted: userAttempts.length,
    pending: availableQuizzes.length - userAttempts.length,
    assigned: availableQuizzes.length,
    averageScore: userAttempts.length > 0 
      ? Math.round(userAttempts.reduce((sum, attempt) => sum + attempt.score, 0) / userAttempts.length)
      : 0
  };

  // Get upcoming quizzes (not yet attempted)
  const upcomingQuizzes = availableQuizzes.filter(quiz => 
    !userAttempts.some(attempt => attempt.quizId === quiz.id)
  );

  // Get recent attempts
  const recentAttempts = userAttempts
    .sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime())
    .slice(0, 5);

  const handleStartQuiz = (quiz: any) => {
    setSelectedQuiz(quiz);
    setShowConfirmDialog(true);
  };

  const confirmStartQuiz = () => {
    if (selectedQuiz && onStartQuiz) {
      onStartQuiz(selectedQuiz);
    }
    setShowConfirmDialog(false);
    setSelectedQuiz(null);
  };

  const handleViewQuiz = (quiz: any) => {
    // Find user's attempt for this quiz
    const attempt = quiz.attempts.find((a: any) => a.studentName === currentUser?.name);
    setSelectedQuiz(quiz);
    setViewQuizAttempt(attempt || null);
    setShowViewDialog(true);
  };

  const formatDuration = (minutes: number) => {
    if (minutes < 60) return `${minutes} min`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}m ${remainingSeconds}s`;
  };

  return (
    <div className="space-y-6">
      {/* Debug Information - Remove this after testing */}
      <Card className="bg-yellow-900/20 border-yellow-500/30">
        <CardHeader>
          <CardTitle className="text-yellow-400">Debug Info</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm space-y-2">
            <p><strong>Current User:</strong> {currentUser?.name}</p>
            <p><strong>Programme:</strong> {currentUser?.programme || 'Not set'}</p>
            <p><strong>Branch:</strong> {currentUser?.branch || 'Not set'}</p>
            <p><strong>Semester:</strong> {currentUser?.semester || 'Not set'}</p>
            <p><strong>Year:</strong> {currentUser?.year || 'Not set'}</p>
            <p><strong>Section:</strong> {currentUser?.section || 'Not set'}</p>
            <p><strong>Total Quizzes:</strong> {quizzes.length}</p>
            <p><strong>Available Quizzes:</strong> {availableQuizzes.length}</p>
            <p><strong>Upcoming Quizzes:</strong> {upcomingQuizzes.length}</p>
          </div>
        </CardContent>
      </Card>

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-blue-700 dark:text-blue-400">My Quizzes</h1>
          <p className="text-muted-foreground">Manage and track your quiz activities</p>
        </div>
        <Button>
          <BookOpen className="w-4 h-4 mr-2" />
          Join Quiz
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Trophy className="w-5 h-5 text-yellow-500" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Attempted</p>
                <p className="text-2xl font-bold">{stats.totalAttempted}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <AlertCircle className="w-5 h-5 text-orange-500" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold">{stats.pending}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-5 h-5 text-blue-500" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Assigned</p>
                <p className="text-2xl font-bold">{stats.assigned}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Trophy className="w-5 h-5 text-green-500" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Average Score</p>
                <p className="text-2xl font-bold">{stats.averageScore}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Available Quizzes */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-green-700 dark:text-green-400">
            <Clock className="w-5 h-5" />
            Available Quizzes ({upcomingQuizzes.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {upcomingQuizzes.length === 0 ? (
            <div className="text-center py-8">
              <BookOpen className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No quizzes available at the moment</p>
              <p className="text-sm text-muted-foreground">Check back later for new assignments</p>
            </div>
          ) : (
            <div className="space-y-4">
              {upcomingQuizzes.map((quiz) => (
                <div key={quiz.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex-1">
                    <h3 className="font-semibold">{quiz.title}</h3>
                    <p className="text-sm text-muted-foreground">{quiz.subject}</p>
                    <div className="flex items-center gap-4 mt-2">
                      <Badge variant="secondary">{quiz.teacherName}</Badge>
                      <Badge variant="outline">{formatDuration(quiz.timeLimit)}</Badge>
                      <Badge variant="outline">{quiz.totalQuestions} questions</Badge>
                      <Badge variant="outline">{quiz.totalMarks} marks</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">{quiz.description}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleViewQuiz(quiz)}
                      className="backdrop-blur bg-white/80 dark:bg-gray-900/80 border border-gray-300 dark:border-gray-700"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      View Result
                    </Button>
                    <Button 
                      size="sm"
                      onClick={() => handleStartQuiz(quiz)}
                      className="bg-blue-700 hover:bg-blue-800 text-white font-bold shadow-lg focus:ring-2 focus:ring-blue-400"
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Attempt Quiz
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent Attempts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-yellow-700 dark:text-yellow-400">
            <Trophy className="w-5 h-5" />
            Recent Attempts ({recentAttempts.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {recentAttempts.length === 0 ? (
            <div className="text-center py-8">
              <Trophy className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No quiz attempts yet</p>
              <p className="text-sm text-muted-foreground">Start your first quiz to see your results here</p>
            </div>
          ) : (
            <div className="space-y-4">
              {recentAttempts.map((attempt) => (
                <div key={attempt.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <h3 className="font-semibold">{attempt.quizTitle}</h3>
                    <p className="text-sm text-muted-foreground">{attempt.quizSubject}</p>
                    <div className="flex items-center gap-4 mt-2">
                      <Badge variant="secondary">{formatDate(attempt.completedAt)}</Badge>
                      <Badge variant="outline">{formatTime(attempt.timeSpent)}</Badge>
                      <Badge variant="outline">{attempt.totalQuestions} questions</Badge>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-2xl font-bold ${
                      attempt.score >= 80 ? 'text-green-600' : 
                      attempt.score >= 60 ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {attempt.score}%
                    </div>
                    <Button variant="ghost" size="sm">Review</Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent className="max-w-lg bg-white/95 dark:bg-gray-900/95 shadow-2xl border border-gray-200 dark:border-gray-800">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-blue-700 dark:text-blue-400">Attempt Quiz</DialogTitle>
            <DialogDescription>
              Are you ready to start <span className="font-semibold text-purple-700 dark:text-purple-400">"{selectedQuiz?.title}"</span>?
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium text-green-700 dark:text-green-400">Duration:</span> {selectedQuiz && formatDuration(selectedQuiz.timeLimit)}
              </div>
              <div>
                <span className="font-medium text-pink-700 dark:text-pink-400">Questions:</span> {selectedQuiz?.totalQuestions}
              </div>
              <div>
                <span className="font-medium text-yellow-700 dark:text-yellow-400">Total Marks:</span> {selectedQuiz?.totalMarks}
              </div>
              <div>
                <span className="font-medium text-indigo-700 dark:text-indigo-400">Subject:</span> {selectedQuiz?.subject}
              </div>
            </div>
            <div className="bg-muted p-3 rounded-lg">
              <p className="text-sm font-medium text-blue-700 dark:text-blue-400 mb-2">Instructions:</p>
              <ul className="text-sm space-y-1">
                <li>• You cannot pause or exit once started</li>
                <li>• Timer will automatically submit when time runs out</li>
                <li>• You can navigate between questions</li>
                <li>• Review your answers before submitting</li>
              </ul>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowConfirmDialog(false)}>
              Cancel
            </Button>
            <Button onClick={confirmStartQuiz} className="bg-blue-700 hover:bg-blue-800 text-white font-bold shadow-lg focus:ring-2 focus:ring-blue-400">
              Attempt Quiz
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Quiz Dialog */}
      <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
        <DialogContent className="max-w-5xl w-full bg-white/95 dark:bg-gray-900/95 shadow-2xl border border-gray-200 dark:border-gray-800 p-0">
          <div className="max-h-[90vh] overflow-y-auto">
            {selectedQuiz && viewQuizAttempt ? (
              <QuizResultsAnalytics
                results={{
                  totalQuestions: selectedQuiz.questions.length,
                  answered: viewQuizAttempt.answers.filter((a: any) => a.selectedAnswer !== null).length,
                  markedForReview: 0, // If you track this in attempt, use it
                  correctAnswers: viewQuizAttempt.answers.filter((a: any, idx: number) => a.selectedAnswer === selectedQuiz.questions[idx].correctAnswer).length,
                  timeSpent: viewQuizAttempt.timeSpent,
                  questionStates: viewQuizAttempt.answers.map((a: any, idx: number) => ({
                    answered: a.selectedAnswer !== null,
                    markedForReview: false, // If you track this, use it
                    selectedAnswer: a.selectedAnswer,
                    timeSpent: a.timeSpent,
                    visited: true
                  })),
                  questions: selectedQuiz.questions,
                  completedAt: viewQuizAttempt.completedAt
                }}
                quiz={selectedQuiz}
                onBack={() => setShowViewDialog(false)}
              />
            ) : (
              <div className="text-center py-8">
                <AlertCircle className="w-12 h-12 mx-auto text-red-400 mb-4" />
                <p className="text-lg font-semibold">No attempt found for this quiz.</p>
                <p className="text-sm text-muted-foreground">You have not attempted this quiz yet.</p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MyQuizzesPanel; 