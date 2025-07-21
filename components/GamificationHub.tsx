"use client"

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  Trophy, 
  Star, 
  Zap, 
  Target, 
  TrendingUp, 
  Award,
  Crown,
  Flame,
  Clock,
  Users,
  BookOpen,
  Brain,
  CheckCircle,
  Lock,
  Gift,
  Coins,
  Medal,
  Shield,
  Sparkles
} from 'lucide-react';
import AppContext from "@/app";

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'study' | 'quiz' | 'streak' | 'social' | 'mastery';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  xpReward: number;
  isUnlocked: boolean;
  progress: number;
  maxProgress: number;
  unlockedAt?: Date;
}

interface Reward {
  id: string;
  name: string;
  description: string;
  type: 'badge' | 'title' | 'powerup' | 'currency' | 'feature';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  isUnlocked: boolean;
  icon: string;
  xpCost: number;
}

interface LeaderboardEntry {
  id: string;
  name: string;
  avatar: string;
  rank: number;
  xp: number;
  level: number;
  achievements: number;
  streak: number;
  isCurrentUser: boolean;
}

interface Challenge {
  id: string;
  title: string;
  description: string;
  type: 'daily' | 'weekly' | 'monthly' | 'special';
  xpReward: number;
  progress: number;
  maxProgress: number;
  isCompleted: boolean;
  expiresAt: Date;
  participants: number;
}

