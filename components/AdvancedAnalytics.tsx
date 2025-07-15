"use client"

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  TrendingUp, 
  TrendingDown, 
  Target, 
  Clock, 
  Brain, 
  Zap,
  Calendar,
  BarChart3,
  PieChart,
  Activity,
  Award,
  AlertTriangle,
  CheckCircle,
  Clock3,
  Users,
  BookOpen,
  Star
} from 'lucide-react';

interface AdvancedAnalyticsProps {
  currentUser?: any;
}

interface PerformanceMetric {
  id: string;
  name: string;
  value: number;
  change: number;
  trend: 'up' | 'down' | 'stable';
  target: number;
  unit: string;
}

interface LearningPattern {
  dayOfWeek: string;
  studyTime: number;
  performance: number;
  subjects: string[];
}

interface PredictiveInsight {
  id: string;
  type: 'performance' | 'study' | 'weakness' | 'strength';
  title: string;
  description: string;
  confidence: number;
  action: string;
  impact: 'high' | 'medium' | 'low';
}

interface SubjectAnalysis {
  subject: string;
  currentScore: number;
  targetScore: number;
  improvement: number;
  weakTopics: string[];
  strongTopics: string[];
  studyTime: number;
  recommendations: string[];
}

const AdvancedAnalytics: React.FC<AdvancedAnalyticsProps> = ({ currentUser }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'predictions' | 'patterns' | 'subjects'>('overview');
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'semester'>('month');
  const [performanceMetrics, setPerformanceMetrics] = useState<PerformanceMetric[]>([]);
  const [learningPatterns, setLearningPatterns] = useState<LearningPattern[]>([]);
  const [predictiveInsights, setPredictiveInsights] = useState<PredictiveInsight[]>([]);
  const [subjectAnalysis, setSubjectAnalysis] = useState<SubjectAnalysis[]>([]);

  useEffect(() => {
    // Mock performance metrics
    const mockMetrics: PerformanceMetric[] = [
      {
        id: 'overall-score',
        name: 'Overall Score',
        value: 87,
        change: 5.2,
        trend: 'up',
        target: 90,
        unit: '%'
      },
      {
        id: 'study-time',
        name: 'Study Time',
        value: 12.5,
        change: -2.1,
        trend: 'down',
        target: 15,
        unit: 'hrs/week'
      },
      {
        id: 'quiz-attempts',
        name: 'Quiz Attempts',
        value: 24,
        change: 8.3,
        trend: 'up',
        target: 30,
        unit: 'attempts'
      },
      {
        id: 'accuracy',
        name: 'Accuracy Rate',
        value: 92,
        change: 3.1,
        trend: 'up',
        target: 95,
        unit: '%'
      }
    ];
    setPerformanceMetrics(mockMetrics);

    // Mock learning patterns
    const mockPatterns: LearningPattern[] = [
      { dayOfWeek: 'Monday', studyTime: 2.5, performance: 85, subjects: ['Math', 'Physics'] },
      { dayOfWeek: 'Tuesday', studyTime: 3.2, performance: 88, subjects: ['Chemistry', 'English'] },
      { dayOfWeek: 'Wednesday', studyTime: 1.8, performance: 82, subjects: ['Math'] },
      { dayOfWeek: 'Thursday', studyTime: 2.9, performance: 90, subjects: ['Physics', 'Chemistry'] },
      { dayOfWeek: 'Friday', studyTime: 1.5, performance: 78, subjects: ['English'] },
      { dayOfWeek: 'Saturday', studyTime: 4.1, performance: 92, subjects: ['Math', 'Physics', 'Chemistry'] },
      { dayOfWeek: 'Sunday', studyTime: 2.0, performance: 85, subjects: ['Review'] }
    ];
    setLearningPatterns(mockPatterns);

    // Mock predictive insights
    const mockInsights: PredictiveInsight[] = [
      {
        id: '1',
        type: 'performance',
        title: 'Predicted Final Score',
        description: 'Based on current trends, you\'re projected to achieve 89% in Mathematics by semester end.',
        confidence: 87,
        action: 'Focus on calculus integration practice',
        impact: 'high'
      },
      {
        id: '2',
        type: 'weakness',
        title: 'Knowledge Gap Alert',
        description: 'Chemical bonding concepts show declining performance. Review needed within 3 days.',
        confidence: 92,
        action: 'Complete bonding practice exercises',
        impact: 'medium'
      },
      {
        id: '3',
        type: 'study',
        title: 'Optimal Study Time',
        description: 'Your performance peaks between 9-11 AM. Schedule difficult topics during this window.',
        confidence: 78,
        action: 'Adjust study schedule',
        impact: 'medium'
      }
    ];
    setPredictiveInsights(mockInsights);

    // Mock subject analysis
    const mockSubjects: SubjectAnalysis[] = [
      {
        subject: 'Mathematics',
        currentScore: 89,
        targetScore: 92,
        improvement: 3.2,
        weakTopics: ['Integration Techniques', 'Series Convergence'],
        strongTopics: ['Differentiation', 'Limits', 'Basic Integration'],
        studyTime: 8.5,
        recommendations: ['Practice integration by parts', 'Review series tests', 'Focus on applications']
      },
      {
        subject: 'Physics',
        currentScore: 85,
        targetScore: 88,
        improvement: 2.1,
        weakTopics: ['Wave Mechanics', 'Thermodynamics'],
        strongTopics: ['Classical Mechanics', 'Electricity', 'Optics'],
        studyTime: 6.2,
        recommendations: ['Study wave equations', 'Practice thermodynamics problems', 'Review energy conservation']
      },
      {
        subject: 'Chemistry',
        currentScore: 82,
        targetScore: 85,
        improvement: 1.8,
        weakTopics: ['Chemical Bonding', 'Reaction Mechanisms'],
        strongTopics: ['Stoichiometry', 'Atomic Structure', 'Periodic Table'],
        studyTime: 5.8,
        recommendations: ['Review bonding theories', 'Practice mechanism problems', 'Focus on organic chemistry']
      }
    ];
    setSubjectAnalysis(mockSubjects);
  }, []);

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-green-600" />;
      case 'down': return <TrendingDown className="w-4 h-4 text-red-600" />;
      default: return <Activity className="w-4 h-4 text-gray-600" />;
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPerformanceColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-blue-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Advanced Analytics</h1>
          <p className="text-muted-foreground">AI-powered insights and predictive analytics</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={timeRange === 'week' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setTimeRange('week')}
          >
            Week
          </Button>
          <Button
            variant={timeRange === 'month' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setTimeRange('month')}
          >
            Month
          </Button>
          <Button
            variant={timeRange === 'semester' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setTimeRange('semester')}
          >
            Semester
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-muted p-1 rounded-lg">
        <Button
          variant={activeTab === 'overview' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setActiveTab('overview')}
          className="flex-1"
        >
          <BarChart3 className="w-4 h-4 mr-2" />
          Overview
        </Button>
        <Button
          variant={activeTab === 'predictions' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setActiveTab('predictions')}
          className="flex-1"
        >
          <Target className="w-4 h-4 mr-2" />
          Predictions
        </Button>
        <Button
          variant={activeTab === 'patterns' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setActiveTab('patterns')}
          className="flex-1"
        >
          <Activity className="w-4 h-4 mr-2" />
          Patterns
        </Button>
        <Button
          variant={activeTab === 'subjects' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setActiveTab('subjects')}
          className="flex-1"
        >
          <BookOpen className="w-4 h-4 mr-2" />
          Subjects
        </Button>
      </div>

      {/* Content */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Performance Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {performanceMetrics.map((metric) => (
              <Card key={metric.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      {getTrendIcon(metric.trend)}
                      <span className="text-sm font-medium text-muted-foreground">
                        {metric.name}
                      </span>
                    </div>
                    <Badge variant={metric.trend === 'up' ? 'default' : 'secondary'}>
                      {metric.change > 0 ? '+' : ''}{metric.change}%
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="text-2xl font-bold">
                      {metric.value}{metric.unit}
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Target: {metric.target}{metric.unit}</span>
                      <span className="text-muted-foreground">
                        {Math.round((metric.value / metric.target) * 100)}%
                      </span>
                    </div>
                    <Progress value={(metric.value / metric.target) * 100} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Quick Insights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5" />
                  Learning Efficiency
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Study Time Efficiency</span>
                    <span className="font-semibold text-green-600">87%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Retention Rate</span>
                    <span className="font-semibold text-blue-600">92%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Focus Score</span>
                    <span className="font-semibold text-purple-600">78%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                      <Star className="w-4 h-4 text-yellow-600" />
                    </div>
                    <div>
                      <div className="font-medium">Math Master</div>
                      <div className="text-sm text-muted-foreground">Completed 50 math quizzes</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <Clock className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-medium">Study Streak</div>
                      <div className="text-sm text-muted-foreground">7 days consecutive study</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {activeTab === 'predictions' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {predictiveInsights.map((insight) => (
              <Card key={insight.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{insight.title}</CardTitle>
                    <Badge className={getImpactColor(insight.impact)}>
                      {insight.impact} impact
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{insight.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Confidence</span>
                    <span className="font-semibold">{insight.confidence}%</span>
                  </div>
                  <div className="bg-muted p-3 rounded-lg">
                    <div className="font-medium text-sm mb-1">Recommended Action:</div>
                    <div className="text-sm">{insight.action}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'patterns' && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Weekly Learning Patterns</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {learningPatterns.map((pattern, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-16 text-sm font-medium">{pattern.dayOfWeek}</div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">{pattern.studyTime}h</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className={`font-semibold ${getPerformanceColor(pattern.performance)}`}>
                          {pattern.performance}%
                        </div>
                        <div className="text-xs text-muted-foreground">Performance</div>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {pattern.subjects.join(', ')}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'subjects' && (
        <div className="space-y-6">
          {subjectAnalysis.map((subject) => (
            <Card key={subject.subject} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl">{subject.subject}</CardTitle>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className={`text-2xl font-bold ${getPerformanceColor(subject.currentScore)}`}>
                        {subject.currentScore}%
                      </div>
                      <div className="text-sm text-muted-foreground">Current Score</div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-semibold text-muted-foreground">
                        {subject.targetScore}%
                      </div>
                      <div className="text-sm text-muted-foreground">Target</div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-red-600" />
                      Areas for Improvement
                    </h4>
                    <div className="space-y-2">
                      {subject.weakTopics.map((topic, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm">
                          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                          {topic}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      Strong Areas
                    </h4>
                    <div className="space-y-2">
                      {subject.strongTopics.map((topic, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          {topic}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-yellow-600" />
                    AI Recommendations
                  </h4>
                  <div className="space-y-2">
                    {subject.recommendations.map((rec, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm bg-muted/50 p-2 rounded">
                        <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></div>
                        {rec}
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdvancedAnalytics; 