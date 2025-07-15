import React from 'react';

const Reminders: React.FC = () => {
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Reminders & Notifications</h2>
      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-2">
        <span className="font-semibold">Upcoming Quizzes</span>
        <div className="text-sm text-gray-700 mt-1">[List of upcoming quizzes]</div>
      </div>
      <div className="bg-blue-50 border-l-4 border-blue-400 p-4">
        <span className="font-semibold">Upcoming Assignments</span>
        <div className="text-sm text-gray-700 mt-1">[List of upcoming assignments]</div>
      </div>
      {/* TODO: Fetch and display reminders from API */}
    </div>
  );
};

export default Reminders; 