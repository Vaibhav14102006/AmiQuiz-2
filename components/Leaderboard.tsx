import React from 'react';

const Leaderboard: React.FC = () => {
  const leaderboardData = [
    { id: 1, name: "Alice Johnson", score: 95, rank: 1 },
    { id: 2, name: "Bob Smith", score: 92, rank: 2 },
    { id: 3, name: "Carol Davis", score: 89, rank: 3 },
    { id: 4, name: "David Wilson", score: 87, rank: 4 },
    { id: 5, name: "Eva Brown", score: 85, rank: 5 }
  ];

  return (
    <div className="bg-card rounded-lg p-6 border">
      <h3 className="text-lg font-semibold mb-4">Class Leaderboard</h3>
      <ul className="space-y-3">
        {leaderboardData.map((student) => (
          <li key={student.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 shadow">
            <div className="flex items-center gap-3">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                student.rank === 1 ? 'bg-yellow-500 text-white' :
                student.rank === 2 ? 'bg-gray-400 text-white' :
                student.rank === 3 ? 'bg-amber-600 text-white' :
                'bg-muted text-muted-foreground'
              }`}>
                {student.rank}
              </span>
              <div>
                <h4 className="font-medium">{student.name}</h4>
                <p className="text-sm text-muted-foreground">Score: {student.score}%</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Leaderboard; 