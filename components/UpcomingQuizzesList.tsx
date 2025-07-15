import React from 'react';

const UpcomingQuizzesList: React.FC = () => {
  const upcomingQuizzes = [
    { id: 1, title: "Advanced Mathematics", date: "2024-01-15", time: "14:00", duration: "45 min" },
    { id: 2, title: "Physics Fundamentals", date: "2024-01-17", time: "10:30", duration: "60 min" },
    { id: 3, title: "Chemistry Basics", date: "2024-01-20", time: "16:00", duration: "30 min" }
  ];

  return (
    <div className="bg-card rounded-lg p-6 border">
      <h3 className="text-lg font-semibold mb-4">Upcoming Quizzes</h3>
      <ul className="space-y-3">
        {upcomingQuizzes.map((quiz) => (
          <li key={quiz.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 shadow">
            <div>
              <h4 className="font-medium">{quiz.title}</h4>
              <p className="text-sm text-muted-foreground">{quiz.date} at {quiz.time}</p>
            </div>
            <span className="text-sm bg-primary/10 text-primary px-2 py-1 rounded">{quiz.duration}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UpcomingQuizzesList; 