import React from 'react';

const TimeTracker: React.FC = () => {
  return (
    <div className="wr-card mb-6">
      <h2 className="text-xl font-bold mb-2">Time Tracker</h2>
      <div className="text-lg font-semibold">120 min</div>
      <div className="text-xs text-gray-500">Total time spent on quizzes this week</div>
      {/* TODO: Use real time tracking data */}
    </div>
  );
};

export default TimeTracker; 