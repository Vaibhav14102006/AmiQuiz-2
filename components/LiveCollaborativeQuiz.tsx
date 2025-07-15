"use client"

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Progress } from './ui/progress';
import { 
  Play, 
  Pause, 
  Clock, 
  Users, 
  Trophy, 
  Target, 
  CheckCircle, 
  XCircle,
  Zap,
  Crown,
  Star,
  Timer,
  Volume2,
  Mic,
  MicOff
} from 'lucide-react';

interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  timeLimit: number;
  points: number;
}

interface Participant {
  id: string;
  name: string;
  avatar: string;
  score: number;
  rank: number;
  isCurrentUser: boolean;
  isOnline: boolean;
}

interface LiveQuizSession {
  id: string;
  title: string;
  subject: string;
  totalQuestions: number;
  currentQuestion: number;
  timeRemaining: number;
  participants: Participant[];
  questions: QuizQuestion[];
  status: 'waiting' | 'active' | 'paused' | 'finished';
}

const LiveCollaborativeQuiz: React.FC = () => {
  const [session, setSession] = useState<LiveQuizSession | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const mockSession: LiveQuizSession = {
      id: '1',
      title: 'Advanced Calculus Challenge',
      subject: 'Mathematics',
      totalQuestions: 10,
      currentQuestion: 3,
      timeRemaining: 45,
      participants: [
        { id: '1', name: 'Alice Johnson', avatar: '/alice.jpg', score: 850, rank: 1, isCurrentUser: false, isOnline: true },
        { id: '2', name: 'Bob Smith', avatar: '/bob.jpg', score: 720, rank: 2, isCurrentUser: false, isOnline: true },
        { id: '3', name: 'You', avatar: '/current.jpg', score: 680, rank: 3, isCurrentUser: true, isOnline: true }
      ],
      questions: [
        {
          id: '1',
          question: 'What is the derivative of f(x) = x³ + 2x² - 5x + 3?',
          options: [
            '3x² + 4x - 5',
            '3x² + 4x + 5',
            '3x² - 4x - 5',
            '3x² - 4x + 5'
          ],
          correctAnswer: 0,
          timeLimit: 60,
          points: 100
        }
      ],
      status: 'active'
    };
    setSession(mockSession);

    const timer = setInterval(() => {
      setSession(prev => {
        if (!prev || prev.timeRemaining <= 0) {
          clearInterval(timer);
          return prev;
        }
        return {
          ...prev,
          timeRemaining: prev.timeRemaining - 1
        };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleAnswerSelect = (answerIndex: number) => {
    if (isAnswered || !session) return;
    
    setSelectedAnswer(answerIndex);
    setIsAnswered(true);
    
    setTimeout(() => {
      setShowResults(true);
    }, 1000);
  };

  const getCurrentQuestion = () => {
    if (!session) return null;
    return session.questions[session.currentQuestion - 1];
  };

  const getTimeColor = (time: number) => {
    if (time <= 10) return 'text-red-600';
    if (time <= 20) return 'text-yellow-600';
    return 'text-green-600';
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Crown className="w-4 h-4 text-yellow-500" />;
      case 2: return <Trophy className="w-4 h-4 text-gray-400" />;
      case 3: return <Star className="w-4 h-4 text-amber-600" />;
      default: return <span className="text-sm font-bold">{rank}</span>;
    }
  };

  if (!session) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading quiz session...</p>
        </div>
      </div>
    );
  }

  const currentQuestion = getCurrentQuestion();

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold">{session.title}</h1>
            <p className="text-white/80">{session.subject} • Live Session</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold">{session.participants.length}</div>
              <div className="text-sm text-white/80">Participants</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{session.currentQuestion}/{session.totalQuestions}</div>
              <div className="text-sm text-white/80">Question</div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center justify-center gap-4">
          <Timer className="w-6 h-6" />
          <div className={`text-3xl font-bold ${getTimeColor(session.timeRemaining)}`}>
            {Math.floor(session.timeRemaining / 60)}:{(session.timeRemaining % 60).toString().padStart(2, '0')}
          </div>
          <Progress 
            value={(session.timeRemaining / (currentQuestion?.timeLimit || 60)) * 100} 
            className="flex-1 h-3 bg-white/20"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl">Question {session.currentQuestion}</CardTitle>
                <Badge variant="outline">{currentQuestion?.points} points</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-lg leading-relaxed">{currentQuestion?.question}</p>
              
              <div className="space-y-3">
                {currentQuestion?.options.map((option, index) => (
                  <Button
                    key={index}
                    variant={selectedAnswer === index ? "default" : "outline"}
                    className={`w-full justify-start p-4 h-auto text-left ${
                      showResults && index === currentQuestion?.correctAnswer 
                        ? 'bg-green-100 border-green-500 text-green-800' 
                        : showResults && selectedAnswer === index && index !== currentQuestion?.correctAnswer
                        ? 'bg-red-100 border-red-500 text-red-800'
                        : ''
                    }`}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={isAnswered}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center font-bold">
                        {String.fromCharCode(65 + index)}
                      </div>
                      <span className="flex-1">{option}</span>
                      {showResults && index === currentQuestion?.correctAnswer && (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      )}
                      {showResults && selectedAnswer === index && index !== currentQuestion?.correctAnswer && (
                        <XCircle className="w-5 h-5 text-red-600" />
                      )}
                    </div>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="w-5 h-5" />
                Live Leaderboard
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {session.participants
                  .sort((a, b) => a.rank - b.rank)
                  .map((participant) => (
                    <div
                      key={participant.id}
                      className={`flex items-center gap-3 p-3 rounded-lg ${
                        participant.isCurrentUser ? 'bg-blue-50 border-2 border-blue-200' : 'bg-muted/50'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {getRankIcon(participant.rank)}
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={participant.avatar} />
                          <AvatarFallback>{participant.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm">{participant.name}</span>
                          {participant.isCurrentUser && <Badge>You</Badge>}
                          {participant.isOnline && (
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          )}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {participant.score} points
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Audio</CardTitle>
            </CardHeader>
            <CardContent>
              <Button
                variant={isMuted ? "destructive" : "outline"}
                className="w-full"
                onClick={() => setIsMuted(!isMuted)}
              >
                {isMuted ? <MicOff className="w-4 h-4 mr-2" /> : <Mic className="w-4 h-4 mr-2" />}
                {isMuted ? 'Unmute' : 'Mute'}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default LiveCollaborativeQuiz; 