const GamificationHub: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'achievements' | 'rewards' | 'leaderboard' | 'challenges'>('overview');
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [rewards, setRewards] = useState<Reward[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [userStats, setUserStats] = useState({
    level: 1,
    xp: 0,
    totalXp: 1000,
    achievements: 0,
    streak: 0,
    rank: 0,
    coins: 0
  });

  useEffect(() => {
    // In a real application, you would fetch this data from a server.
  }, []);

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'rare': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'epic': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'legendary': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'study': return <BookOpen className="w-4 h-4" />;
      case 'quiz': return <Target className="w-4 h-4" />;
      case 'streak': return <Flame className="w-4 h-4" />;
      case 'social': return <Users className="w-4 h-4" />;
      case 'mastery': return <Brain className="w-4 h-4" />;
      default: return <Star className="w-4 h-4" />;
    }
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Crown className="w-5 h-5 text-yellow-500" />;
      case 2: return <Medal className="w-5 h-5 text-gray-400" />;
      case 3: return <Award className="w-5 h-5 text-amber-600" />;
      default: return <span className="w-5 h-5 text-center text-sm font-bold">{rank}</span>;
    }
  };

  const xpToNextLevel = userStats.totalXp - userStats.xp;
  const levelProgress = ((userStats.xp % 1000) / 1000) * 100;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Gamification Hub</h1>
          <p className="text-muted-foreground">Level up, earn rewards, and compete with peers</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-muted px-3 py-2 rounded-lg">
            <Coins className="w-4 h-4 text-yellow-600" />
            <span className="font-semibold">{userStats.coins}</span>
          </div>
          <div className="flex items-center gap-2 bg-muted px-3 py-2 rounded-lg">
            <Flame className="w-4 h-4 text-red-600" />
            <span className="font-semibold">{userStats.streak} days</span>
          </div>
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
          <Trophy className="w-4 h-4 mr-2" />
          Overview
        </Button>
        <Button
          variant={activeTab === 'achievements' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setActiveTab('achievements')}
          className="flex-1"
        >
          <Award className="w-4 h-4 mr-2" />
          Achievements
        </Button>
        <Button
          variant={activeTab === 'rewards' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setActiveTab('rewards')}
          className="flex-1"
        >
          <Gift className="w-4 h-4 mr-2" />
          Rewards
        </Button>
        <Button
          variant={activeTab === 'leaderboard' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setActiveTab('leaderboard')}
          className="flex-1"
        >
          <TrendingUp className="w-4 h-4 mr-2" />
          Leaderboard
        </Button>
        <Button
          variant={activeTab === 'challenges' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setActiveTab('challenges')}
          className="flex-1"
        >
          <Target className="w-4 h-4 mr-2" />
          Challenges
        </Button>
      </div>

      {/* Content */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Level Progress */}
          <Card className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold">Level {userStats.level}</h2>
                  <p className="text-white/80">Keep going! You're doing great!</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold">{userStats.xp}</div>
                  <div className="text-white/80">Total XP</div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progress to Level {userStats.level + 1}</span>
                  <span>{Math.round(levelProgress)}%</span>
                </div>
                <Progress value={levelProgress} className="h-3 bg-white/20" />
                <div className="text-sm text-white/80">
                  {xpToNextLevel} XP needed for next level
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-6 text-center">
                <Trophy className="w-8 h-8 mx-auto mb-2 text-yellow-600" />
                <div className="text-2xl font-bold">{userStats.achievements}</div>
                <div className="text-sm text-muted-foreground">Achievements</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Flame className="w-8 h-8 mx-auto mb-2 text-red-600" />
                <div className="text-2xl font-bold">{userStats.streak}</div>
                <div className="text-sm text-muted-foreground">Day Streak</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <TrendingUp className="w-8 h-8 mx-auto mb-2 text-green-600" />
                <div className="text-2xl font-bold">#{userStats.rank}</div>
                <div className="text-sm text-muted-foreground">Class Rank</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Coins className="w-8 h-8 mx-auto mb-2 text-yellow-600" />
                <div className="text-2xl font-bold">{userStats.coins}</div>
                <div className="text-sm text-muted-foreground">Coins</div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Achievements */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Achievements</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {achievements.filter(a => a.isUnlocked).slice(0, 3).map((achievement) => (
                  <div key={achievement.id} className="flex items-center gap-4 p-3 bg-muted/50 rounded-lg">
                    <div className="text-2xl">{achievement.icon}</div>
                    <div className="flex-1">
                      <div className="font-medium">{achievement.title}</div>
                      <div className="text-sm text-muted-foreground">{achievement.description}</div>
                    </div>
                    <Badge className={getRarityColor(achievement.rarity)}>
                      +{achievement.xpReward} XP
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'achievements' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement) => (
            <Card key={achievement.id} className={`transition-all duration-300 ${
              achievement.isUnlocked ? 'ring-2 ring-green-500' : 'opacity-75'
            }`}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="text-3xl">{achievement.icon}</div>
                  <Badge className={getRarityColor(achievement.rarity)}>
                    {achievement.rarity}
                  </Badge>
                </div>
                <h3 className="font-semibold mb-2">{achievement.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{achievement.description}</p>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span>{achievement.progress}/{achievement.maxProgress}</span>
                  </div>
                  <Progress value={(achievement.progress / achievement.maxProgress) * 100} className="h-2" />
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      {getCategoryIcon(achievement.category)}
                    </span>
                    <span className="text-sm font-medium">+{achievement.xpReward} XP</span>
                  </div>
                </div>

                {achievement.isUnlocked && (
                  <div className="mt-4 p-2 bg-green-50 rounded-lg text-center">
                    <CheckCircle className="w-4 h-4 mx-auto text-green-600 mb-1" />
                    <span className="text-sm text-green-700">Unlocked!</span>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {activeTab === 'rewards' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rewards.map((reward) => (
            <Card key={reward.id} className={`transition-all duration-300 ${
              reward.isUnlocked ? 'ring-2 ring-green-500' : ''
            }`}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="text-3xl">{reward.icon}</div>
                  <Badge className={getRarityColor(reward.rarity)}>
                    {reward.rarity}
                  </Badge>
                </div>
                <h3 className="font-semibold mb-2">{reward.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{reward.description}</p>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Cost: {reward.xpCost} XP</span>
                  {reward.isUnlocked ? (
                    <Badge className="bg-green-100 text-green-800">Unlocked</Badge>
                  ) : (
                    <Button size="sm" disabled={userStats.xp < reward.xpCost}>
                      Unlock
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {activeTab === 'leaderboard' && (
        <Card>
          <CardHeader>
            <CardTitle>Class Leaderboard</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {leaderboard.map((entry) => (
                <div key={entry.id} className={`flex items-center gap-4 p-4 rounded-lg ${
                  entry.isCurrentUser ? 'bg-blue-50 border-2 border-blue-200' : 'bg-muted/50'
                }`}>
                  <div className="flex items-center gap-3">
                    {getRankIcon(entry.rank)}
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={entry.avatar} />
                      <AvatarFallback>{entry.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{entry.name}</span>
                      {entry.isCurrentUser && <Badge>You</Badge>}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Level {entry.level} • {entry.achievements} achievements
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">{entry.xp.toLocaleString()} XP</div>
                    <div className="text-sm text-muted-foreground">
                      {entry.streak} day streak
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {activeTab === 'challenges' && (
        <div className="space-y-6">
          {challenges.map((challenge) => (
            <Card key={challenge.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-lg">{challenge.title}</h3>
                      <Badge variant={challenge.type === 'daily' ? 'default' : 'secondary'}>
                        {challenge.type}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground mb-4">{challenge.description}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-green-600">+{challenge.xpReward} XP</div>
                    <div className="text-sm text-muted-foreground">{challenge.participants} participants</div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span>{challenge.progress}/{challenge.maxProgress}</span>
                  </div>
                  <Progress value={(challenge.progress / challenge.maxProgress) * 100} className="h-3" />
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>Expires: {challenge.expiresAt.toLocaleDateString()}</span>
                    {challenge.isCompleted && (
                      <Badge className="bg-green-100 text-green-800">Completed!</Badge>
                    )}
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

export default GamificationHub; 